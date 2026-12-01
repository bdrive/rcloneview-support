---
slug: fix-mount-manager-edit-delete-greyed-out-rcloneview
title: "Fix Mount Manager Edit and Delete Greyed Out — Change Mount Settings in RcloneView"
authors:
  - steve
description: "Mount Manager Edit or Delete greyed out in RcloneView? Learn why mounted drives are locked, how to unmount safely, and how to change cache and drive settings."
keywords:
  - RcloneView Mount Manager
  - mount edit greyed out
  - cannot delete mount RcloneView
  - change mount settings
  - unmount cloud drive
  - rclone mount settings GUI
  - VFS cache mode change
  - cloud drive troubleshooting
  - mount open button disabled
tags:
  - RcloneView
  - troubleshooting
  - tips
  - mount
  - vfs
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Fix Mount Manager Edit and Delete Greyed Out — Change Mount Settings in RcloneView

> If the Edit or Delete button won't respond in Mount Manager, the mount is still active — unmount it first, change the settings, then mount it again.

You open Mount Manager to switch a cloud drive's cache mode or give it a different drive letter, and the **Edit** and **Delete** buttons are disabled. Nothing is broken: RcloneView locks a mount's configuration while that mount is live. This guide explains the rule, the safe way to apply changes, and the related case where **Open** is greyed out. Unlike mount-only tools, RcloneView also syncs and compares folders — on the FREE license.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Why the Buttons Are Disabled

Mount Manager shows different actions depending on each mount's status. A **Mounted** entry offers **Unmount** and **Open** (open in your file explorer). An **Unmounted** entry offers **Mount**, **Edit**, and **Delete**. So Edit and Delete are disabled while a drive is mounted, and Open is disabled while it is unmounted.

The lock prevents a running drive from having its target, cache mode, or remote path changed underneath open files. Picture a video editor with a project open from a mounted `S:` drive: changing the cache settings mid-session could leave half-written files in an inconsistent state.

<img src="/support/images/en/howto/rcloneview-basic/mount-from-mount-manager.png" alt="Mount Manager in RcloneView showing mounted and unmounted drives" class="img-large img-center" />

## Unmount Safely, Then Edit

1. Close any files or applications using the mounted drive, and let pending uploads finish. With the default **writes** cache mode, recently saved files may still be uploading in the background, so give them time to finish before unmounting.
2. In Mount Manager, select the drive and click **Unmount**. You can also toggle it from the system tray icon's Mount menu.
3. The entry now shows as Unmounted, and **Edit** and **Delete** become available.
4. Click **Edit**, change what you need, then **Save and mount** to bring the drive back with new settings.

If Unmount fails because a file is still open, close the application holding it (a terminal sitting in the mounted folder counts) and try again.

<img src="/support/images/en/howto/rcloneview-basic/mount-from-remote-explorer.png" alt="Mounting a cloud folder from the Remote Explorer in RcloneView" class="img-large img-center" />

## Settings Worth Revisiting While You're There

The edit dialog is a good moment to review the options that cause most mount complaints:

- **Cache mode** — off, minimal, writes (default), or full. Apps that need random access to large files often behave better with full.
- **Maximum cache size** — empty by default (rclone's default, no limit). Set a size such as `10G` if the cache is filling your local disk.
- **Folder listing cache time** — controls how long folder listings are trusted; lower it if new cloud files appear late.
- **Read only** — useful for archive drives that should never be modified.
- **Mount location** — a drive letter on Windows, or a custom path on macOS and Linux.
- **Auto mount** — remounts the drive at startup (PLUS license).

<img src="/support/images/en/blog/new-remote.png" alt="Reviewing remote and mount configuration in RcloneView" class="img-large img-center" />

## When Delete Is the Right Move

Deleting a mount entry removes only the mount configuration — not the remote and not your cloud files. If you no longer need a drive, unmount it and delete the entry to keep Mount Manager tidy. You can recreate it from the Remote Explorer at any time.

## Getting Started

1. **Download RcloneView** from [rcloneview.com](https://rcloneview.com/src/download.html).
2. Open **Mount Manager** from the Remote tab and check the status of the drive you want to change.
3. Close open files, then **Unmount** the drive to unlock Edit and Delete.
4. Edit the settings and click **Save and mount** to apply them.

Once you know the mounted/unmounted rule, changing a cloud drive's settings becomes a routine task instead of guesswork.

---

**Related Guides:**

- [Fix Mount Drive Letter Conflicts — Windows Cloud Storage Troubleshooting with RcloneView](https://rcloneview.com/support/blog/fix-mount-drive-letter-conflict-windows-rcloneview)
- [Read-Only Mount — Protect Cloud Files from Accidental Changes in RcloneView](https://rcloneview.com/support/blog/read-only-mount-protect-cloud-files-rcloneview)
- [Auto Mount on Startup — Always-Ready Cloud Drives in RcloneView](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)

<CloudSupportGrid />
