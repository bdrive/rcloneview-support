---
slug: android-auto-sync-phone-folder-to-cloud-schedule-rcloneview
title: "Sync an Android Folder to the Cloud Automatically on a Schedule — OneDrive, Google Drive or Your NAS"
authors:
  - steve
description: "Sync an Android folder to the cloud automatically on a schedule: set up a daily or weekly RcloneView Mobile job to OneDrive, Google Drive or your NAS."
keywords:
  - Sync an Android folder to the cloud automatically on a schedule
  - Android folder sync to cloud
  - auto sync Android folder to OneDrive
  - auto sync Android folder to Google Drive
  - sync phone folder to Synology NAS
  - scheduled folder sync Android
  - Android auto backup folder daily
  - rclone sync on Android
  - Alarms and reminders permission Android
  - RcloneView Mobile sync job
tags:
  - RcloneView
  - android
  - mobile
  - cloud-sync
  - automation
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Sync an Android Folder to the Cloud Automatically on a Schedule — OneDrive, Google Drive or Your NAS

:::tip[Quick answer]

- In RcloneView Mobile, create a Sync job (PLUS) from a folder on **My device** to your cloud, and set **When to run?** to **Run automatically** (PLUS), daily or weekly at a time you choose.
- Six steps. Android must allow three things: "All files access", "Alarms & reminders", and battery usage that isn't "Restricted".
- Connecting the cloud and uploading files by hand are Free. Sync jobs and their schedule need PLUS.
- Get the app: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile)

:::

Your voice recordings, scanned receipts or app exports pile up in one folder on your Android phone. The gallery backup ignores them, because they aren't photos. You want that folder in your own cloud every night, without running a server and without remembering to do it.

<!-- truncate -->

## Before you start

- An Android phone with Android 7.0 or later, and RcloneView Mobile 1.2.0 or later.
- A OneDrive or Google Drive account, or a NAS that offers SMB, SFTP or WebDAV.
- A PLUS license. A license for RcloneView Desktop is the same license.
- The name of the folder, for example `Recordings` or `Documents/Receipts`.
- An hour when the phone is usually on, at home and on the charger. The examples here use 22:00.

For your camera roll, use Media Backup (PLUS) instead. It is made for photos and videos and doesn't need a folder job: [Back Up Android Photos to OneDrive](https://rcloneview.com/support/blog/back-up-android-photos-to-onedrive-free-up-space-rcloneview).

## Set it up

### Step 1 — Install the app and activate PLUS

1. Install **RcloneView: Photo Backup** from [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile). That is the store name of RcloneView Mobile.
2. Open **Settings**, then License Management, and tap **Register license**. Enter your email and the 16-character key.
3. If RcloneView Desktop already has PLUS, use **Import QR from desktop** instead. The license and your cloud connections arrive together, and you can skip Step 2.

You should now see your license status in **Settings**.

### Step 2 — Add the cloud

1. On the **Home** tab, tap **+** to open **Add a cloud**.
2. Choose where the folder should go:
   - **OneDrive or Google Drive:** tap the card, name it, and sign in on the page that opens inside the app.
   - **NAS:** under "File Servers", tap SMB, SFTP or WebDAV and enter the address, user and password. [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav) and [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp) explain what each field means.

You should now see the cloud under "My clouds". Tap it once to check that its folders load.

### Step 3 — Give the app access to your folder

1. On **Home**, tap **My device**.
2. When the app asks for "All files access", continue to the Android settings page and turn it on for RcloneView.
3. Go back and find your folder.

You should now see the phone's shared storage, including folders such as Documents and Download. Without this permission a job can't read a folder on the phone.

## Create the scheduled job

### Step 4 — Choose source, destination and operation

1. Open the **Sync** tab and tap **+**. The **New Sync job** (PLUS) screens open.
2. **Choose a source:** tap **My device** and open the folder, for example `Recordings`.
3. **Choose a destination:** tap your cloud and open a folder made for this job, for example `Phone/Recordings`.
4. **Choose the operation:** pick **Backup**.

The two operations treat deletions differently:

| | Backup | Sync |
|---|---|---|
| New and changed files on the phone | Copied to the cloud | Copied to the cloud |
| Files you delete on the phone | Stay in the cloud | **Deleted from the cloud** |
| Choose it when | You want to clear the phone later and keep the files | The cloud folder must match the phone exactly |

With an automatic job nobody is watching, so **Backup** is the safer pick. Both go one way, from source to destination. The app has no two-way sync.

### Step 5 — Set the schedule

1. Under **When to run?**, tap **Run automatically** (PLUS). "Notify me" is only a reminder that you tap to run.
2. Choose **Daily** or **Weekly**, and set the time.
3. Tap **Continue**.

<img src="/support/images/en/captures/ios/sync-new-job-schedule-ios-dark-01.png" alt="RcloneView Mobile New Sync job, step 4 of 5, When to run, with Manual only, Notify me and Run automatically; Run automatically is selected with Daily and 22:00" class="img-phone img-center" />

4. On **Conditions + name**, enter a job name such as `Recordings nightly`.
5. Leave **Wi-Fi only** on to avoid cellular data. Turn on **Only when charging** if the phone charges at that hour.
6. Read the **Summary**: the operation, source, destination and time. Tap **Create job**.

