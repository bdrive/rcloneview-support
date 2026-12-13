---
slug: free-up-iphone-storage-delete-only-verified-photos-rcloneview
title: "Free Up iPhone Storage Without Losing Photos: Delete Only What's Verified in Your Cloud — with RcloneView Mobile"
authors:
  - steve
description: "Free up iPhone storage without losing photos: RcloneView Mobile backs up to OneDrive, Dropbox or S3, then removes only photos verified against their cloud copy."
keywords:
  - free up iPhone storage without losing photos
  - delete photos from iPhone after backup safely
  - iPhone storage full photos backup OneDrive
  - back up iPhone photos to Dropbox and delete
  - verify photo backup before deleting iPhone
  - RcloneView Mobile Free up space iPhone
  - iPhone photo backup without iCloud subscription
  - family photo backup own cloud
  - Recently Deleted 30 days iPhone backup
tags:
  - RcloneView
  - mobile
  - ios
  - backup
  - onedrive
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Free Up iPhone Storage Without Losing Photos: Delete Only What's Verified in Your Cloud — with RcloneView Mobile

:::tip[Quick answer]

- Back up the camera roll with **Media Backup** (PLUS) to OneDrive, Dropbox or an S3 bucket, then run **Delete backed-up photos from phone** (PLUS): it removes only items that match their cloud copy and sends them to "Recently Deleted" for 30 days.
- Six steps on the iPhone, no computer needed. Check first whether iCloud Photos is on: if it is, deleting on the iPhone also deletes in iCloud.
- Both features need PLUS: buy it in the app, or bring it over from RcloneView Desktop. Get it: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

The iPhone says "Storage Almost Full", and nearly all of it is five years of the kids: birthdays, first steps, school plays in 4K. You'd like those pictures in a cloud you already pay for, such as OneDrive from a family Microsoft 365 plan or a Dropbox you use for work, and then off the phone, with no chance that a deleted photo turns out never to have been uploaded.

<!-- truncate -->

## Before you start

