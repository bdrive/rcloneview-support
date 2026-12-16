---
slug: mount-cloud-storage-on-macos-nfsmount-explained-rcloneview
title: "Mount Cloud Storage on macOS: nfsmount, FUSE-T and macFUSE Explained — No Kernel Extension Needed"
authors:
  - robin
description: "Mount cloud storage on macOS: what nfsmount, FUSE-T and macFUSE do, why RcloneView mounts Google Drive, OneDrive or SMB in Finder with nfsmount, and the steps."
keywords:
  - Mount cloud storage on macOS nfsmount FUSE-T macFUSE explained
  - rclone nfsmount macOS
  - rclone mount Mac without macFUSE
  - FUSE-T vs macFUSE vs nfsmount
  - mount Google Drive in Finder
  - mount OneDrive on Mac as a folder
  - mount SMB share Mac rclone
  - RcloneView Mount Manager macOS
  - rclone mount Mac Sequoia
  - macOS cloud drive without kernel extension
tags:
  - RcloneView
  - macos
  - mount
  - google-drive
  - onedrive
  - smb
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Mount Cloud Storage on macOS: nfsmount, FUSE-T and macFUSE Explained — No Kernel Extension Needed

:::tip[Quick answer]

- On macOS, RcloneView mounts with **nfsmount**: rclone runs a small NFS server on your Mac and the built-in macOS NFS client attaches it to a folder. You don't install macFUSE (a kernel extension) or FUSE-T.
- Four steps in Mount Manager, no terminal: pick the remote folder, choose **Standard** or **Media streaming**, pick an empty folder as the mount location, then **Save and mount**. You need macOS 12.7 or later, RcloneView 1.7 or later, and the remote already added.
- Mounting, both mount kinds and Mount Manager are free. Mounting again at every login needs **Auto mount** (PLUS).

:::

You want Google Drive, OneDrive or the office SMB share to show up in Finder like any other folder. Then you search "rclone mount Mac" and find three answers: install macFUSE, install FUSE-T, or use nfsmount, each with a forum thread full of complaints. This post explains what each one does and sets up the one RcloneView uses.

<!-- truncate -->

## nfsmount, FUSE-T and macFUSE: what each one is

