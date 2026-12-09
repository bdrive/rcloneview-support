---
slug: make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview
title: "Make a Mounted Google Drive Feel Like Drive for Desktop: Cache Settings That Matter"
authors:
  - jay
description: "Make a mounted Google Drive feel like Drive for Desktop on Windows: the four RcloneView cache settings that matter, what to enter, and how to check them."
keywords:
  - Make a mounted Google Drive feel like Drive for Desktop
  - rclone mount Google Drive cache settings
  - Google Drive mount Windows drive letter
  - vfs cache mode full Google Drive
  - rclone mount like Google Drive for desktop
  - Google Drive mount slow to open files
  - Folder listing cache time Google Drive
  - Maximum cache size rclone mount
  - auto mount Google Drive at startup
  - RcloneView Mount Manager
tags:
  - RcloneView
  - google-drive
  - mount
  - vfs
  - windows
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Make a Mounted Google Drive Feel Like Drive for Desktop: Cache Settings That Matter

:::tip[Quick answer]

- Mount Google Drive with **Cache mode** set to `full`, a **Maximum cache size** that fits your disk, a long **Cache retention time**, and a long **Folder listing cache time**. Files you open once then reopen from local disk, close to Drive for desktop's streaming mode.
- Four steps in RcloneView 1.7 or later, no terminal: connect Drive, create the mount, set four cache fields, save and mount.
- Mounting and every cache setting are Free. Mounting the drive by itself when RcloneView starts is Auto mount (PLUS).

:::

You want Google Drive as a drive letter in File Explorer, the way Drive for desktop shows it, without that app. You mounted it with defaults, and now a 30 MB PDF takes a long time to open every time, and a file a colleague added on the web shows up minutes later. The cache settings are what decide both.

<!-- truncate -->

## Before you start

- **Windows** with **RcloneView 1.7 or later**. The cache fields below have these names from 1.7 on.
- **A Google Drive remote.** If you haven't added one, Step 1 covers it.
- **Free disk space for the cache**, ideally on an SSD. Plan on the size of the folders you work in every week, not the whole Drive.
- **About 10 minutes.**

## What you can and can't copy from Drive for desktop

