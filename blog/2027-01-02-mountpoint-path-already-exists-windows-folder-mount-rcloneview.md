---
slug: mountpoint-path-already-exists-windows-folder-mount-rcloneview
title: "\"mountpoint path already exists\" When Mounting to a Folder on Windows — Fix"
authors:
  - steve
description: "Fix \"mountpoint path already exists\" on Windows: the mount folder must not exist yet. Find what is there, remove it safely and mount again in RcloneView."
keywords:
  - '"mountpoint path already exists" when mounting to a folder on Windows'
  - mountpoint path already exists
  - rclone mount to folder Windows
  - failed to mount FUSE fs Windows
  - WinFsp mount point in use
  - mount OneDrive to a folder
  - mount Dropbox to a folder Windows
  - rclone mount C drive folder
  - RcloneView Mount to local path
tags:
  - RcloneView
  - windows
  - mount
  - troubleshooting
  - onedrive
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# "mountpoint path already exists" When Mounting to a Folder on Windows — Fix

:::tip[Quick answer]

- On Windows, the folder you mount to must **not** exist. Create the parent (`C:\Clouds`), leave out the last folder (`C:\Clouds\OneDrive`), and mount again.
- Four steps and two short commands. If the folder holds files, pick a new name instead of deleting it. Never delete the folder your OneDrive or Dropbox app syncs.
- Mounting by hand and Mount Manager are Free. Mounting at startup is Auto mount (PLUS).

:::

You want OneDrive or Dropbox to open at a path like `C:\Clouds\OneDrive` instead of taking another drive letter. So you did the sensible thing and made the folder first. The mount then refuses to start, and the folder it complains about is empty.

<!-- truncate -->

## What "mountpoint path already exists" means

The full line looks like this, with your own path at the end:

```text
Fatal error: failed to mount FUSE fs: mountpoint path already exists: C:\tmp\mount
```

You can meet it after `rclone mount` in a terminal, or in RcloneView's **Mount Manager**, where a failed mount gets the status **Error** and shows rclone's reason.

