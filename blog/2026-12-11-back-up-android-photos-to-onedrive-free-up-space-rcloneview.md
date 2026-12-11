---
slug: back-up-android-photos-to-onedrive-free-up-space-rcloneview
title: "Back Up Android Photos to OneDrive, Then Free Up Phone Space Safely — Only Verified Copies Are Removed"
authors:
  - casey
description: "Back up Android photos to OneDrive with RcloneView Mobile, check every item, then free up phone space safely: only photos that match their OneDrive copy are removed."
keywords:
  - Back up Android photos to OneDrive, then free up phone space safely
  - back up Android photos to OneDrive
  - free up phone space after backup Android
  - delete backed-up photos from phone safely
  - Android photo backup OneDrive app
  - RcloneView Mobile Free up space
  - RcloneView Mobile Media Backup OneDrive
  - Android 11 free up space photos
  - phone storage full photos OneDrive
tags:
  - RcloneView
  - mobile
  - android
  - onedrive
  - backup
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Back Up Android Photos to OneDrive, Then Free Up Phone Space Safely — Only Verified Copies Are Removed

:::tip[Quick answer]

- RcloneView Mobile's **Media Backup** (PLUS) copies your Android photos and videos to a OneDrive folder. **Free up space** (PLUS) then removes from the phone only the items that match their OneDrive copy, and puts them in the trash for 30 days.
- Seven steps, all on the phone: activate PLUS, add OneDrive, run the backup, run the integrity check, then the space check and remove. Free up space needs Android 11 or later.
- Adding OneDrive and browsing it are Free. Media Backup and Free up space are PLUS; on Android you activate with a license key, or QR import from RcloneView Desktop.

:::

Your phone says storage is almost full, most of it is camera roll, and you already pay for OneDrive through Microsoft 365. You want the photos in OneDrive first and off the phone second, without a server to run and without the risk of deleting a picture that never made it to the cloud.

<!-- truncate -->

## Before you start

- An Android phone. Media Backup (PLUS) runs on Android 7.0 or later; Free up space (PLUS) needs Android 11 or later.
- A OneDrive account (personal or work) with room for the camera roll, and its sign-in.
- A PLUS license for both features. The app has no in-app trial.
- Time and power for the first run: it uploads the whole library, so start it on Wi-Fi with the charger plugged in.

RcloneView Mobile talks to OneDrive directly, one of the 68 clouds it supports. Nothing runs between the phone and Microsoft, and there is no RcloneView account to create.

## Set it up

### Step 1 — Install the app and activate PLUS

1. Install **RcloneView: Photo Backup** from Google Play.
2. Open **Settings**, then License Management, and tap **Register license**. Enter your email and the 16-character key.

You should now see "Lifetime License" or "Subscription · until \{date\}" in **Settings**, not "Using RcloneView for free". If RcloneView Desktop already has PLUS, Step 2's QR import brings the license with it, and you can skip this.

### Step 2 — Add OneDrive

Pick one of two ways:

1. **From the phone:** tap **Add manually**, search for `OneDrive` in "Add a cloud", and sign in to Microsoft on the page that opens in the app.
2. **From RcloneView Desktop:** if OneDrive is already a remote there ([how to add it](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)), click **Send to Mobile** on the desktop's **Remote** tab. On the phone, tap **Import from Desktop** → **Start QR Scan**, enter the 6-digit PIN, then **Import**. The QR expires after 60 seconds.

You should now see OneDrive under "My clouds" on the **Home** tab. Open it once to confirm the sign-in works.

### Step 3 — Choose the OneDrive folder

1. Open the **Media Backup** tab, go through the intro and allow access to photos and videos.
2. Under "Where do we back up?", select your OneDrive remote.
3. Set a backup folder such as `Pictures/phone-backup`, so the backup stays apart from what other devices put in OneDrive.

You should now see OneDrive selected and the full path in the preview.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile Where do we back up? screen with a demo remote Home NAS WebDAV selected, other demo remotes listed, media-backup as the backup folder and the destination path preview" class="img-phone img-center" />

The screenshot was taken on iPhone with demo remotes; your list shows OneDrive. One phone backs up to one destination.

### Step 4 — Pick the layout and rules, then start

1. Under "Folder layout", keep **Year / Month folders** (recommended).
2. Under "Backup rules", leave **Only on Wi-Fi** on and **Minimum battery** at 30%. Keep **Photos** and **Videos** on.
3. Tap **Start backup**.

You should now see "Looking through your media", then the upload counter. Files arrive in their original format: HEIC stays HEIC, and RAW+JPG pairs both go up.

Leave the app running in the background. Android keeps it going as a foreground service, but some phone makers' battery savers stop it: set the app's battery usage to **Unrestricted** when the app suggests it.

## Check that it worked

Don't free any space until this check passes.

