---
slug: back-up-phone-videos-to-pcloud-or-dropbox-automatically-rcloneview
title: "Back Up Phone Videos Automatically to pCloud or Dropbox on Wi-Fi Only — with RcloneView Mobile"
authors:
  - alex
description: "Back up phone videos automatically to pCloud or Dropbox on Wi-Fi only. Set up RcloneView Mobile Media Backup in five steps and check every clip arrived."
keywords:
  - back up phone videos automatically to pCloud or Dropbox on Wi-Fi only
  - back up phone videos to pCloud
  - back up phone videos to Dropbox
  - automatic video backup Wi-Fi only
  - upload iPhone videos to Dropbox automatically
  - Android video backup to pCloud
  - phone video backup original quality
  - freelancer phone footage backup
  - RcloneView Mobile Media Backup
tags:
  - RcloneView
  - mobile
  - backup
  - pcloud
  - dropbox
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Back Up Phone Videos Automatically to pCloud or Dropbox on Wi-Fi Only — with RcloneView Mobile

:::tip[Quick answer]

- Turn on **Media Backup** (PLUS) in RcloneView Mobile, choose pCloud or Dropbox as the destination, and keep **Only on Wi-Fi** on. It is on by default.
- Five steps on the phone. Have your pCloud or Dropbox login and a PLUS license ready; no computer is needed.
- Adding the cloud, browsing it and uploading clips by hand are Free. On iPhone, iOS decides when background uploads run, so most of them happen while the app is open.
- Get the app: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

You film on your phone for work: behind-the-scenes clips, product shots, a quick interview for a client's channel. The files are large, a mobile plan is not the place to upload them, and they stay on the phone until you remember to move them. You want each clip in the pCloud or Dropbox account you already use, in its original quality, without thinking about it.

<!-- truncate -->

## Before you start

- **A phone** with iOS 15 or later, or Android 7.0 or later.
- **A pCloud or Dropbox account** with room for your videos. The first run includes the videos already on the phone, not only new ones, so compare the size of your library with the free space in the cloud.
- **A PLUS license.** Media Backup (PLUS) is the feature that uploads by itself.
- **One decision: pCloud or Dropbox?** The app has one backup destination, so pick the account where you want the archive. A second copy in the other cloud is possible, and is covered below.

