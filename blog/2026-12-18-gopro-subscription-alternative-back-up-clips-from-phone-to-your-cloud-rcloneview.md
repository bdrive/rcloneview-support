---
slug: gopro-subscription-alternative-back-up-clips-from-phone-to-your-cloud-rcloneview
title: "GoPro Subscription Alternative: Back Up the Clips on Your Phone to Your Own Cloud — Google Drive, OneDrive or Backblaze B2"
authors:
  - kai
description: "A GoPro subscription alternative: RcloneView Mobile backs up the action cam clips on your phone to Google Drive, OneDrive or Backblaze B2 and verifies them."
keywords:
  - GoPro subscription alternative back up the clips on your phone to your own cloud
  - GoPro subscription alternative
  - back up GoPro clips from phone to Google Drive
  - back up action cam videos to OneDrive
  - back up phone videos to Backblaze B2
  - action camera footage backup without subscription
  - automatic video backup Android iPhone own cloud
  - RcloneView Mobile Media Backup videos
  - verify phone video backup in cloud
tags:
  - RcloneView
  - mobile
  - backup
  - google-drive
  - backblaze-b2
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# GoPro Subscription Alternative: Back Up the Clips on Your Phone to Your Own Cloud — Google Drive, OneDrive or Backblaze B2

:::tip[Quick answer]

- Save the clips from the camera's app into your phone's photo library, then let **Media Backup** (PLUS) in RcloneView Mobile copy every new photo and video to a folder in Google Drive, OneDrive or Backblaze B2.
- Five steps on the phone: activate PLUS, add the cloud, pick the folder, the layout and the rules. **Check backup integrity** (PLUS) confirms every clip arrived.
- Adding clouds and browsing them is Free. iPhone: in-app purchase. Android: a license key, or QR import from RcloneView Desktop. [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

You shoot on an action cam, pull the keepers to your phone over the camera's app, and the only other copy lives in a subscription cloud you are thinking of dropping. You want those clips in storage you already pay for or control, uploaded from hotel and campsite Wi-Fi that drops out halfway through a 4K file.

<!-- truncate -->

## Before you start

- **The clips must be in the phone's photo library.** Media Backup (PLUS) reads Photos on iPhone and the gallery on Android. Save or export each clip there from the GoPro Quik app (or DJI's app). RcloneView does not connect to the camera or to GoPro's cloud and cannot import from them.
- **Leaving the subscription?** Check GoPro's terms before cancelling, so you know what happens to footage stored in their cloud.
- **A phone** with iOS 15 or later, or Android 7.0 or later.
- **A cloud account:** Google Drive, OneDrive or a Backblaze B2 bucket with an **Application Key ID** and **Application Key** ([Backblaze: create app keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)).
- **A PLUS license.** Media Backup needs it, and the app has no in-app trial.

## Set it up

### Step 1 — Install the app and activate PLUS

1. Install **RcloneView: Photo Backup** from Google Play or the App Store.
2. iPhone: buy PLUS in the app ("Plus Yearly" or "Plus Lifetime"). Android: open **Settings** › License Management and use **Register license** (email and 16-character key), or **Import QR from desktop**.

You should now see your license instead of "Using RcloneView for free" in **Settings**.

### Step 2 — Add your cloud

