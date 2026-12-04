---
slug: google-photos-alternative-android-backup-own-cloud-no-server-rcloneview
title: "Google Photos Alternative Without a Server: Back Up Android Photos to Your Own Cloud — Backblaze B2, OneDrive or Your NAS"
authors:
  - alex
description: "A Google Photos alternative without a server: RcloneView Mobile backs up Android photos and videos to Backblaze B2, OneDrive or your Synology NAS automatically."
keywords:
  - Google Photos alternative without a server
  - back up Android photos to your own cloud
  - Android photo backup to Backblaze B2
  - Android photo backup to Synology NAS
  - back up Android photos to OneDrive
  - self-hosted photo backup without Docker
  - automatic photo backup app Android
  - RcloneView Mobile Media Backup
  - check backup integrity photos
  - RcloneView Photo Backup
tags:
  - RcloneView
  - mobile
  - android
  - backup
  - backblaze-b2
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Google Photos Alternative Without a Server: Back Up Android Photos to Your Own Cloud — Backblaze B2, OneDrive or Your NAS

:::tip[Quick answer]

- Install RcloneView Mobile, add Backblaze B2, OneDrive or your NAS, and turn on **Media Backup** (PLUS): new and existing photos and videos on the phone upload to a folder you choose. Nothing to host, no Docker, no account.
- Seven steps in the app. Have your cloud login or keys ready, and plan the first run on Wi-Fi.
- Adding clouds and browsing files are Free. Media Backup, Check backup integrity and Free up space are PLUS (Android: a license key, or QR import from RcloneView Desktop).
- **Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

Your phone keeps nagging that Google storage is full, and the usual escape route is a self-hosted gallery such as Immich, which needs a server you install and keep running. You want something smaller: every photo and video on your Android phone copied automatically to storage you already control, whether that is a Backblaze B2 bucket, a OneDrive plan you pay for anyway, or the Synology NAS in the closet.

<!-- truncate -->

## Before you start

- An Android phone with Android 7.0 or later. Free up space (PLUS), the optional last step, needs Android 11+.
- One destination and its sign-in details:
  - **Backblaze B2:** an Application Key ID and Application Key ([how to get them](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)).
  - **OneDrive:** your Microsoft account; sign-in happens in a browser inside the app.
  - **Synology NAS:** SFTP or WebDAV turned on, plus a user and password ([SFTP settings](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)).
- A PLUS license: Media Backup (PLUS) needs one, and RcloneView Mobile has no in-app trial.
- Wi-Fi and a charged phone for the first run, which uploads everything already on the phone.