- An iPhone on iOS 15.0 or later, and a charger. The first backup uploads the whole library.
- A cloud with room for the photos. RcloneView Mobile connects directly to 68 clouds; this guide uses OneDrive, Dropbox or an Amazon S3 bucket as examples. Google Photos won't work as the destination for this task, because Free up space (PLUS) is not offered for Google Photos destinations.
- A PLUS license. There is no in-app trial.
- **Your iCloud Photos setting.** Apple notes that with iCloud Photos turned on, a photo deleted on one device is deleted on every device signed in to the same Apple Account, as of December 2026 ([Apple Support](https://support.apple.com/en-us/108922)). That is fine if your other cloud is now the home for these photos. If you want the iCloud copies to stay, don't remove anything until you have decided.

## Set it up

### Step 1 — Get PLUS on the iPhone

1. Install **RcloneView: Photo Backup** from the App Store.
2. Pick one way to activate PLUS: buy **Plus Yearly** or **Plus Lifetime** as an in-app purchase, or register an existing license key, or bring the license along with a QR import from RcloneView Desktop (Step 2).

You should now see your license, not "Using RcloneView for free", in the account area of **Settings**. Bought PLUS before on another iPhone? Use **Restore Purchases**.

### Step 2 — Connect the family cloud

1. On the **Home** tab, add a cloud with **Add manually**: search for OneDrive or Dropbox and sign in on the page that opens in the app. For an S3 bucket, fill in the access key, secret key and region.
2. Or, if the cloud is already set up on a computer in RcloneView Desktop, click **Send to Mobile** there, then tap **Import from Desktop** → **Start QR Scan** on the iPhone and enter the 6-digit PIN. The QR is valid for 60 seconds.

You should now see the cloud under "My clouds". Tap it once to make sure the folders open.

### Step 3 — Start Media Backup

1. Open the **Media Backup** (PLUS) tab and allow photo access. If you choose limited access, the app tells you "Only the photos you selected will be backed up"; tap **Change selection** to widen it.
2. Under "Where do we back up?", choose the cloud and a folder, e.g. `Family/iPhone-Mum`.
3. Keep the default folder layout, **Year / Month folders**.
4. In "Backup rules", **Only on Wi-Fi** is on and **Minimum battery** is 30% by default. Photos and Videos are included; screenshots are off unless you turn them on.
5. Tap **Start backup**.

You should now see "Looking through your media" and then the item count climbing. HEIC photos are uploaded as HEIC, unconverted. For a Live Photo, only the still image is backed up.

On iPhone, iOS decides when the app may work in the background, so most of the uploading happens while the app is open. For the first run, leave it open on the charger, on Wi-Fi, overnight.

### Step 4 — Confirm every item reached the cloud

1. On the **Media Backup** tab, scroll down to the backup settings.
2. Tap **Run check now** under the integrity check. It compares the photos on the iPhone with the copies in the cloud and uploads anything missing.
3. Turn on **Monthly auto check** so the comparison repeats by itself.

<img src="/support/images/en/captures/ios/backup-settings-ios-dark-02.png" alt="RcloneView Mobile backup settings on iPhone: Folder structure set to Year / Month, Monthly auto check switch, Run check now, Delete backed-up photos from phone and Disable backup" class="img-phone img-center" />

You should now see "All items verified (\{count\})". If it reads "Missing files detected", let it finish uploading and run the check again.

## Free up the space

### Step 5 — Run the check before deleting

1. In the same settings list, tap **Delete backed-up photos from phone**.
2. Read the start screen: it says how many backed-up items will be checked, that each is compared with its cloud copy, and that the cloud is not touched.
3. Tap **Start check**.

<img src="/support/images/en/captures/ios/free-up-space-intro-ios-dark-01.png" alt="Delete backed-up photos from phone start screen in RcloneView Mobile: 48 backed-up items will be checked against their cloud copies, the cloud is left untouched, removed items can be restored for 30 days, and a Start check button" class="img-phone img-center" />

Behind the scenes, each item is re-checked against the cloud by the cloud's hash, the size and the checksum recorded when it was uploaded. Only exact matches are offered.

### Step 6 — Review, then remove

1. Look at the summary: the number of items and the space they hold, grouped by month.
2. Check the items that were left out and why. "Original is only in iCloud" means the full original is not on the iPhone, so the app does not offer it for removal. "Edited — the original wasn't backed up" keeps your edited shots on the phone. Live Photos are left out by default; including them removes the motion part.
3. Tap `Remove {count} ({size})`.

<img src="/support/images/en/captures/ios/free-up-space-review-ios-dark-01.png" alt="Check result in RcloneView Mobile listing 48 items that can be removed, about 136 MB, photos grouped by month and all selected, with a Remove 48 (136 MB) button" class="img-phone img-center" />

## Check that it worked

1. Check the iPhone's free storage again in the iOS Settings app.
2. Open the Photos app's **Recently Deleted** album: the removed items wait there for 30 days.
3. In RcloneView Mobile, open the cloud on the **Home** tab and browse into this month's folder. The copies are all there; Free up space never deletes cloud files.

**Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone and Android

| | iPhone | Android |
|---|---|---|
| Free up space | Available | Android 11 or later |
| Where removed items go | Photos "Recently Deleted", 30 days | System trash plus the app's own **Trash**, 30 days |
| Background backup | When iOS allows; mostly with the app open | Keeps running as a foreground service |
| Getting PLUS | In-app purchase, a license key, or QR import from Desktop | A license key, or QR import from RcloneView Desktop |

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| "Media backup is a PLUS feature" | No PLUS on this iPhone | Buy in the app, use **Restore Purchases**, or import from Desktop |
| Backup barely moves overnight | The app was closed; iOS runs it only now and then in the background | Leave it open on the charger and Wi-Fi |
| "Backup hasn't progressed for a day" | The backup is waiting for Wi-Fi or battery, or items keep failing | Check the backup rules and read the failure reason, then tap **Retry** |
| Many photos listed as "Original is only in iCloud" | The originals live in iCloud, not on the iPhone | Nothing to fix: these are not removed, so nothing is lost |
| Fewer items offered than you expected | Some don't match their cloud copy yet | **Run check now**, then **Start check** again |

## FAQ

**Will this delete the photos from my cloud?** No. Backup only copies, and the cloud copies are never touched when you free space.

**My partner's iPhone shares the same iCloud account. What happens?** With iCloud Photos on, removed photos disappear from every device on that Apple Account, so agree first.

**Can I pick only certain albums?** No per-album selection. With limited photo access, only the photos you selected are backed up.

## What's free and what needs PLUS

- Adding OneDrive, Dropbox or S3, QR import from Desktop, browsing and downloading: Free
- Media Backup with the integrity check: PLUS
- Delete backed-up photos from phone (Free up space): PLUS

On iPhone, PLUS is an in-app purchase; on Android you activate with a license key, or QR import from RcloneView Desktop. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

Keep the cloud copy safe too: [3-2-1 Backup at Home](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview) shows how to put a second copy on a NAS from your computer. If you also use RcloneView Desktop, import all its remotes with one QR, and one PLUS license covers both apps.

**Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sources:** [Apple Support — deleting photos with iCloud Photos turned on](https://support.apple.com/en-us/108922)

---

**Related Guides:**

- [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [RcloneView Mobile: back up, stream and sync your phone with your own cloud](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Google Storage Full? Keep New Phone Photos Backed Up in Another Cloud](https://rcloneview.com/support/blog/stop-paying-for-google-one-back-up-phone-photos-elsewhere-rcloneview)
- [3-2-1 Backup at Home: A NAS Plus One Cloud, Set Up from Your Desktop](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