<img src="/support/images/en/captures/ios/sync-new-job-conditions-ios-dark-01.png" alt="RcloneView Mobile step 5 of 5, Conditions and name, with a job name, Wi-Fi only on, Only when charging off, and a summary showing Backup and Auto, Daily at 22:00" class="img-phone img-center" />

You should now see the job on the **Sync** tab. The screenshots were taken on an iPhone with demo servers as source and destination; yours shows **My device** and your cloud.

### Step 6 — Let Android start it on time

Both settings below decide whether the job starts by itself or stays silent.

1. **Alarms & reminders.** Allow it for RcloneView. As of December 2026, Android's documentation puts the switch at [Settings > Apps > Special app access > Alarms & reminders](https://developer.android.com/about/versions/14/changes/schedule-exact-alarms). It was introduced with Android 12, and since Android 14 it is off by default for most newly installed apps. Without it you get a notification with **Run** instead of an automatic run.
2. **Battery usage.** Open the app's battery settings and make sure it isn't on **Restricted**. As of December 2026, [Android's documentation](https://developer.android.com/topic/performance/background-optimization) says this setting "fully prevents an app from running in the background".

Menu names differ between phone makers. If you can't find a page, search for its name in your phone's settings.

## Check that it worked

Don't wait until 22:00 to find out.

1. On the **Sync** tab, open the job and use **Preview changes**. The ADD, UPDATE and DELETE tabs list what would happen. For a **Backup**, DELETE should be empty.
2. Run the job now. You can leave the app; the job keeps going.
3. Open the destination folder on **Home** and look for your files.
4. The next morning, open **Run history**. The night's run should be listed under Success, and you should have a notification with the result.

<img src="/support/images/en/captures/ios/sync-jobs-list-ios-dark-01.png" alt="RcloneView Mobile Sync tab with Next auto run at 22:00 and two jobs, one marked Backup with Auto, Daily at 22:00 and one marked Sync with Manual" class="img-phone img-center" />

The card at the top of the **Sync** tab, "Next auto run", shows which job starts next and when.

**Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Plan around the limits

- **A missed run isn't made up.** If the phone was switched off at 22:00, the job waits for its next scheduled time. Run it by hand if you can't wait.
- **Six hours a day.** As of December 2026, [Android 15 and later](https://developer.android.com/develop/background-work/services/fgs/timeout) let this kind of background transfer run for 6 hours in 24. The app then reports "Stopped at the system's daily limit (6 hours)". Do a very large first copy by hand, over a few evenings if needed. Files that already arrived unchanged are skipped next time.
- **The whole folder goes.** There are no filters on the phone, so point the job at a folder that holds only what you want.

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| A notification with **Run** appears, but nothing ran | "Alarms & reminders" is not allowed | Turn it on (Step 6) |
| Nothing at all happens at the set time | Battery usage is "Restricted", or the phone was off | Change the battery setting; run the job once by hand |
| The source folder can't be read | "All files access" is off | Turn it on (Step 3) and run again |
| "Stopped at the system's daily limit (6 hours)" | Too much data for one day | Run it again the next day, or split the folder into two jobs |
| The NAS job fails away from home | The NAS address only works on your home network | Pick a time when you are at home |
| "Re-authenticate" appears on the cloud | The login expired | Tap it and sign in again |

## FAQ

**Does this work the same on an iPhone?** No. On iPhone, iOS decides when an automatic job runs, so there is no exact time, and if it can't run within an hour you get a notification to tap. "My device" there is only the app's own folder.

**Can one job send the folder to two clouds?** Create two jobs with the same source, one per cloud, and give them different times.

**Do my files pass through your server?** No. The app talks to your cloud or NAS directly, whichever of its 68 clouds you use, and there is no RcloneView account.

## What's free and what needs PLUS

- Adding clouds, by hand or by QR from RcloneView Desktop: Free.
- Browsing **My device** and your clouds, and uploading by hand: Free.
- The **Transfers** tab with **Retry**: Free.
- Sync jobs, **Preview changes** and **Run automatically**: PLUS.
- Media Backup: PLUS.

On Android, activate PLUS with a license key, or by QR import from RcloneView Desktop. On iPhone it is an in-app purchase. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

One folder now leaves the phone every night. Do the same for your pictures with [Back Up Android Photos to a Synology NAS Automatically](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview). If you use RcloneView Desktop too, one QR imports all its remotes to the phone, and one PLUS license covers both apps.

**Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sources:** [Android: Schedule exact alarms are denied by default](https://developer.android.com/about/versions/14/changes/schedule-exact-alarms) · [Android: Background optimization](https://developer.android.com/topic/performance/background-optimization) · [Android: Foreground service timeouts](https://developer.android.com/develop/background-work/services/fgs/timeout)

---

**Related Guides:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [Effortless Synology NAS Integration with RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [Back Up Android Photos to a Synology NAS Automatically (No Synology Photos Needed)](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)
- [Upload Photos and Files from Your Phone to a NAS or S3 Bucket (Free)](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [Copy vs Sync vs Move: Which One Deletes Files? (Cloud Backup Basics)](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)

<CloudSupportGrid />
