---
slug: icloud-storage-full-back-up-new-iphone-photos-own-cloud-rcloneview
title: "iCloud Storage Full? Back Up New iPhone Photos to Your Own Cloud Instead — Google Drive, OneDrive or Backblaze B2"
authors:
  - kai
description: "iCloud storage full? Keep new iPhone photos backed up to Google Drive, OneDrive or Backblaze B2 with RcloneView Mobile instead of buying more iCloud space."
keywords:
  - iCloud storage full? Back up new iPhone photos to your own cloud instead
  - iCloud storage full photos not uploading
  - back up iPhone photos to Google Drive instead of iCloud
  - back up iPhone photos to OneDrive automatically
  - iPhone photo backup to Backblaze B2
  - alternative to buying more iCloud storage
  - RcloneView Mobile Media Backup iPhone
  - free up iCloud and iPhone space after backup
  - iPhone photos backup without iCloud+
tags:
  - RcloneView
  - mobile
  - ios
  - backup
  - google-drive
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# iCloud Storage Full? Back Up New iPhone Photos to Your Own Cloud Instead — Google Drive, OneDrive or Backblaze B2

:::tip[Quick answer]

- When iCloud is full, new photos stop uploading to iCloud Photos. Point **Media Backup** (PLUS) in RcloneView Mobile at a cloud you already have, such as Google Drive, OneDrive or a Backblaze B2 bucket, and every new photo and video goes there instead.
- Six steps on the iPhone, no computer and no terminal. Later, **Delete backed-up photos from phone** (PLUS) can remove only the photos that match their cloud copy.
- Both features need PLUS (no in-app trial). Get the app: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

Your iPhone keeps nagging that iCloud storage is full, and you don't want another monthly upgrade just for photos. Meanwhile you already pay for space elsewhere: OneDrive from a Microsoft 365 plan, a Google Drive with room left, or a Backblaze B2 bucket. The goal is simple: new photos should land in that cloud from now on, safely, without a computer in the middle.

<!-- truncate -->

## Why new photos are at risk right now

As of December 2026, Apple's page [Manage your iCloud storage](https://support.apple.com/en-us/108922) says that when you run out of iCloud storage, your device stops backing up to iCloud and new photos and videos no longer upload to iCloud Photos. Every picture you take today lives only on the phone until something else copies it.

RcloneView Mobile fills that gap. It is an rclone-based app that talks directly to 68 clouds, with no middleman server and no account to create. This post sets up backup of the photos and videos on your iPhone going forward. It does not export a library that already sits only in iCloud.

## Before you start

- An iPhone with iOS 15.0 or later, Wi-Fi and a charger. The first run uploads everything on the phone, so it takes a while.
- One destination with free space:
  - **Google Drive** or **OneDrive**: you sign in on a page that opens inside the app.
  - **Backblaze B2**: you need an Application Key ID and an Application Key from your Backblaze account; our [Backblaze B2 guide](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) shows where to create them.
- A PLUS license: an in-app purchase on the iPhone, a license key you already own, or the license that comes along when you import from RcloneView Desktop.

## Set it up

### Step 1 — Install the app and activate PLUS

1. Install **RcloneView: Photo Backup** from the App Store.
2. Buy **Plus Yearly** or **Plus Lifetime** in the app, or register a license key you already have.

You should now see your license type in the account area of **Settings** instead of "Using RcloneView for free".

### Step 2 — Connect the cloud that will hold the photos

1. On the **Home** tab, choose **Add manually** and search for your cloud ("Search — S3, SFTP, Drive…").
2. For Google Drive or OneDrive, sign in and allow access. For Backblaze B2, paste the key ID and the application key.
3. Already set up on a computer? In RcloneView Desktop click **Send to Mobile**, then on the iPhone tap **Import from Desktop** → **Start QR Scan** and type the 6-digit PIN. A desktop PLUS license comes along with the import.

You should now see the cloud under "My clouds". Open it once to be sure its folders load.