Windows and Linux work in opposite ways here. On Linux and macOS, rclone mounts onto an empty folder that already exists. On Windows, the path has to be "a nonexistent subdirectory of an existing parent directory or drive" ([rclone mount documentation](https://rclone.org/commands/rclone_mount/), as of January 2027). The mount makes the last folder itself. If anything has that name already, even an empty folder, rclone stops.

That is also why the folder being empty doesn't help. In the [rclone forum thread](https://forum.rclone.org/t/fatal-error-failed-to-mount-fuse-fs-mountpoint-path-already-exists/46812) about this message, the user's folder had no data in it and no other rclone was running. The advice was to delete the folder and run the mount again.

## Causes and fixes

| Cause | How to check | Fix |
|---|---|---|
| You created the mount folder yourself | It is listed as `<DIR>` and is empty | Remove the empty folder (Step 3) |
| The folder has files in it | It is listed as `<DIR>` and has contents | Leave it alone and mount to a new name (Step 4) |
| The path is your OneDrive or Dropbox sync folder | It is the folder your sync app uses, such as `C:\Users\you\OneDrive` | Choose another path. Don't delete this one |
| Another mount is using the path | It is listed as `<JUNCTION>` | Unmount the other one (Step 2) |
| A script or program recreates the folder | It is back after you removed it | Remove the `mkdir` line from the script, or use a different path |

## Fix it step by step

The examples use `C:\Clouds` as the parent and `C:\Clouds\OneDrive` as the mount path. Replace both with yours.

### Step 1 — See what is at the path

1. Open the Start menu, type `cmd` and open **Command Prompt**.
2. List the parent folder, including hidden items:

```bat
dir /a "C:\Clouds"
```

You should now see one of three things next to `OneDrive`:

- `<DIR>`: an ordinary folder is in the way. Go to Step 3.
- `<JUNCTION>`: a link, which is how a mounted folder appears in a [listing posted on the forum](https://forum.rclone.org/t/fatal-error-failed-to-mount-fuse-fs-mountpoint-path-already-exists/46812). Go to Step 2.
- No `OneDrive` line at all: the path is free. Go to Step 4.

If Windows can't find `C:\Clouds` itself, create it. The parent has to exist.

### Step 2 — Release a mount that still uses the folder

1. In RcloneView, open the **Remote** tab and click **Mount Manager**.
2. Look for the same path in the **Mount point** column. If that row says **Mounted**, close any files you have open from it and click **Unmount**.
3. If you started a mount with `rclone mount` in a terminal, go to that window and press `Ctrl+C`.
4. Run the `dir` command from Step 1 again.

You should now see no `OneDrive` line. If a plain `<DIR>` is left, continue with Step 3.

Don't end every `rclone.exe` you find in Task Manager. RcloneView runs its own rclone, and stopping it ends your other mounts and transfers.

### Step 3 — Remove the empty folder

**Stop if this is the folder your OneDrive or Dropbox app syncs.** Deleting an online-only file there deletes it from the cloud and your other devices too ([Microsoft](https://support.microsoft.com/en-us/onedrive/save-disk-space-with-onedrive-files-on-demand-for-windows), [Dropbox](https://help.dropbox.com/sync/make-files-online-only)). Go to Step 4 and use a different path.

Otherwise, in **Command Prompt**:

```bat
rmdir "C:\Clouds\OneDrive"
```

Type it exactly like this, without `/s`. Plain `rmdir` refuses to delete a folder with files in it and answers `The directory is not empty` ([Microsoft](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/rmdir)). That makes it a better choice here than the Delete key. With `/s` it would delete the contents as well.

You should now get no message, and the folder is gone. If you see "not empty", keep the folder and use a new name in the next step.

### Step 4 — Mount to a path that doesn't exist yet

1. In **Mount Manager**, open the **⋯** menu on the failed row and click **Edit**. For a first mount, click **New mount** instead.
2. Choose **Standard**. Then select the **Remote**, and a **Remote path** if you want a single folder of it.
3. Under **Mount location**, tick **Mount to local path** and enter the full path, for example `C:\Clouds\OneDrive`. Don't create that last folder.

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-01.png" alt="RcloneView Mount window on Windows, Basic section, with Remote, Remote path, Mount location set to drive M: and the unticked Mount to local path checkbox beside it" class="img-large img-center" />

*The screenshot shows a Media streaming mount on drive letter M:. For a folder mount, tick **Mount to local path** next to the drive letter.*

4. Leave **Network drive** off. rclone supports network drive mode with a drive letter, not with a folder path ([rclone docs](https://rclone.org/commands/rclone_mount/)).
5. Click **Save and mount**.

You should now see the row change to **Mounted**. The other fields are explained in [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive).

**Don't need a folder path?** Leave **Mount to local path** unticked and keep **Mount location** on `Auto`. You get a free drive letter, and this error can't come from a folder. If the letters themselves clash, see [Fix Mount Drive Letter Conflicts](https://rcloneview.com/support/blog/fix-mount-drive-letter-conflict-windows-rcloneview).

## Confirm it's fixed

1. In **Mount Manager**, the **Status** is **Mounted**, **Mount point** shows your folder path, and the line at the bottom ends in "0 need attention".

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="RcloneView Mount Manager on Windows with two rows in status Mounted, the columns Source, Mount point, Method and Auto, and the summary 2 mounts, 2 mounted, 0 need attention" class="img-large img-center" />

*These two mounts use drive letters. With a folder mount, the **Mount point** column has the path instead.*

2. Open the **⋯** menu and click **Open folder**. File Explorer shows your OneDrive or Dropbox files.
3. Unmount and mount once more. If the second try works too, nothing is recreating the folder behind your back.

<RvCta title="Mount OneDrive or Dropbox to a folder" subtitle="RcloneView lets you type the folder path in a form, and Mount Manager shows rclone's reason when a mount fails." bullets={["Folder path or drive letter", "Error reason and Remount button", "Auto mount at startup (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## If a different message appears

| Message or symptom | Cause | Fix |
|---|---|---|
| `Cannot create WinFsp-FUSE file system: mount point in use` | The same problem, as reported with an [older rclone version](https://forum.rclone.org/t/windows-rclone-mount-refuses-pathname-mount-point-winfsp-issue/15264) | Follow Steps 1 to 4 |
| `--allow-non-empty flag does nothing on Windows` | The flag was copied from a Linux guide. It is [not supported on Windows](https://rclone.org/commands/rclone_mount/) | Remove it. It can't make rclone use an existing folder |
| The mount fails although the last folder is gone | The parent folder or its drive is missing | Create the parent, or reconnect the drive |
| **Sign-in failed** | The password of an SFTP, FTP, WebDAV or SMB remote was rejected | Click **Edit Remote**, correct it, then **Retry** |

## Prevent it next time

- **Keep one parent folder for mounts.** Create `C:\Clouds` once and never create anything inside it by hand.
- **Give every mount its own name**, such as `C:\Clouds\OneDrive` and `C:\Clouds\Dropbox`. Two mounts can't share a path.
- **Stay out of sync folders.** If the OneDrive or Dropbox app is installed, don't mount inside the folder it manages.
- **Let RcloneView start the mount.** Batch files that run `mkdir` before `rclone mount` bring this error back at every sign-in. Edit the mount and turn on **Auto mount** (PLUS — included in the 14-day free trial), then turn on **Launch at login** in the **General** settings.

## Still stuck?

1. Go to Settings → **Embedded Rclone** and tick **Enable rclone Logging**.
2. Set **Log level** to **DEBUG** and click **Restart Embedded Rclone**. This stops running mounts and transfers.
3. Try the mount again, then click **Open log folder** and find the lines with "mountpoint".

Post those lines and the output of `dir /a` for the parent folder at [forum.rcloneview.com](https://forum.rcloneview.com). Remove names and tokens first.

## FAQ

**Will removing the empty folder delete my cloud files?** An empty folder you made for the mount has no link to the cloud. Before you remove anything, make sure nothing is mounted there and that it isn't your sync app's folder.

**Can I mount several clouds under one folder?** Yes. Add one mount per cloud and give each its own subfolder name under the same parent.

## What's free and what needs PLUS

- Mounting by hand, to a folder or a drive letter: Free.
- Mount Manager with error reasons and **Remount**: Free.
- rclone logging: Free.
- Auto mount on startup: PLUS.

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

If files open slowly from the new folder, go through [the cache mode settings](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview) next.

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [rclone mount documentation](https://rclone.org/commands/rclone_mount/) · [Microsoft: rmdir](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/rmdir) · [Microsoft: OneDrive Files On-Demand](https://support.microsoft.com/en-us/onedrive/save-disk-space-with-onedrive-files-on-demand-for-windows) · [Dropbox: online-only files](https://help.dropbox.com/sync/make-files-online-only)

---

**Related Guides:**

- [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Fix Mount Drive Letter Conflicts on Windows](https://rcloneview.com/support/blog/fix-mount-drive-letter-conflict-windows-rcloneview)
- [Fix Auto Mount Not Working at Startup](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)
- [Fix Slow File Opening on Cloud Mounts](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview)

<CloudSupportGrid />