What this does not do: it backs up the photos and videos stored on your phone. Photos that live only in Google Photos are not touched, and third-party apps can't pull them out through Google's API: since March 31, 2025 the Google Photos Library API only manages media the connecting app uploaded itself (as of December 2026, [Google's announcement](https://developers.google.com/photos/support/updates)). Google Takeout is the way to export those ([Takeout + RcloneView guide](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)). This guide does not connect a Google Photos remote.

## Set it up

### Step 1 — Install the app and activate PLUS

1. Install **RcloneView: Photo Backup** from Google Play.
2. Activate PLUS. On Android there is no purchase inside the app: use **Register license** (email plus the 16-character key), or **Import QR from desktop** if RcloneView Desktop already holds your PLUS license.

You should now see your license status in **Settings**.

### Step 2 — Add your cloud

1. On the onboarding screen, choose **Add manually** (or **Import** if your remotes are already in RcloneView Desktop).
2. In "Add a cloud", type the provider in the search box, for example "B2", "OneDrive" or "SFTP".
3. Fill in the form: B2 asks for the key pair; OneDrive opens a sign-in page; SFTP or WebDAV asks for the NAS address, user and password.

You should now see the cloud under "My clouds" on the **Home** tab. Open it once and browse a folder to confirm the login works. Credentials are kept in the Android Keystore.

### Step 3 — Open Media Backup and allow photo access

1. Tap the **Media Backup** tab.
2. Follow the intro and grant access to photos and videos when Android asks.

You should now see the setup start at "Where do we back up?". Media Backup reads originals with their location data intact.

### Step 4 — Choose where to back up

1. Under "Where do we back up?", pick the cloud from Step 2.
2. Set the backup folder, for example `media-backup`, and check the path preview.

You should now see the selected cloud highlighted and the full destination path under it.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile Media Backup: Where do we back up? with Home NAS WebDAV selected, SFTP Server, S3 Archive and Encrypted NAS listed, and media-backup as the backup folder with a path preview" class="img-phone img-center" />

One phone backs up to one destination. If you want a second copy, back up to one cloud here and copy onward from there, for example with a cloud-to-cloud Sync job (PLUS) on the app's **Sync** tab.

### Step 5 — Pick a folder layout

1. Under "Folder layout", choose **Year / Month folders** (the default), **Year / Month / Day folders**, or **Flat folder**.

You should now see the layout you picked in the summary. Year / Month keeps a NAS or B2 bucket easy to browse years later.

### Step 6 — Set the backup rules

1. Under "Backup rules", leave **Only on Wi-Fi** on (the default) unless you have unlimited mobile data.
2. Keep **Minimum battery** at 30% or raise it.
3. Choose what to include: **Photos** and **Videos** are on; screenshots are off by default.

You should now see the rules summarized before the final step.

### Step 7 — Start the backup

1. Tap **Start backup**.
2. Wait while "Looking through your media" scans the library, then the upload begins.

You should now see a progress count that ends with done items, zero pending and zero errors.

<img src="/support/images/en/captures/ios/media-backup-done-ios-dark-01.png" alt="RcloneView Mobile Media Backup finished: DONE 48/48 items, with Done 48, Pending 0 and Errors 0, the backup rules and the Check backup integrity card" class="img-phone img-center" />

Files go up in their original format. HEIC stays HEIC, and RAW+JPG pairs are both kept. The app never deletes cloud files.

## Keep it running on Android

Android runs Media Backup as a foreground service, so it keeps working when the app is closed. Phone makers' battery savers can still stop it. Open the app's battery settings and set battery usage to **Unrestricted**, the setting the app itself suggests. If uploads stall for a day, the app reminds you with "Backup hasn't progressed for a day".

## Check that it worked

1. On the **Media Backup** tab, find "Check backup integrity" (PLUS), which compares the phone's media with the cloud copy, and tap **Run check now**.
2. Wait for the result.

You should now see "All items verified" with a count. If the result is "Missing files detected", the check re-uploads the missing items for you. Turn on **Monthly auto check** so this runs on its own.

<img src="/support/images/en/captures/ios/backup-integrity-check-ios-dark-01.png" alt="RcloneView Mobile after Check backup integrity: a snackbar at the bottom reads All items verified (48)" class="img-phone img-center" />

You can also open the cloud from the **Home** tab and browse the `Year/Month` folders to see the files.

**Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone and Android

| | Android | iPhone |
|---|---|---|
| Background backup | Foreground service; set battery usage to "Unrestricted" | iOS decides when the app may run, so most uploading happens while the app is open |
| Free up space | Android 11+ | Available |
| Getting PLUS | License key, or QR import from desktop | In-app purchase, license key, or QR import |

## Go further: free up phone space

Once the backup is verified, **Free up space** removes from the phone only the items that match their cloud copy ("Only items that match their cloud copy are removed"). Tap **Start check**, review the list, then tap `Remove {count} ({size})`. Each item is re-checked against the cloud first, and on Android removed photos sit in the system trash and the app's **Trash** for 30 days. The cloud copies are never touched. It is not available when Google Photos is the destination.

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| Backup stops when the screen is off | Battery saver is restricting the app | Set battery usage to **Unrestricted** |
| "Backup hasn't progressed for a day" | No Wi-Fi, or battery below the minimum | Connect to Wi-Fi and charge, or adjust **Backup rules** |
| An item shows a failure reason | Login expired or the destination is unreachable | Tap **Retry**; if the login expired, re-authenticate the cloud |
| "Media backup is a PLUS feature" | No PLUS license on this phone | **Register license**, or import the QR from RcloneView Desktop |
| "Missing files detected" | Some uploads never reached the cloud | Let the integrity check re-upload them, then run it again |

## FAQ

**Do I need a server?** No. Immich needs a server; RcloneView Mobile talks directly to your cloud or NAS — it works with 68 clouds — with no middleman server and no account.

**Will it move what is already in Google Photos?** No. It backs up the media on the phone, new and existing. For photos that exist only in Google Photos, use Google Takeout.

**Can I skip some photos?** Yes: mark items with **Exclude from backup** and they show under the "Excluded" filter.

## What's free and what needs PLUS

- Adding clouds, QR import from desktop, browsing and transfers: Free.
- Media Backup: PLUS.
- Check backup integrity: PLUS (part of Media Backup).
- Free up space: PLUS (Android 11+ on Android).

iPhone: buy PLUS as an in-app purchase. Android: activate with a license key, or QR import from RcloneView Desktop. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

Already use RcloneView on a computer? Import all your remotes from RcloneView Desktop with one QR (**Send to Mobile**) instead of typing keys on the phone, and one PLUS license covers both apps. For an overview of streaming and sync too, read [RcloneView Mobile: back up, stream and sync your phone](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

---

**Related Guides:**

- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [RcloneView Mobile: back up, stream and sync your phone with your own cloud](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [How to Back Up Google Photos to an External Drive or NAS — Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)
- [Synology → Cloud, Made Easy: Off-Site Backups & Sync with RcloneView](https://rcloneview.com/support/blog/synology-to-cloud-backup-with-rcloneview)

<CloudSupportGrid />