A note for Google Drive: the app signs in with rclone's shared Google client, and as of December 2026 [rclone's Google Drive documentation](https://rclone.org/drive/#making-your-own-client-id) says that shared client is being retired, so don't count on the Google sign-in staying valid long term. OneDrive or B2 avoids that question.

### Step 3 — Open Media Backup

1. Tap the **Media Backup** (PLUS) tab.
2. Read the first screen, then tap **Start backup** and allow photo access.

<img src="/support/images/en/captures/ios/media-backup-intro-ios-dark-01.png" alt="RcloneView Mobile Media Backup tab on iPhone: Keep your photos and videos safe, with cards for any cloud, Wi-Fi only uploads and never deleting cloud files, and a Start backup button" class="img-phone img-center" />

If you grant only limited access, the app says "Only the photos you selected will be backed up"; tap **Change selection** to include more.

### Step 4 — Choose where the photos go

1. Under "Where do we back up?", tap the cloud from Step 2.
2. Enter a backup folder, for example `media-backup` or `Photos/iPhone`.
3. Check the path preview at the bottom, then continue.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="Where do we back up? screen in RcloneView Mobile listing connected clouds with one selected, the backup folder set to media-backup and a preview of the destination path" class="img-phone img-center" />

You should now see your own clouds in this list; the screenshot shows demo servers. One backup job means one destination, so pick the cloud you trust most.

### Step 5 — Set the folder layout and rules

1. Under "Folder layout", keep **Year / Month folders** (the default) so each month gets its own folder.
2. Under "Backup rules", leave **Only on Wi-Fi** on and **Minimum battery** at 30% unless you have a reason to change them.
3. Photos and Videos are included. Turn on screenshots only if you want them too.
4. Tap **Start backup**.

You should now see "Looking through your media", then a count that climbs as files upload. HEIC files arrive as HEIC, unconverted. For a Live Photo, only the still image is uploaded.

### Step 6 — Let the first run finish

On iPhone, iOS decides when an app may work in the background, so background backup happens only now and then. Keep RcloneView Mobile open on the charger for the first upload; after that, new photos follow whenever the app gets time.

When the count stops climbing, scroll to the backup settings and tap **Run check now**. You should now see "All items verified (\{count\})". "Missing files detected" means the check found items that are not in the cloud yet and uploads them again: keep the app open on Wi-Fi and repeat the check later.

**Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Make room in iCloud and on the iPhone

The backup alone stops the risk; it doesn't give iCloud space back. If iCloud Photos is turned on, Apple's [storage page](https://support.apple.com/en-us/108922) says deleting a photo on one device deletes it on every device signed in with the same Apple Account, and items in Recently Deleted don't count toward iCloud storage. That makes the next step free space in iCloud and on the phone at the same time, so check with anyone who shares that Apple Account first.

1. In the backup settings, tap **Delete backed-up photos from phone** (PLUS).
2. Tap **Start check**. Each item is compared with its cloud copy, and only exact matches are offered.
3. Review the result and the reasons for anything left out, then tap `Remove {count} ({size})`.

<img src="/support/images/en/captures/ios/free-up-space-review-ios-dark-01.png" alt="RcloneView Mobile check result on iPhone: 48 items can be removed, about 136 MB, photos grouped by month and all selected, and a Remove 48 (136 MB) button" class="img-phone img-center" />

Watch for "Original is only in iCloud". The full original of those photos is not on the iPhone, so the app leaves them alone. Removed items normally wait in the Photos app's Recently Deleted album for 30 days, and the cloud copies are never touched. One exception from the same Apple page: while you are over your iCloud storage limit, photos and videos you delete are removed at once and do not go to Recently Deleted, so read the result screen carefully before you tap Remove.

## iPhone and Android

| | iPhone | Android |
|---|---|---|
| Background backup | Opportunistic: iOS picks the moments | Foreground service that keeps running |
| Delete backed-up photos from phone | Available | Android 11 or later |
| Activating PLUS | In-app purchase, license key, or QR import from Desktop | A license key, or QR import from RcloneView Desktop |

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| "Media backup is a PLUS feature" | PLUS is not active on this iPhone | Buy in the app, register your key, or import from Desktop |
| The count hardly moves overnight | The app was closed, so iOS ran it only briefly | Open the app on the charger and Wi-Fi |
| "Backup hasn't progressed for a day" | Waiting for Wi-Fi or battery, or items keep failing | Check the backup rules, read the reason shown, tap **Retry** |
| Google Drive asks you to sign in again | The Google sign-in expired | Tap **Re-authenticate** on the cloud |
| Most photos show "Original is only in iCloud" | The full originals are in iCloud, not on the iPhone | Expected: those stay on the phone and in iCloud |

## FAQ

**Will this copy my old iCloud library to Google Drive?** No. It backs up the photos and videos on the iPhone. Items whose original lives only in iCloud are not removed by the clean-up step.

**Can I back up to Google Drive and OneDrive at once?** No: one backup job means one destination. Pick one cloud for Media Backup.

## What's free and what needs PLUS

- Adding Google Drive, OneDrive or Backblaze B2, browsing, uploading and downloading files: Free
- Import from Desktop by QR: Free
- Media Backup with the integrity check: PLUS
- Delete backed-up photos from phone: PLUS

On iPhone you buy PLUS in the app; on Android you activate it with a license key, or QR import from RcloneView Desktop. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

Once the backup runs, read [Free Up iPhone Storage Without Losing Photos](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview) for a closer look at the clean-up step. If you also use RcloneView Desktop, you can import all its remotes with one QR, and one PLUS license covers both apps.

**Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sources:** [Apple Support — Manage your iCloud storage on your Apple device](https://support.apple.com/en-us/108922) · [rclone: Google Drive — Making your own client_id](https://rclone.org/drive/#making-your-own-client-id)

---

**Related Guides:**

- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [Free Up iPhone Storage Without Losing Photos: Delete Only What's Verified in Your Cloud](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview)
- [RcloneView Mobile: back up, stream and sync your phone with your own cloud](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [3-2-1 Backup at Home: A NAS Plus One Cloud, Set Up from Your Desktop](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
