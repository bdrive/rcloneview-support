---
slug: stop-paying-for-google-one-back-up-phone-photos-elsewhere-rcloneview
title: "Google Storage Full? Keep New Phone Photos Backed Up in Another Cloud — OneDrive, Dropbox or pCloud"
authors:
  - steve
description: "Google storage full? Keep new phone photos backed up in OneDrive, Dropbox or pCloud with RcloneView Mobile Media Backup, on iPhone and Android, step by step."
keywords:
  - 'Google storage full? Keep new phone photos backed up in another cloud'
  - Google storage full phone photos
  - back up phone photos to OneDrive instead of Google Photos
  - back up iPhone photos to Dropbox automatically
  - back up Android photos to pCloud
  - family photo backup without Google One
  - automatic photo backup to another cloud
  - RcloneView Mobile Media Backup
  - RcloneView Photo Backup app
tags:
  - RcloneView
  - mobile
  - backup
  - onedrive
  - dropbox
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Google Storage Full? Keep New Phone Photos Backed Up in Another Cloud — OneDrive, Dropbox or pCloud

:::tip[Quick answer]

- Point the phone's photo backup at a cloud you already have room in: RcloneView Mobile's **Media Backup** (PLUS) uploads the photos and videos on your phone to a OneDrive, Dropbox or pCloud folder, and keeps adding new ones.
- Six steps in the app on iPhone or Android, then turn off backup in Google Photos so new pictures stop counting against Google's quota. Have your OneDrive, Dropbox or pCloud login ready.
- Adding the cloud and browsing files are Free. Media Backup is PLUS: iPhone by in-app purchase; Android with a license key, or QR import from RcloneView Desktop.
- **Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

The "storage full" banner keeps showing up, and the photos of your kids are the reason. Every Google Account's free storage is shared between Gmail, Google Drive and Google Photos ([Google One Help](https://support.google.com/googleone/answer/9312312), as of December 2026), so each new video of the school play eats into your email too. You already pay for a Microsoft 365 family plan, a Dropbox or a pCloud account, and you'd rather the new photos went there.

<!-- truncate -->

## What this changes, and what it doesn't