1. On the onboarding screen tap **Add manually**, or open the **Add a cloud** picker from **Home**.
2. **Google Drive or OneDrive:** type its name in the search box, pick it and sign in in the in-app browser.
3. **Backblaze B2:** search for `b2`, pick it and enter the Key ID in `account` and the Application Key in `key` ([rclone B2](https://rclone.org/b2/)).
4. Name the remote, for example `ClipsB2`, and save.

You should now see the cloud under "My clouds" on the **Home** tab. The app talks directly to 68 clouds, with no middleman server. Already set up in RcloneView Desktop? Tap **Import** instead, scan the **Send to Mobile** QR and enter the 6-digit PIN; no sign-in again.

Google Drive on the phone signs in through rclone's shared OAuth client, so we can't promise how long that sign-in stays stable. For an archive you want to forget about, B2 uses keys instead.

### Step 3 — Pick the destination folder

1. Open the **Media Backup** tab, go through the intro and allow access to photos and videos.
2. Under "Where do we back up?", choose your cloud and type a folder, for example `action-cam`.

You should now see the cloud and folder selected. There is one backup destination per phone, so choose the cloud you want to keep.

### Step 4 — Choose the folder layout

1. Under "Folder layout", keep **Year / Month folders**.

You should now see the layout in the summary. A July trip lands in `2026/07`.

### Step 5 — Set the rules and start

1. Under "Backup rules", keep **Only on Wi-Fi** on (the default), so 4K clips never touch your mobile data.
2. Leave **Minimum battery** at 30%.
3. Keep **Videos** on. Turn **Photos** off if you only want clips; screenshots are off by default.
4. Tap **Start backup**.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="RcloneView Mobile Backup rules screen with Only on Wi-Fi on, Minimum battery 30%, Photos and Videos on, Screenshots off, and the Start backup button" class="img-phone img-center" />

You should now see "Looking through your media" while the app scans the library, and then the upload count. New and existing clips are uploaded in their original format.

## Uploading big clips on travel Wi-Fi

- **Failed uploads:** Media Backup shows the reason for each failure in plain words, with **Retry**. Tap it once you are on better Wi-Fi.
- **Pause:** you can pause the backup at any time, even while it waits for Wi-Fi or charging.
- **Stalled:** if nothing moves for a day, you get "Backup hasn't progressed for a day".
- **Android:** the backup keeps running in the background. If the phone maker's battery manager stops it, set the app's battery usage to **Unrestricted**.
- **iPhone:** iOS decides when the app may work in the background, so most uploading happens with the app open. On a trip, open the app on Wi-Fi while the phone charges overnight.

<img src="/support/images/en/captures/ios/media-backup-done-ios-dark-01.png" alt="RcloneView Mobile Media backup screen showing DONE 48 of 48 items, a destination folder with Year / Month folders and Photos + Videos, Done 48, Pending 0, Errors 0, the backup rules and the Check backup integrity card" class="img-phone img-center" />

The screenshot uses a demo WebDAV destination; yours shows your cloud and folder. **Done**, **Pending** and **Errors** tell you at a glance whether clips are still queued.

**Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Check that it worked

1. On the **Home** tab, open your cloud and browse into `action-cam/2026/…`. Your clips should be there.
2. On the **Media Backup** tab, tap **Check backup integrity** (PLUS), then **Run check now**. The app compares the phone's media with the cloud.
3. Turn on **Monthly auto check**.

<img src="/support/images/en/captures/ios/backup-integrity-check-ios-dark-01.png" alt="RcloneView Mobile Media backup screen with the message All items verified (48) after an integrity check" class="img-phone img-center" />

You should now see "All items verified (N)". "Missing files detected" means some clips never arrived; the check uploads them again.

## iPhone and Android

| | Android | iPhone |
|---|---|---|
| Background backup | Keeps running; set battery usage to **Unrestricted** | Opportunistic; most uploading happens with the app open |
| Photo access | Reads originals with location data | "Only the photos you selected will be backed up" if you granted limited access |
| Getting PLUS | License key, or QR import from RcloneView Desktop | In-app purchase, license key, or QR import |

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| A clip never shows up in the backup | It is still only in the camera's app, not the photo library | Save it to the phone's Photos or gallery, then wait for the next scan |
| "Media backup is a PLUS feature" | No PLUS license on the phone | Activate PLUS (Step 1) |
| Uploads sit waiting for hours | **Only on Wi-Fi** is on and the phone is on mobile data, or battery is under 30% | Join Wi-Fi and charge; on iPhone, keep the app open |
| Failed items in Media Backup | The Wi-Fi dropped mid-upload | Tap **Retry** on a stable connection |
| Google Drive uploads stop with a sign-in message | The login expired | Tap **Re-authenticate** on the remote |

## FAQ

**If I delete a clip on the phone, is it removed from the cloud?** No. Media Backup only copies: "We never delete cloud files".

**Can I clear the clips off my phone afterwards?** Yes, with **Free up space** (PLUS) inside Media Backup. It removes only items that match their cloud copy, and they stay in the phone's trash for 30 days. With iCloud Photos on, the deletion also reaches iCloud. On Android it needs Android 11+.

## What's free and what needs PLUS

- Adding Google Drive, OneDrive or B2, QR import from desktop, browsing and transfers: Free
- Media Backup: PLUS
- Check backup integrity: PLUS
- Free up space: PLUS (Android 11+ on Android)

iPhone: buy PLUS as an in-app purchase. Android: a license key, or QR import from RcloneView Desktop. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

Edit on a computer too? RcloneView Desktop sends all its remotes to the phone with one QR, and one PLUS license covers both apps. See [RcloneView Mobile: back up, stream and sync your phone](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sources:** [rclone B2](https://rclone.org/b2/) · [Backblaze: create app keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)

---

**Related Guides:**

- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [Free Up iPhone Storage Without Losing Photos: Delete Only What's Verified in Your Cloud](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview)
- [Back Up Android Photos to OneDrive, Then Free Up Phone Space Safely](https://rcloneview.com/support/blog/back-up-android-photos-to-onedrive-free-up-space-rcloneview)
- [Send Raw Footage to Your Video Editor's Google Drive Without Downloading It First](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)

<CloudSupportGrid />