Google describes two modes for Drive for desktop. In **streaming**, files live in the cloud, and local storage is only used for files you work on and recently or frequently used files. In **mirroring**, a full copy sits on your computer ([Google Drive Help: Stream & mirror files](https://support.google.com/drive/answer/13401938), as of December 2026).

An rclone mount can get close to streaming. With rclone's `full` cache mode, data you read is kept on disk, and the cache files are sparse: if an app reads only the start of a file, only that part is stored ([rclone mount: VFS file caching](https://rclone.org/commands/rclone_mount/#vfs-file-caching)). It is not a mirror. A file you have never opened is not on your disk, and a volunteer on the rclone forum put it plainly: a mount [cannot emulate the Google Drive client](https://forum.rclone.org/t/suggested-settings-to-have-an-rclone-mounted-google-drive-behave-like-googles-app/53539). The settings below make the files you use often feel local.

## Step 1 — Connect Google Drive

1. On the **Remote** tab, click **New Remote** and pick **Google Drive**.
2. Sign in to your Google account in the browser that opens and allow access.
3. If the form shows a notice that rclone's shared client ID can be slow or return 403, follow **How to create your own client ID**, then enter your `client_id` and `client_secret` in the remote.

You should now see the Google Drive remote in **Remote Manager**. The own client ID is worth the ten minutes for a drive you will use all day: [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

## Step 2 — Create the mount

1. On the **Remote** tab, click **Mount Manager**, then **New mount**.
2. Select your Google Drive remote. Leave the path empty for the whole of My Drive, or use **Browse** to pick a folder such as `Work`.
3. Choose the **Standard** card ("For opening and saving files, such as documents and photos"). **Media streaming** is for Plex, Jellyfin and video players, and it mounts read-only.
4. Under **Basic**, set **Mount location**: `Auto`, or a free drive letter such as `G:`. Enter a **Volume name** such as `Google Drive`, so File Explorer shows a readable name.

Don't save yet. The full walkthrough of the mount window is in [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive).

## Step 3 — Set the four cache fields

The settings are grouped as **Basic / Cache / Playback / Folder listing / Writing / Permissions / Other**. An empty field shows rclone's own value in grey. Values use rclone's syntax, for example `24h` or `20G`.

| Field (group) | Enter | Why |
|---|---|---|
| **Cache mode** (Cache) | `full` | RcloneView's default is `writes`, which caches only what you save. `full` also keeps what you read, so a reopened PDF comes from disk |
| **Maximum cache size** (Cache) | e.g. `20G` | rclone's default is no limit. Pick a size your disk can spare |
| **Cache retention time** (Cache) | e.g. `720h` (30 days) | rclone's default is `1h`: a file unused for an hour is dropped and downloads again next time |
| **Folder listing cache time** (Folder listing) | e.g. `24h` | rclone's default is `5m`. Longer means folders open from memory instead of asking Google each time |

1. In **Cache**, set **Cache mode** to `full`.
2. Enter **Maximum cache size** and **Cache retention time**.
3. In **Folder listing**, enter **Folder listing cache time**.

You should now see your values in black in those four fields, and rclone's grey defaults everywhere else.

Why a long folder listing time is safe on Google Drive: changes made through the mount show up at once, and for remotes that support polling, rclone picks up changes made elsewhere within its poll interval, `--poll-interval`, default `1m` ([rclone mount docs](https://rclone.org/commands/rclone_mount/), as of December 2026). On the rclone forum, volunteers note that Google Drive is one of the remotes that support polling, and one [suggested a far longer listing time](https://forum.rclone.org/t/guidance-req-mount-flags-for-gdrive-remotes-to-emulate-windows-gdrive-client-behavior/54109) than 24 hours for Drive mounts. If you keep the size small, files simply drop out of the cache sooner. Nothing is lost from Drive.

## Step 4 — Save and mount

1. Click **Save and mount**.
2. Leave the window open on the **Mount Manager** list.

You should now see the new row with **Status** `Mounted`, the drive letter under **Mount point**, and the summary line counting it as mounted.

## Check that it worked

1. In **Mount Manager**, confirm the row says **Mounted**. Use the ⋯ menu → **Open folder** to jump to it.

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="RcloneView Mount Manager on Windows listing a Google Drive:/Music mount on M: tagged Media streaming and a Home NAS Family Photos mount on P:, both with status Mounted" class="img-large img-center" />

Your Standard mount appears the same way, without the **Media streaming** tag.

2. In File Explorer, the mount is a normal drive with your **Volume name**, and folders of photos show thumbnails like on a local disk.

<img src="/support/images/en/captures/windows/mount-explorer-win-dark-01.png" alt="Windows File Explorer showing a drive mounted by RcloneView, Home NAS Family Photos (P:), open on the 2025 Summer folder with twelve large photo thumbnails" class="img-large img-center" />

3. Open a large PDF, close it, and open it again. The second open reads from the cache instead of downloading again.
4. Add a file in Google Drive on the web. It should appear in File Explorer within rclone's poll interval (one minute by default), without waiting for the folder listing time.

<RvCta title="Google Drive as a drive letter you tune" subtitle="RcloneView puts every rclone cache option for a Google Drive mount in labelled fields, so you set cache mode, size and retention without writing mount commands." bullets={["Manual mount and cache fields are free", "Mount Manager shows status and errors", "Auto mount at startup (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Go further — have G: ready at sign-in

Drive for desktop starts with Windows. To get the same feel, turn on **Launch at login** in **General settings**, then open the mount with **Edit** from the ⋯ menu and turn on **Auto mount** (PLUS — included in the 14-day free trial). RcloneView then mounts `G:` by itself every time it starts. Turn on **Open in file manager after mounting** too if you want the drive to open on screen. More: [Auto Mount on Startup](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview).

If a mount with **Auto mount** on is not mounted, Mount Manager marks it **Disconnected**: "Auto mount is on, but this is not mounted".

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| Big files are slow to open every time | **Cache mode** is `writes` or `off`, or **Cache retention time** is still `1h` | Set `full` and a longer retention, then remount. See [Fix slow file opening on cloud mounts](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview) |
| The system drive fills up | No **Maximum cache size** set with `full` mode | Enter a size such as `20G`. See [Fix VFS cache disk full errors](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview) |
| Folders open slowly, or Drive returns 403 | rclone's shared client ID is throttled | Create your own client ID. See [Google Drive slow or 403 with rclone](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview) |
| A file edited on the web still looks old after a few minutes | Polling is off (custom flags set `--poll-interval 0`), so only **Folder listing cache time** refreshes the listing | Remove that flag, or shorten **Folder listing cache time** and remount. See [Fix mount showing outdated files](https://rcloneview.com/support/blog/fix-mount-stale-files-dir-cache-rcloneview) |
| Status **Error** in Mount Manager | rclone could not mount, for example the drive letter is taken | Read the reason shown next to the status, fix it with **Edit**, then click **Remount** |

## FAQ

**Can I get every file offline, like mirroring?** Not with a mount. If you need the whole Drive on disk, copy it to a local folder with a Copy or one-way Sync job instead, and keep the mount for browsing.

**Can I keep two Google accounts mounted?** Yes, one mount per remote, each with its own drive letter and its own cache settings.

**Does the cache count against my Google storage?** No. It is a local copy on your disk.

## What's free and what needs PLUS

- Google Drive remote and own client ID: Free.
- Mount, Mount Manager and all cache fields: Free.
- Launch at login and Open in file manager after mounting: Free.
- Auto mount on startup: PLUS.

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

Use the drive for a week, then look at how much of the cache you actually fill and adjust **Maximum cache size**. If videos stutter from the same Drive, add a second mount of that folder with the **Media streaming** card, as in [Plex VFS cache settings](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview).

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [Google Drive Help: Stream & mirror files with Drive for desktop](https://support.google.com/drive/answer/13401938) · [rclone mount](https://rclone.org/commands/rclone_mount/) · [rclone forum: settings to make a mounted Google Drive behave like Google's app](https://forum.rclone.org/t/suggested-settings-to-have-an-rclone-mounted-google-drive-behave-like-googles-app/53539) · [rclone forum: mount flags for Google Drive remotes](https://forum.rclone.org/t/guidance-req-mount-flags-for-gdrive-remotes-to-emulate-windows-gdrive-client-behavior/54109)

---

**Related Guides:**

- [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Auto Mount on Startup — Always-Ready Cloud Drives in RcloneView](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)
- [Fix Mount Showing Outdated Files — Dir Cache Time Explained](https://rcloneview.com/support/blog/fix-mount-stale-files-dir-cache-rcloneview)
- [Fix VFS Cache Disk Full Errors](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview)

<CloudSupportGrid />