rclone can put a remote on a Mac folder in three ways ([rclone mount documentation](https://rclone.org/commands/rclone_mount/), as of December 2026):

| Method | How the folder appears | What you install | Used by |
|---|---|---|---|
| **nfsmount** | rclone starts an NFS server and mounts it with the NFS client built into macOS ([rclone nfsmount](https://rclone.org/commands/rclone_nfsmount/)) | Nothing extra | RcloneView on macOS (default; the Media streaming kind always uses it) |
| **macFUSE** | A traditional FUSE driver that loads a macOS kernel extension (kext) | macFUSE, plus allowing its kernel extension | The rclone command line (`rclone mount`) |
| **FUSE-T** | An alternative FUSE system that "mounts" through a local NFSv4 server; no kext | FUSE-T | The rclone command line (`rclone mount`) |

On macOS 26 and later, FUSE-T can also use Apple's FSKit. An rclone forum user [describes that setup](https://forum.rclone.org/t/macos-rclone-mount-with-fuse-t-via-fskit/53608) for the command line, and reported that enabling the extension in System Settings took a few tries.

What this means for you: RcloneView's mount window does not use macFUSE, FUSE-T or FSKit. It uses nfsmount, which is why nothing needs to be installed and no security prompt for a kernel extension appears. If you already installed macFUSE or FUSE-T for another tool, you can leave it; RcloneView doesn't need it.

Two nfsmount behaviours matter for the steps below. Without a VFS cache mode, an NFS mount on macOS is read-only. With `writes`, files you save are written to a local cache first and uploaded after they are closed and left alone for a few seconds (rclone's `--vfs-write-back`, 5 seconds by default) ([rclone mount documentation](https://rclone.org/commands/rclone_mount/)).

## Before you start

- macOS 12.7 or later; RcloneView 1.7 or later (Intel or Apple Silicon, same app).
- The remote added in RcloneView: Google Drive or OneDrive (sign in in the browser), or an SMB share (host, user name and password). See [Add and Manage Remote Storages](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager).
- An empty folder to mount into, for example `/Users/Shared/RcloneView/Work`. A folder outside Desktop, Documents and Downloads avoids macOS privacy prompts.
- Free disk space for the cache.
- About five minutes.

## Step 1 — Start a new mount in Mount Manager

1. Click the **Remote** tab, then **Mount Manager**.
2. Click **New mount**.
3. Select the remote, then use **Browse** to choose the folder to mount, for example `Work` on OneDrive or a share folder on the SMB server.

You should now see the mount window with the remote path filled in and two cards at the top. You can also start from the explorer: select a folder and click the Mount icon in the panel toolbar, as the [mount guide](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) shows.

## Step 2 — Pick Standard or Media streaming

1. For documents, spreadsheets and photos you edit, click **Standard** ("For opening and saving files, such as documents and photos").
2. For a music or video library that a player only reads, click **Media streaming**. It fills in cache and read-ahead values, mounts read-only and sizes the maximum cache from free disk space.

You should now see your choice highlighted. On macOS, Media streaming is locked to nfsmount.

<img src="/support/images/en/captures/macos/mount-media-streaming-mac-dark-01.png" alt="RcloneView mount window on macOS with the Media streaming card selected for a Google Drive /Music folder, mount location /Users/Shared/RcloneView/Music, read-only cache and read-ahead values filled in, and a notice about the shared Google Drive client ID" class="img-large img-center" />

The strip in the screenshot appears on Google Drive remotes with no `client_id`: rclone's shared client ID can be slow or return 403. Finder lists folders often, so follow [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) first.

## Step 3 — Set the mount location and check the cache mode

1. Next to **Mount location**, click **Browse** and choose your empty folder.
2. Leave **Mount type** at **nfsmount**.
3. For a Standard mount, keep **Cache mode** at **writes** (the default). Setting it to off makes the NFS mount read-only.
4. Optional: type a **Volume name**, such as `OneDrive Work`, to recognise it in Finder.

You should now see the full path under **Mount location**.

## Step 4 — Save and mount

1. Click **Save and mount**.
2. In Mount Manager, click **⋯** on the new row, then **Open folder**.

You should now see a Finder window with your cloud folders inside the mount location.

## Check that it worked

1. In Mount Manager, the row shows **Mounted**, the source, the mount point and the method nfsmount. The summary line reads "\{n\} mounts · \{m\} mounted · 0 need attention".
2. On a Standard mount, copy a small file into the folder in Finder. Wait a few seconds, then open the same remote in an RcloneView explorer pane and click Refresh. The file is there.
3. Use **⋯** → **Copy path** when another app asks for the folder location.

<img src="/support/images/en/captures/macos/mount-manager-mac-dark-01.png" alt="RcloneView Mount Manager on macOS with two rows, Google Drive:/Music tagged Media streaming and Home NAS:/Family Photos, both Mounted with nfsmount, and the summary 2 mounts · 2 mounted · 0 need attention" class="img-large img-center" />

<RvCta title="Put your cloud in Finder without macFUSE" subtitle="RcloneView mounts Google Drive, OneDrive and SMB shares on macOS with nfsmount, so there is no kernel extension to install or approve." bullets={["Standard and Media streaming mount kinds", "Mount Manager shows status and Remount", "Auto mount at login (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Go further

- **Mount at every login.** Turn on **Auto mount** (PLUS — included in the 14-day free trial) in the mount window. If the mount is missing later, Mount Manager shows **Disconnected** ("Auto mount is on, but this is not mounted").
- **Back up through a job instead of Finder.** A Finder copy into a mount shows no upload progress, as users in the [rclone forum](https://forum.rclone.org/t/issues-rclone-mount-mac-sequoia/49600) found. For a nightly backup of a local folder, create a Copy job in Job Manager: the **Transfer** tab shows progress and Job History keeps each run. Job Scheduling (PLUS) runs it every day at a set time. The [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) guide walks through the dialog.

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| Finder finishes a big copy at once, but the file isn't in the cloud yet | The file went to the VFS cache; rclone uploads it after it is closed | Wait before unmounting or quitting. For large batches, use a Copy job and watch the **Transfer** tab |
| Finder says you can't save to the folder | The mount is **Media streaming** (read-only), or **Cache mode** is off | Use a **Standard** mount with **Cache mode** writes |
| Reading large files through the mount is very slow | An rclone forum user [reported](https://forum.rclone.org/t/nfsmount-on-macos-extremely-slow/52253) slow reads through nfsmount after a macOS update | Use **Media streaming** for playback; copy big files with a job instead of through Finder |
| Mount or preview hangs; iCloud Private Relay is on | Private Relay plus a remote that uses plain HTTP | Settings → Embedded Rclone → **Compatible DNS mode** |
| Status **Error**, or **Sign-in failed** on the SMB share | The connection dropped, or the password was rejected | Click **Remount**; for sign-in failures use **Edit Remote**, then **Retry** |
| "Too many open files" | macOS's default file handle limit | [Increase the file handle limit](https://rcloneview.com/support/howto/FAQ/increase-file-handle-limit-on-macos) |

## FAQ

**Do I need macFUSE to mount cloud storage with RcloneView?** No. RcloneView mounts with nfsmount, which uses the NFS client already in macOS.

**Can RcloneView mount with FUSE-T or FSKit?** No. Its mount window uses nfsmount. FUSE-T and FSKit are options for the rclone command line, outside RcloneView.

**Why does the mounted folder look empty?** The mount location may be inside Desktop, Documents or Downloads, which macOS protects. Grant access as in [Can't See Local Folders on Mac](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac), or mount into `/Users/Shared`.

## What's free and what needs PLUS

- Manual mounting, Standard and Media streaming mount kinds: Free.
- Mount Manager, **Remount**, **Open folder**, **Copy path**: Free.
- Copy jobs, the Transfer tab and Job History: Free.
- Auto mount at login: PLUS.
- Job Scheduling: PLUS.

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

If the mounted Google Drive feels slow when you open files, tune the cache next: [Make a Mounted Google Drive Feel Like Drive for Desktop](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview). Mounting a music or video library? RcloneView Mobile streams it to your phone too (PLUS) and lets you browse & transfer across 68 clouds for free: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) · [what it does](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [rclone mount documentation](https://rclone.org/commands/rclone_mount/) · [rclone nfsmount](https://rclone.org/commands/rclone_nfsmount/) · [rclone forum: mount on macOS Sequoia](https://forum.rclone.org/t/issues-rclone-mount-mac-sequoia/49600) · [rclone forum: FUSE-T via FSKit](https://forum.rclone.org/t/macos-rclone-mount-with-fuse-t-via-fskit/53608) · [rclone forum: nfsmount on macOS slow](https://forum.rclone.org/t/nfsmount-on-macos-extremely-slow/52253)

---

**Related Guides:**

- [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Make a Mounted Google Drive Feel Like Drive for Desktop: Cache Settings That Matter](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [Fix Auto Mount Not Working at Startup — Restore Cloud Drives with RcloneView](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)
- [rclone Mount for Plex and Jellyfin Without Stuttering: The Media Streaming Mount](https://rcloneview.com/support/blog/media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview)

<CloudSupportGrid />
