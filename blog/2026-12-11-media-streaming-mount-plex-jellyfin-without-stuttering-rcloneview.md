---
slug: media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview
title: "rclone Mount for Plex and Jellyfin Without Stuttering: The Media Streaming Mount — Google Drive, B2 or SFTP"
authors:
  - morgan
description: "Set up an rclone mount for Plex and Jellyfin in RcloneView with the Media streaming mount kind: cache and read-ahead filled in, read-only, no flags to type."
keywords:
  - rclone mount for Plex and Jellyfin without stuttering
  - Media streaming mount RcloneView
  - rclone mount Plex stuttering
  - rclone mount Jellyfin buffering
  - Plex Google Drive mount settings
  - Jellyfin Backblaze B2 mount
  - SFTP mount for Plex library
  - rclone vfs read ahead Plex
  - Mount Manager RcloneView
  - read-only cloud mount for media server
tags:
  - RcloneView
  - mount
  - plex
  - media
  - feature
  - google-drive
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# rclone Mount for Plex and Jellyfin Without Stuttering: The Media Streaming Mount — Google Drive, B2 or SFTP

:::tip[Quick answer]

- In RcloneView 1.7 or later, pick **Media streaming** when you create a mount. It fills in the cache and read-ahead values for video players and mounts the folder read-only, so you don't hand-tune VFS flags.
- Four steps in Mount Manager, no terminal: pick the remote folder, choose **Media streaming**, set the mount location, then **Save and mount**. Have the remote (Google Drive, Backblaze B2 or SFTP) added already.
- The mount and Mount Manager are free. Mounting it again at every startup needs **Auto mount** (PLUS).

:::

You keep the film and TV library in Google Drive, a Backblaze B2 bucket or a box you reach over SFTP, and Plex or Jellyfin reads it through an rclone mount. Episodes skip, pause to buffer, or take half a minute to start, and every forum thread answers with a different wall of `--vfs-*` flags.

<!-- truncate -->

## What's new

In RcloneView 1.7 or later on Windows, macOS and Linux, the new and edit mount window opens with two cards. **Standard** is "For opening and saving files, such as documents and photos". **Media streaming** fills in cache and read-ahead values "so Plex, Jellyfin and video players can read videos without stuttering". It also mounts read-only and sizes the maximum cache from the free space on your disk. Mount Manager marks these mounts with a "Media streaming" tag. Both cards are free on Windows, macOS and Linux.