If you choose Dropbox and its desktop app syncs your whole account, new videos can also land on your computer's drive. Dropbox's [selective sync](https://help.dropbox.com/sync/selective-sync-overview) lets you leave the backup folder out (as of January 2027).

## Set it up

### Step 1 — Install the app and activate PLUS

1. Install **RcloneView: Photo Backup** from Google Play or the App Store.
2. iPhone: buy PLUS in the app. Android: in **Settings** › License Management, use **Register license** with your email and license key, or **Import QR from desktop**.

You should now see your license status in **Settings**.

### Step 2 — Add pCloud or Dropbox

1. Tap **Add manually** on the first screen to open the **Add a cloud** picker.
2. Type `pCloud` or `Dropbox` in the search box and tap it.
3. Give it a name you will recognise, for example `Client Dropbox`.
4. Sign in on the page that opens inside the app and allow access.

You should now see the cloud under "My clouds" on the **Home** tab. Tap it once to make sure your folders load and that it is the right account.

### Step 3 — Choose where the videos go

1. Open the **Media Backup** tab. Go through the intro and allow access to your photos and videos.
2. Under "Where do we back up?", tap your pCloud or Dropbox entry.
3. In **Backup folder path**, enter a folder such as `phone-videos`, or tap **Browse folders** and pick one.
4. Read the preview line under the field, then tap **Continue**.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile Where do we back up? screen with four demo clouds listed and one selected, the Backup folder path field, the Browse folders button, a path preview and the Continue button" class="img-phone img-center" />

The screenshot lists demo clouds; yours shows the name from Step 2. You should now see "Folder layout".

### Step 4 — Choose the folder layout

1. Keep **Year / Month folders**, the recommended setting, or choose **Year / Month / Day folders** if you film for a different client each day.
2. Tap **Continue**.

You should now see "Backup rules".

### Step 5 — Set Wi-Fi only and videos, then start

1. Leave **Only on Wi-Fi** on. Uploads then wait whenever the phone is on mobile data.
2. Check **Minimum battery**. The default is 30%, and the backup pauses below the level you set. Raise it if you film all day without a charger.
3. Under "Media types", keep **Videos** on. Turn **Photos** off if this cloud should hold video only.
4. Leave **Screenshots** off, which is the default.
5. Tap **Start backup**.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="RcloneView Mobile Backup rules screen with Only on Wi-Fi switched on, Minimum battery at 30%, Photos and Videos on, Screenshots off and the Start backup button" class="img-phone img-center" />

You should now see "Looking through your media" while the app reads your library, and then the upload itself.

<img src="/support/images/en/captures/ios/media-backup-running-ios-dark-01.png" alt="RcloneView Mobile Media backup screen during a backup, with a progress bar, Pause and Open destination buttons, the destination folder, Done, Pending and Errors counters, and the Only on Wi-Fi rule marked with a check" class="img-phone img-center" />

**Pending** counts what is still waiting. **Pause** stops the upload until you resume it, which is useful when a video call needs the bandwidth. The first run is the long one: start it in the evening, on your own Wi-Fi, with the phone charging and the app open.

## Check that it worked

1. When **Pending** and **Errors** both show 0, tap **Open destination**, or open the cloud from the **Home** tab.
2. Go to the folder for the current year and month. Your latest clip should be there.
3. Back on the **Media Backup** tab, run **Check backup integrity** (PLUS). It compares the media on the phone with the cloud.

You should now see "All items verified" with a count. If you see "Missing files detected" instead, the app uploads the missing items again.

**Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Keep a second copy in the other cloud

Client work is safer in two accounts. Media Backup has one destination, but a Sync job (PLUS) can copy the backup folder on to the other cloud:

1. Add the second cloud as in Step 2.
2. On the **Sync** tab, start a **New Sync job**. Choose the `phone-videos` folder as the source and a folder in the other cloud as the destination.
3. Under "Choose the operation", pick **Backup**, which never deletes anything at the destination. **Sync** would.
4. Set when to run it, turn on **Wi-Fi only**, and name the job.
5. Use **Preview changes** to see what will be copied, then confirm.

You should now see the job in the **Sync** tab, with each run listed under "Run history". The app has no server in the middle, so the videos pass through your phone's connection on the way. That is why **Wi-Fi only** matters here too. On an iPhone, keep the app open during the run: on iOS 26 or later, a run you start in the app can continue after you leave it, but on earlier versions it stops after about 30 seconds.

## iPhone and Android

| | iPhone | Android |
|---|---|---|
| Uploading in the background | iOS decides when; most uploading happens with the app open | Keeps running, unless the phone's battery manager stops it |
| What to set | Open the app regularly on Wi-Fi, ideally while charging | Set the app's battery usage to **Unrestricted** |
| Limited photo access | Only the videos you selected are backed up; use **Change selection** to add more | — |
| Getting PLUS | In-app purchase | License key, or QR import from RcloneView Desktop |

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| Nothing uploads away from home | **Only on Wi-Fi** is on and the phone is using mobile data | Expected. It continues when the phone is on Wi-Fi and the other rules are met |
| Nothing uploads on Wi-Fi either | The battery is below **Minimum battery** | Charge the phone, or lower the value |
| "Backup hasn't progressed for a day" | On iPhone, the app wasn't opened; on Android, the battery manager stopped it | Open the app on Wi-Fi; on Android, also set **Unrestricted** |
| Clips listed under **Errors** | The connection dropped, or the cloud refused the file, for example because it is full | Read the reason shown, fix it and tap **Retry** |
| Uploads stop and the cloud asks for a login | The pCloud or Dropbox sign-in expired | Tap **Re-authenticate** and sign in again |

## FAQ

**Are the videos compressed or converted?** No. Files are uploaded in their original format.

**If I delete a clip from the phone, does it disappear from pCloud or Dropbox?** No. The backup only copies, and the app states "We never delete cloud files".

**Can I back up only the clips from one album?** There is no album selection. Use **Exclude from backup** for clips you don't want uploaded. On iPhone you can also give the app access to selected items only.

**Can I do this for free?** By hand, yes. Open the cloud on the **Home** tab, tap the upload button and choose **Photos & videos**. You pick the clips each time.

## What's free and what needs PLUS

- Adding pCloud or Dropbox, browsing and manual uploads: Free
- Media Backup, including the Wi-Fi and battery rules: PLUS
- Check backup integrity: PLUS
- Sync jobs between two clouds: PLUS
- Free up space: PLUS

iPhone: PLUS is an in-app purchase. Android: a license key, or QR import from RcloneView Desktop. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

When the phone fills up, **Free up space** (PLUS; Android 11+ on Android) removes only the items that match their cloud copy. [See how it works on iPhone](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview). If you use RcloneView Desktop, one QR imports all its remotes to the phone, and one PLUS license covers both apps. The app works with 68 clouds, so you can add a client's storage the same way.

**Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sources:** [Dropbox Help: selective sync](https://help.dropbox.com/sync/selective-sync-overview)

---

**Related Guides:**

- [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [Free Up iPhone Storage Without Losing Photos: Delete Only What's Verified in Your Cloud](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview)
- [Upload Photos and Files from Your Phone to a NAS or S3 Bucket (Free)](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [RcloneView Mobile: back up, stream and sync your phone with your own cloud](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)

<CloudSupportGrid />