1. On the **Media Backup** tab, wait until the counter shows everything done with 0 errors.
2. Under "Check backup integrity", tap **Run check now**. The app compares the media on the phone with the OneDrive copy and re-uploads anything missing.
3. Open OneDrive on the **Home** tab and browse into this month's folder.

You should now see "All items verified (\{count\})". "Missing files detected" means the check found gaps and is uploading them; run it again once it finishes.

<img src="/support/images/en/captures/ios/media-backup-done-ios-dark-01.png" alt="RcloneView Mobile Media Backup finished: DONE 48/48 items with Done 48, Pending 0 and Errors 0, the backup rules and the Check backup integrity card" class="img-phone img-center" />

Turn on **Monthly auto check** as well, so the comparison repeats on its own.

**Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Free up phone space

### Step 5 — Run the space check

1. On the **Media Backup** tab, open **Delete backed-up photos from phone**.
2. Tap **Start check**.

The app checks each photo and video against its OneDrive copy again, by the cloud's hash, the size and the checksum recorded at upload. Only items that pass are offered for removal.

### Step 6 — Review what will be removed

1. Read the summary: how many items can be removed and how much space they hold.
2. Look at the excluded items and their reasons, for example "Edited — the original wasn't backed up" or "Saved with another original (such as RAW) that wasn't backed up". Those stay on the phone.

<img src="/support/images/en/captures/ios/free-up-space-review-ios-dark-01.png" alt="RcloneView Mobile free up space review: 48 items can be removed, about 136 MB, a verification line Verified by cloud hash 0 · by size 48, a monthly grid of selected photos and the Remove 48 (136 MB) button" class="img-phone img-center" />

The line "Verified by cloud hash … · by size …" says how each item was matched. The screenshot (taken on iPhone) comes from a demo server that reports no hash, so all 48 items were matched by size there.

### Step 7 — Remove and keep the safety net

1. Tap `Remove {count} ({size})`.

You should now see the phone's free space go up. Removed items go to the Android system trash and to the app's own **Trash**, and stay recoverable for 30 days. The OneDrive copies are never touched.

## iPhone and Android

| | Android | iPhone |
|---|---|---|
| Free up space | Android 11 or later | Available; with iCloud Photos on, deletion reaches your other Apple devices too |
| Where removed items go | System trash and the in-app **Trash**, 30 days | "Recently Deleted", 30 days |
| Background backup | Foreground service; battery usage **Unrestricted** | iOS decides when the app runs; most uploading happens with the app open |
| Getting PLUS | License key, or QR import from RcloneView Desktop | In-app purchase, license key or QR import |

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| "Media backup is a PLUS feature" | No PLUS license on the phone | **Register license**, or import the QR from RcloneView Desktop |
| Work OneDrive sign-in asks for admin approval | Your organization blocks unapproved apps; the app signs in with rclone's shared client ID | Ask your admin to approve it (Path A in ["Need admin approval" when connecting OneDrive for Business](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)) |
| Items fail after weeks of working | The OneDrive sign-in expired | Use "Re-authenticate" on the cloud, then **Retry** |
| Uploads stop with the screen off | Battery management paused the app | Set battery usage to **Unrestricted** |
| Fewer items offered for removal than you expected | They didn't match their cloud copy, or were edited | Read the exclusion reasons; run **Run check now** and check again |

## FAQ

**Does removing photos from the phone delete them from OneDrive?** No. Free up space only touches the phone, and Media Backup never deletes cloud files.

**I removed a photo I wanted on the phone. Can I get it back?** Yes, for 30 days from the system trash or the in-app **Trash**. After that, download it from OneDrive in the app's file browser.

**Do I need to set up a server, like with a self-hosted photo app?** No. The app connects straight to OneDrive; a home server is optional, not required.

## What's free and what needs PLUS

- Adding OneDrive, QR import from desktop, browsing and downloading: Free.
- Media Backup and Check backup integrity: PLUS.
- Free up space: PLUS (Android 11+).

iPhone: buy PLUS as an in-app purchase. Android: activate with a license key, or QR import from RcloneView Desktop. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

With the camera roll safe in OneDrive, see what else the app does with that cloud in [RcloneView Mobile: back up, stream and sync your phone with your own cloud](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud). Already use RcloneView Desktop? Import all its remotes with one QR, and one PLUS license covers both apps.

**Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

---

**Related Guides:**

- [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [RcloneView Mobile: back up, stream and sync your phone with your own cloud](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Google Storage Full? Keep New Phone Photos Backed Up in Another Cloud — OneDrive, Dropbox or pCloud](https://rcloneview.com/support/blog/stop-paying-for-google-one-back-up-phone-photos-elsewhere-rcloneview)
- [3-2-1 Backup at Home: A NAS Plus One Cloud, Set Up from Your Desktop](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