What the preset changes is the read path. rclone reads `--buffer-size` plus `--vfs-read-ahead` bytes ahead of the player, the first in memory and the second on disk ([rclone mount documentation](https://rclone.org/commands/rclone_mount/), as of December 2026). The Media streaming card fills in the cache and read-ahead values for you. For what each cache mode does, read [Optimize Plex Performance with RcloneView's VFS Cache](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview); this post covers only the setup.

## Before you start

- RcloneView 1.7 or later, installed on the same computer that runs Plex Media Server or Jellyfin. The mount is a local folder or drive letter, so the media server must sit next to it. RcloneView is a desktop app and needs a display; on a headless server, use the rclone command line there instead.
- The remote that holds your library, already added: Google Drive (sign-in in the browser), Backblaze B2 (Application Key ID and Application Key, see the [Backblaze B2 guide](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)) or SFTP (host and SSH login, see the [SFTP guide](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)).
- Free disk space for the cache. The preset sizes the cache from it, so a nearly full system disk leaves little room.
- About five minutes.

## Step 1 — Open Mount Manager and start a new mount

1. Click the **Remote** tab, then **Mount Manager**.
2. Click **New mount**.
3. Select the remote, then use **Browse** to choose the library folder, for example `Movies` or `Music`.

You should now see the mount window with the remote path filled in. You can also start from the explorer: select the folder and click the Mount icon in the panel toolbar, as the [mount guide](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) shows.

## Step 2 — Choose Media streaming

1. At the top of the window, click the **Media streaming** card.
2. Leave the cache and read-ahead fields as the preset filled them. An empty field shows rclone's own value in grey; you don't need to type anything.

You should now see **Media streaming** selected and **Read only** switched on.

<img src="/support/images/en/captures/macos/mount-media-streaming-mac-dark-01.png" alt="RcloneView mount window on macOS with the Media streaming kind selected for Plex and Jellyfin, read-only with cache and read-ahead filled in, Google Drive /Music with the mount location /Users/Shared/RcloneView/Music, and a notice about the shared client ID" class="img-large img-center" />

Google Drive remotes with an empty `client_id` show the notice in the screenshot: rclone's shared client ID can be slow or return 403. A media library lists many folders, so follow [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) before you point Plex at the mount.

## Step 3 — Set the mount location

1. In **Mount location**, keep **Auto** for a drive letter on Windows, or pick one from the list. On macOS and Linux, click **Browse** and pick an empty folder such as `/Users/Shared/RcloneView/Movies`.
2. For an SFTP library that receives new files, set **Refresh new files** in the mount settings, so new episodes show up without remounting. On Windows it is not available when cmount runs as a separate process.

You should now see the real path (and on Windows the Explorer drive name) under **Mount location**. On macOS, Media streaming always uses nfsmount, so nothing else needs to be installed.

## Step 4 — Save and mount

1. Click **Save and mount**.

You should now see the row in Mount Manager with the status **Mounted** and the "Media streaming" tag.

## Check that it worked

1. In Mount Manager, read the summary line: "\{n\} mounts · \{m\} mounted · 0 need attention".
2. Click **⋯** on the row, then **Open folder**. Your library folders open in Finder or File Explorer.
3. Use **⋯** → **Copy path**, and paste that path into the folder list of your Plex or Jellyfin library.
4. Play one long file from start to finish, then seek forward once.

<img src="/support/images/en/captures/macos/mount-manager-mac-dark-01.png" alt="RcloneView Mount Manager on macOS listing Google Drive:/Music with the Media streaming tag mounted to /Users/Shared/RcloneView/Music and Home NAS:/Family Photos, both Mounted with nfsmount, and the summary 2 mounts · 2 mounted · 0 need attention" class="img-large img-center" />

If a mount drops, its status turns to **Error** with rclone's reason and the time, and a **Remount** button brings it back.

<RvCta title="Mount your media library for Plex" subtitle="RcloneView fills in cache and read-ahead values for video playback when you pick Media streaming, so the library mounts without hand-written VFS flags." bullets={["Media streaming mount kind, read-only", "Mount Manager shows status and Remount", "Auto mount at startup (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Go further

- **Have the library ready before the media server starts.** Turn on **Auto mount** (PLUS — included in the 14-day free trial) in the mount window. Mount Manager then shows **Disconnected** ("Auto mount is on, but this is not mounted") whenever it is missing, so a server that rebooted overnight is easy to spot. [Auto Mount on Startup](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview) walks through it.
- **Moving the server to another PC?** In Remote Manager, open the menu with the tooltip "Back up or restore remotes" and use **Export remotes to a file…** (Remote Import & Export (PLUS), 7-day trial), then **Import remotes from a file…** on the new machine. Keep that file private unless you tick **Leave out passwords and tokens**.

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| Plex can't add files or delete media | The Media streaming mount is read-only by design | Add files with the explorer or a sync job, or create a second **Standard** mount for writing |
| Status **Error** in Mount Manager | The connection dropped; rclone's reason is shown | Click **Remount**; for SFTP with **Sign-in failed**, use **Edit Remote**, then **Retry** |
| Google Drive listing is slow or returns 403 | The remote uses rclone's shared client ID | [Create your own client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) and enter it in Edit Remote |
| Plex shows an empty library after a reboot | The mount was not mounted when the server started | Mount from Mount Manager, then rescan; or turn on Auto mount (PLUS) |
| Stutter stays on one device only | Possibly not the mount: in one [rclone forum thread](https://forum.rclone.org/t/vfs-mount-stuttering-skipping-during-plex-playback/28148), the log showed playback from the cache and the poster then suspected the browser player | Test the same file on a second player before changing mount settings |

## FAQ

**It still buffers. Is the mount the problem?** Check where the time goes first. In one [rclone forum thread](https://forum.rclone.org/t/lots-of-buffering-plex-via-rclone-mount/31367), the log showed the file already in the cache, which moved the problem to the server, the network to the player or transcoding. Ask whether Plex is direct playing or transcoding, and whether server and player are far apart.

**Can I change the values the preset filled in?** Yes. The settings are grouped as Basic, Cache, Playback, Folder listing, Writing, Permissions and Other, and every field stays editable.

**Does it work with Jellyfin and other players too?** Yes. The mount is an ordinary folder or drive, so any media server on that computer can read it.

## What's free and what needs PLUS

- Media streaming mount kind and manual mounting: Free.
- Mount Manager, **Remount**, **Open folder** and **Copy path**: Free.
- Auto mount at startup: PLUS.
- Remote Import & Export: PLUS (7-day trial).

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

Once playback is steady, tune the cache to your disk and library size with [Optimize Plex Performance with RcloneView's VFS Cache](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview). Want the same library on your phone? RcloneView Mobile streams video from your cloud (PLUS) and lets you browse and transfer across 68 clouds for free: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) · [what it does](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [rclone mount documentation](https://rclone.org/commands/rclone_mount/) · [rclone forum: VFS mount stuttering during Plex playback](https://forum.rclone.org/t/vfs-mount-stuttering-skipping-during-plex-playback/28148) · [rclone forum: buffering with Plex via rclone mount](https://forum.rclone.org/t/lots-of-buffering-plex-via-rclone-mount/31367)

---

**Related Guides:**

- [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Optimize Plex Performance with RcloneView's VFS Cache — Smooth Cloud Playback](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview)
- [Auto Mount on Startup — Always-Ready Cloud Drives in RcloneView](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)
- [Fix Auto Mount Not Working at Startup — Restore Cloud Drives with RcloneView](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)

<CloudSupportGrid />
