---
slug: rcloneview-mobile-back-up-stream-sync-phone-own-cloud
title: "RcloneView Mobile: back up, stream and sync your phone with your own cloud"
authors:
  - kai
description: "RcloneView Mobile backs up phone photos, streams media and syncs folders with Google Drive, OneDrive, Amazon S3 or your NAS — 68 clouds, no account needed."
keywords:
  - RcloneView Mobile
  - back up phone to your own cloud
  - phone photo backup to Google Drive
  - stream videos from cloud on phone
  - sync phone with Amazon S3
  - phone backup to Synology NAS
  - rclone app for Android and iPhone
  - RcloneView Photo Backup
  - import rclone remotes to phone
tags:
  - RcloneView
  - mobile
  - android
  - ios
  - backup
  - cloud-sync
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# RcloneView Mobile: back up, stream and sync your phone with your own cloud

> Put your phone's photos, videos and folders into storage you already pay for and control — without commands and without a new account.

Most phone backup apps push you into their own cloud. RcloneView Mobile works the other way round: it talks directly to 68 clouds, including Google Drive, OneDrive, Amazon S3 and your own NAS, with no middleman server and no sign-in. If you have never set up a cloud backup before, this guide shows what the app does and how to get your first backup running in a few minutes.

**Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

<!-- truncate -->

## Connect Your Cloud in Two Ways

Both options are free. **Add manually** opens the "Add a cloud" picker, grouped into Frequently used, Object Storage, File Servers, Cloud Drives and Wrappers. Google Drive and OneDrive sign in through a browser; Amazon S3 asks for your access keys; a Synology NAS can be added from File Servers, for example over SFTP or WebDAV.

<img src="/support/images/en/captures/ios/add-cloud-picker-ios-dark-01.png" alt="RcloneView Mobile on iPhone: the Add a cloud picker with Frequently used and Object Storage groups" class="img-phone img-center" />

**Import from Desktop** is faster if you already use RcloneView on a computer. Choose **Send to Mobile** on the desktop, scan the QR code with "Start QR Scan" and enter the 6-digit PIN. The QR is encrypted and expires after 60 seconds, and nothing passes through a server. Credentials stay in the iOS Keychain or Android Keystore.

<img src="/support/images/en/captures/ios/qr-import-desktop-ios-dark-01.png" alt="RcloneView Mobile on iPhone: Import from Desktop steps with the Start QR Scan button" class="img-phone img-center" />

On the free version you can browse, upload, download, rename and delete files in every connected cloud.

## Back Up Photos and Videos Automatically

**Media Backup** (PLUS) uploads new and existing photos and videos to one cloud folder you choose. The setup asks "Where do we back up?", then a folder layout — "Year / Month folders" is the default. Files keep their original format (HEIC is not converted), and the app never deletes cloud files.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile Media Backup on iPhone: choosing where to back up photos and videos" class="img-phone img-center" />

Defaults protect your data plan: "Only on Wi-Fi" is on and "Minimum battery" is 30%. On Android the backup runs as a foreground service; on iPhone, iOS decides when the app may work in the background, so most uploading happens while the app is open. Once items are verified in the cloud, **Free up space** (PLUS, Android 11+ on Android) removes only the matching copies from your phone.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="RcloneView Mobile backup rules on iPhone: Only on Wi-Fi and a 30% minimum battery" class="img-phone img-center" />

## Stream Without Downloading

**Streaming** (PLUS) plays video, music and photos straight from the cloud — a holiday video on OneDrive or a music folder on S3 — without saving files to the phone. Resume points, subtitles and background audio are included.

<img src="/support/images/en/captures/ios/video-player-ios-dark-01.png" alt="RcloneView Mobile on iPhone playing a video straight from a NAS, with subtitle and audio controls" class="img-phone img-center" />

## Keep Folders in Sync

The **Sync tab** (PLUS) runs folder jobs between clouds or between phone and cloud. Pick **Backup** (destination is never deleted) or **Sync** (destination matches the source), and check "Preview changes" before the first run. A schedule can use "Notify me", which sends a reminder you tap to run. "Run automatically" starts the job by itself: on Android at the set time; on iPhone, iOS decides when it runs, and if it can't run within an hour you get a notification to tap and run it.

<img src="/support/images/en/captures/ios/sync-new-job-schedule-ios-dark-01.png" alt="RcloneView Mobile on iPhone: choosing Manual only, Notify me or Run automatically for a Sync job" class="img-phone img-center" />

## Getting Started

1. **Install RcloneView: Photo Backup** from [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) or the [App Store](https://apps.apple.com/app/id6773249753).
2. Add your cloud manually, or import every remote from RcloneView Desktop with one QR — one PLUS license covers both apps.
3. Activate PLUS: on Android with a license key, or QR import from desktop; on iPhone also in the app.
4. Open Media Backup, choose the destination folder, and start your first backup.

Your phone's memories end up in a cloud you choose, organised the way you like.

---

**Related Guides:**

- [How to Back Up Google Photos to an External Drive or NAS — Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)
- [How to Backup, Migrate, and Manage Your Rclone Config with RcloneView](https://rcloneview.com/support/blog/backup-migrate-rclone-config-rcloneview)
- [Use rclone on Synology NAS with a GUI: No SSH Required](https://rcloneview.com/support/blog/rcloneview-synology-rclone-gui)

<CloudSupportGrid />