- **It covers the photos and videos on your phone**: the ones already there and every new one you take.
- **It does not move your existing Google Photos library.** Third-party apps can't read it through Google's API: since March 31, 2025 the Google Photos Library API only manages media the app uploaded itself ([Google Photos APIs updates](https://developers.google.com/photos/support/updates), as of December 2026). To get a copy of everything already in Google Photos, use Google Takeout, as in [Back up Google Photos with Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview).

## Before you start

- A phone with iOS 15 or later, or Android 7.0 or later.
- A OneDrive, Dropbox or pCloud account with space for your photos, and its password.
- A PLUS license: Media Backup (PLUS) needs one, and the app has no in-app trial.
- Wi-Fi and a charger nearby for the first run: it uploads everything already on the phone.

## Set it up

### Step 1 — Install the app and get PLUS

1. Install **RcloneView: Photo Backup** from the App Store or Google Play.
2. Get PLUS:
   - **iPhone:** buy it in the app ("Plus Yearly" or "Plus Lifetime"). The purchase also sends a license key to your email, which RcloneView Desktop accepts too.
   - **Android:** use **Register license** with your email and 16-character key, or import the QR from RcloneView Desktop.

You should now see your license in **Settings**, for example "Lifetime License" or "Subscription · until {date}", instead of "Using RcloneView for free".

### Step 2 — Add OneDrive, Dropbox or pCloud

1. On the first screen, tap **Add manually** (or **Import** if the cloud is already in RcloneView Desktop).
2. In "Add a cloud", type `OneDrive`, `Dropbox` or `pCloud` in the search box and pick it.
3. Sign in on the page that opens inside the app and allow access.

You should now see the cloud under "My clouds" on the **Home** tab. Tap it and open a folder once, to be sure the login works.

### Step 3 — Open Media Backup and allow photo access

1. Tap the **Media Backup** tab and follow the intro.
2. Allow access to photos and videos when the phone asks.

<img src="/support/images/en/captures/ios/media-backup-intro-ios-dark-01.png" alt="RcloneView Mobile Media Backup first screen: Keep your photos and videos safe, with cards for any cloud, Wi-Fi only and never deleting cloud files, and a Start backup button" class="img-phone img-center" />

On iPhone, if you allow only some photos, the app says "Only the photos you selected will be backed up". For a family archive, allow full access, or tap "Change selection" later.

You should now see the next screen ask "Where do we back up?".

### Step 4 — Choose the cloud and a folder

1. Under "Where do we back up?", tap the cloud from Step 2.
2. Set the backup folder. If both parents back up to the same OneDrive or Dropbox, give each phone its own folder, for example `photos-mom` and `photos-dad`.
3. Check the full path in the preview line.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile Where do we back up? screen with Home NAS WebDAV selected among SFTP Server, S3 Archive and Encrypted NAS, media-backup entered as the backup folder, and a path preview" class="img-phone img-center" />

The screenshot shows demo servers; your cloud appears in the same list.

You should now see your cloud selected and its path under it. Each phone has one backup destination.

### Step 5 — Pick a folder layout

1. Under "Folder layout", keep **Year / Month folders**, the default.

You should now see the layout in the setup summary. Year and month folders keep "Christmas 2026" easy to find years from now.

### Step 6 — Set the rules and start

1. Under "Backup rules", keep **Only on Wi-Fi** on, so a holiday abroad doesn't burn your data plan.
2. Leave **Minimum battery** at 30%.
3. Keep **Photos** and **Videos** on. Screenshots are off by default; switch them on only if you want them.
4. Tap **Start backup**.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="RcloneView Mobile Backup rules screen with Only on Wi-Fi on, Minimum battery 30 percent, Photos and Videos on, Screenshots off, and the Start backup button" class="img-phone img-center" />

You should now see "Looking through your media" while the app scans, then an upload count. Photos go up in their original format: HEIC stays HEIC, and RAW+JPG pairs are both uploaded.

### Step 7 — Stop Google Photos from filling Google storage

Do this only after the integrity check under "Check that it worked" says every item is verified, so there is never a gap.

1. Open the Google Photos app and tap your profile picture.
2. Tap **Photos settings** › **Backup**, and turn **Backup** off ([Google Photos Help](https://support.google.com/photos/answer/6193313), steps for Android, as of December 2026).

You should now see "Backup is off" in Google Photos, and new pictures only go to your other cloud.

## Check that it worked

1. On the **Media Backup** tab, tap **Run check now** under "Check backup integrity". It compares the media on your phone with the copies in the cloud.
2. Wait for "All items verified ({count})". If it says "Missing files detected", the app re-uploads what's missing; run the check again afterwards.
3. Turn on **Monthly auto check**.
4. Open the cloud on the **Home** tab, or on your computer, and look inside a `Year/Month` folder.

**Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone and Android

| | iPhone | Android |
|---|---|---|
| Background uploads | iOS decides when the app may run in the background, so most uploading happens while the app is open. Open it on Wi-Fi now and then | Runs as a foreground service. Set the app's battery usage to "Unrestricted" so the phone maker's battery saver doesn't stop it |
| Live Photos | Only the still image is backed up | — |
| Getting PLUS | In-app purchase | License key, or QR import from RcloneView Desktop |
| Free up space (PLUS) | Available | Android 11 or later |

## Go further: clear the phone too

Once the check says everything is verified, **Free up space** (PLUS, inside Media Backup) removes from the phone only items that match their cloud copy. Tap **Start check**, then the `Remove {count} ({size})` button. Removed items go to "Recently Deleted" on iPhone, or the system trash and the app's **Trash** on Android, for 30 days. The copies in OneDrive, Dropbox or pCloud are never touched. On an iPhone with iCloud Photos on, removing a photo also removes it from iCloud and your other Apple devices.

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| "Media backup is a PLUS feature" | No PLUS license on this phone | Buy PLUS in the app (iPhone), or **Register license** / import the QR from desktop (Android) |
| "Backup hasn't progressed for a day" | No Wi-Fi, or battery below **Minimum battery** | Connect to Wi-Fi and charge, or adjust "Backup rules" |
| Uploads stop when the app is closed (Android) | Battery saver restricts the app | Set battery usage to "Unrestricted" |
| Uploads crawl on iPhone | iOS lets the app run in the background only now and then | Leave the app open on Wi-Fi and charging until the first run is done |
| An item fails with a sign-in message | The OneDrive, Dropbox or pCloud login expired | Use "Re-authenticate" on the cloud, then tap **Retry** |

## FAQ

**Will this free space in my Google account?** Not by itself. It stops new photos from adding to it once Google Photos backup is off. Space comes back only when you delete items from Google Photos, so take a Takeout copy first.

**Does it work with 68 clouds or only these three?** RcloneView Mobile works with 68 clouds. OneDrive, Dropbox and pCloud are simply common choices for families.

## What's free and what needs PLUS

- Adding OneDrive, Dropbox or pCloud, browsing, uploading and downloading files: Free.
- Media Backup (automatic photo and video backup): PLUS.
- Check backup integrity: PLUS, part of Media Backup.
- Free up space: PLUS (Android 11 or later on Android).

iPhone: buy PLUS in the app. Android: activate with a license key, or QR import from RcloneView Desktop. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

Got a few years of photos already in Google Photos? Export them once with Google Takeout and copy them into the same cloud, following [Back up Google Photos with Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview). If you use RcloneView on a computer, you can import all its remotes with one QR (**Send to Mobile**) instead of signing in again on each phone, and one PLUS license covers both apps.

**Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sources:** [Google One Help: How your Google storage works](https://support.google.com/googleone/answer/9312312) · [Google Photos Help: Back up photos & videos](https://support.google.com/photos/answer/6193313) · [Google Photos APIs: updates](https://developers.google.com/photos/support/updates)

---

**Related Guides:**

- [RcloneView License Types](https://rcloneview.com/support/howto/rcloneview-basic/free-license-vs-plus-license)
- [RcloneView Mobile: back up, stream and sync your phone with your own cloud](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [How to Back Up Google Photos to an External Drive or NAS — Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)
- [Cloud Storage Full? 5 Ways to Free Up Space Across Multiple Clouds](https://rcloneview.com/support/blog/cloud-storage-full-free-up-space-multiple-clouds-rcloneview)

<CloudSupportGrid />
