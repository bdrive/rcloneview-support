---
slug: fix-linux-system-tray-icon-missing-rcloneview
title: "Fix Missing System Tray Icon on Linux — Restore Background Access in RcloneView"
authors:
  - alex
description: "RcloneView tray icon missing on Linux? Check the AppIndicator library, your desktop's tray support, and the Start minimized setting to get tray and mounts back."
keywords:
  - rcloneview tray icon missing linux
  - linux system tray icon not showing
  - libayatana-appindicator3
  - libappindicator3 linux
  - rcloneview start minimized linux
  - rclone gui system tray linux
  - appindicator tray icon fix
  - rcloneview linux troubleshooting
  - background cloud sync linux
tags:
  - RcloneView
  - troubleshooting
  - tips
  - linux
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Fix Missing System Tray Icon on Linux — Restore Background Access in RcloneView

> When RcloneView's tray icon doesn't appear on Linux, the cause is almost always a missing indicator library, a desktop without tray support, or a settings combination that hides the window.

The RcloneView system tray icon does a lot of work. From it you can check mounted drives, toggle mounts, start a new mount, and reopen the main window while jobs keep running in the background. On Linux, tray icons rely on the AppIndicator stack and D-Bus rather than one universal API, so a fresh install on a minimal desktop sometimes shows no icon at all. The fixes below take a few minutes and don't touch your remotes or jobs.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Install the AppIndicator Library RcloneView Needs

RcloneView is a Flutter desktop app. On Linux it requires GTK+ 3.0, a running X11 or Wayland display server, and an indicator library for the tray: **libayatana-appindicator3-1** or **libappindicator3-1**. Without one of these, the main window can still open, but the tray icon has nothing to register with.

Install one of those packages with your distribution's package manager, then quit RcloneView completely and start it again. The .deb and .rpm packages from [rcloneview.com](https://rcloneview.com/src/download.html) are installed directly, not through a package repository, so a dependency can be missing on a trimmed-down system even when the app itself installed cleanly. RcloneView's tested base is Ubuntu 22.04 LTS. On other distributions, check the indicator package name in your distro's own repositories.

<img src="/support/images/en/blog/new-remote.png" alt="RcloneView main window running on a Linux desktop" class="img-large img-center" />

## Confirm Your Desktop Actually Shows Tray Icons

Some desktop environments and window managers don't show AppIndicator icons out of the box and need a tray extension, panel applet, or status bar module turned on first. If other apps' tray icons are also missing, the problem is the desktop session, not RcloneView. Enable your environment's indicator or status-notifier support, log out and back in, then relaunch RcloneView.

A quick test: if the main window opens and you can use mounts from the **Mount Manager**, the app itself is healthy and only the tray is missing.

<img src="/support/images/en/howto/rcloneview-basic/mount-from-mount-manager.png" alt="Managing mounts from Mount Manager while the tray icon is unavailable" class="img-large img-center" />

## Watch for the "Start Minimized" Trap

Under Settings > General, **Start minimized** launches RcloneView straight into the tray, and **Launch at login** starts it automatically. If the tray icon can't appear, those two settings together make it look as if the app never started, because it is running with no window and no icon. Start RcloneView from your application menu. If that brings up no window, turn off **Start minimized** until the tray works. Likewise, while the tray is missing, enable **Quit on close** so the close button really exits instead of hiding the app where you can't reach it.

<img src="/support/images/en/howto/rcloneview-basic/job-history.png" alt="Checking Job History to confirm background jobs ran in RcloneView" class="img-large img-center" />

## Verify Background Jobs Still Run

Jobs keep running whether or not the tray icon shows. Open **Job History** to confirm recent runs finished with a Completed status. If you need logs for a support request, enable rclone logging under Settings > Embedded Rclone and set the log level to DEBUG.

## Getting Started

1. **Download RcloneView** from [rcloneview.com](https://rcloneview.com/src/download.html).
2. Install libayatana-appindicator3-1 or libappindicator3-1 and confirm a GTK+ 3 desktop session is running.
3. Turn on your desktop's tray or indicator support, then relaunch RcloneView.
4. Turn **Start minimized** back on only after the tray icon appears.

RcloneView mounts and syncs 90+ providers from one window on Windows, macOS, and Linux, and the tray keeps all of that one click away.

---

**Related Guides:**

- [System Tray and Background Sync — Keep Cloud Jobs Running in RcloneView](https://rcloneview.com/support/blog/system-tray-background-sync-rcloneview)
- [RcloneView on Debian Linux — Cloud Storage Sync and Backup](https://rcloneview.com/support/blog/rcloneview-debian-linux-cloud-sync)
- [Install and Use RcloneView on Linux Mint for Cloud Sync](https://rcloneview.com/support/blog/rcloneview-linux-mint-cloud-sync)

<CloudSupportGrid />
