---
slug: back-up-fieldwork-photos-and-videos-from-your-phone-to-university-onedrive-rcloneview
title: "Back Up Fieldwork Photos and Videos from Your Phone to Your University OneDrive Automatically — and Verify Them"
authors:
  - kai
description: "Back up fieldwork photos and videos from your phone to your university OneDrive with RcloneView Mobile: dated folders, Wi-Fi rules and an integrity check."
keywords:
  - back up fieldwork photos and videos from your phone to your university OneDrive automatically
  - fieldwork photo backup
  - back up phone photos to university OneDrive
  - research data backup from phone
  - OneDrive work or school account photo backup
  - field photos dated folders cloud backup
  - verify phone photo backup OneDrive
  - Need admin approval OneDrive university
  - RcloneView Mobile Media Backup
tags:
  - RcloneView
  - mobile
  - backup
  - onedrive
  - university
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Back Up Fieldwork Photos and Videos from Your Phone to Your University OneDrive Automatically — and Verify Them

:::tip[Quick answer]

- Point **Media Backup** (PLUS) in RcloneView Mobile at a folder in your university OneDrive. It uploads new photos and videos into dated folders, and **Check backup integrity** (PLUS) compares the phone with the cloud.
- Four steps on the phone, done before you travel: a university account may need IT to approve the app. On iPhone, most uploading happens while the app is open.
- Adding OneDrive and browsing it are Free. iPhone: in-app purchase. Android: a license key, or QR import from RcloneView Desktop. [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

You photograph quadrats, trenches, interview sites or instrument readings on your phone, and for days at a time the phone holds the only copy. You want those files in the storage your university provides, filed by date so they match your field notes, with proof that nothing is missing before the phone goes back in a wet pocket.

<!-- truncate -->

## Before you leave for the field

- **Check your data plan.** Whether field photos may go to a cloud depends on how your institution classifies them, so check your data plan or ask your research data team first. Take particular care with identifiable people and sensitive locations: files upload in their original format, and on Android that includes the embedded location.
- **Test the OneDrive sign-in on campus.** Many universities restrict which apps can connect to a work or school account. If IT has to approve it, you want to find out this week, not at the field station.
- **Know what gets backed up.** Media Backup (PLUS) covers the phone's whole photo library, not one album. If personal pictures must stay out, see "Keep personal photos out" below.
- **Plan separately for voice recordings.** They are not photos or videos, so Media Backup skips them. There is a free manual route in the FAQ.
- **A phone** with iOS 15 or later, or Android 7.0 or later, and a PLUS license.

## Set it up

### Step 1 — Install the app and activate PLUS

1. Install **RcloneView: Photo Backup** from Google Play or the App Store.
2. On iPhone, buy PLUS inside the app. On Android, open **Settings** and use **Register license** with your email and license key, or bring the license over with a QR import from RcloneView Desktop.

You should now see your license status in **Settings** instead of "Using RcloneView for free".

### Step 2 — Connect your university OneDrive

1. Tap **Add manually** and search for `OneDrive` in the **Add a cloud** picker.
2. Name it so you can't confuse it with a private account, for example `Uni OneDrive`.
3. Sign in with your university address on the Microsoft page that opens in the app, and complete your institution's usual verification.

You should now see `Uni OneDrive` under "My clouds" on the **Home** tab. Open it and check that you recognise the folders.

If Microsoft shows "Need admin approval" or "Approval required" instead, stop there. Your university decides which apps users may allow, as Microsoft's [consent overview](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview) explains (as of December 2026), and no setting in the app changes that. Send IT a screenshot along with [this explanation of the message](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview). If they decline, ask which storage they do support: the app talks directly to 68 clouds, including Google Drive and SFTP servers such as a lab machine.

### Step 3 — Choose the folder and the date layout

1. Open the **Media Backup** tab, go through the intro and allow access to your photos and videos.
2. Under "Where do we back up?", select `Uni OneDrive`.
3. In **Backup folder path**, type a project folder such as `Fieldwork/phone-photos`, or tap **Browse folders** to pick one. Tap **Continue**.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile Where do we back up? screen with a demo WebDAV remote selected, three other demo remotes, the Backup folder path field set to media-backup, Browse folders, a path preview and the Continue button" class="img-phone img-center" />

The preview under the path field shows where files will go, with your remote in place of the demo ones in the screenshot. The app has a single backup destination, so pick the account that should hold the project record.

4. Under "Folder layout", choose **Year / Month / Day folders** and tap **Continue**.

You should now see the "Backup rules" screen. One folder per day makes it quick to line photos up with a dated notebook page.

### Step 4 — Set the rules and start

1. Under "Backup rules", leave **Only on Wi-Fi** on (the default) if mobile data is scarce or expensive.
2. Set **Minimum battery**. The default is 30%; raise it if the phone is also your GPS.
3. Keep **Photos** and **Videos** on. Turn **Screenshots** on only if you capture app readings or maps that way.
4. Tap **Start backup**.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="RcloneView Mobile Backup rules screen with Only on Wi-Fi on, Minimum battery 30%, Photos and Videos on, Screenshots off and the Start backup button" class="img-phone img-center" />

You should now see "Looking through your media", followed by the upload progress. Existing photos are included, so let this first run finish at home and leave only the new files for the trip.

## In the field

Expect the backup to wait. On a patchy connection it pauses and picks up again when the rules are met, and it may not finish until you are back in town. Until the check below passes, treat the phone as the only copy.

- **Each evening:** connect to the station or hostel Wi-Fi, plug in, and open the app.
- **On iPhone:** leave the app open while it uploads. iOS decides when apps may work in the background.
- **On Android:** set the app's battery usage to **Unrestricted**, so the phone's battery manager doesn't stop the backup.
- **After several days offline:** you may see "Backup hasn't progressed for a day". That is a reminder, not data loss.

## Check that it worked

1. On the **Media Backup** tab, confirm that **Pending** and **Errors** are both 0.
2. On the same tab, tap **Check backup integrity** (PLUS). The app compares the media on the phone with the cloud. The same check is in "Backup settings" as **Run check now**.
3. On the **Home** tab, open `Uni OneDrive` and look in the folder for a day you remember.

<img src="/support/images/en/captures/ios/backup-integrity-check-ios-dark-01.png" alt="RcloneView Mobile Media backup screen after an integrity check: 48 of 48 items done, Pending 0, Errors 0 and the message All items verified (48)" class="img-phone img-center" />

You should now see "All items verified" with your item count. If you get "Missing files detected", the app uploads those items again; stay on Wi-Fi and repeat the check afterwards. For long projects, turn on **Monthly auto check** in "Backup settings".

**Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Keep personal photos out

- **iPhone:** when iOS asks for photo access, allow only selected photos. The app then says "Only the photos you selected will be backed up", and **Change selection** adds more. You have to add each day's field photos yourself.
- **Either phone:** use **Exclude from backup** on individual items you don't want uploaded.
- **Dedicated device:** a project phone with nothing private on it avoids the question.

## iPhone and Android

| | iPhone | Android |
|---|---|---|
| Background backup | When iOS allows it; most uploading happens with the app open | Keeps running; needs battery usage **Unrestricted** on some phones |
| Live Photos | Only the still image is backed up | — |
| Getting PLUS | In-app purchase | License key, or QR import from RcloneView Desktop |

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| "Need admin approval" at sign-in | The university restricts which apps can connect | Ask IT to approve it, or use storage they support |
| Nothing uploads at camp | No Wi-Fi, or the battery is below your minimum | Charge and join Wi-Fi. Turn **Only on Wi-Fi** off only if your data allowance covers it |
| Uploads stop with a sign-in message | The university login expired | Tap **Re-authenticate** and sign in again |
| Items listed under **Errors** | The connection dropped, or the cloud refused the file | Read the reason shown, then tap **Retry** |

## FAQ

**How do I back up interview recordings?** Save or export them to the phone's files, open the project folder in `Uni OneDrive` on the **Home** tab, and upload them with **Files**. This is Free, but manual.

**If I delete a photo from the phone, does OneDrive lose it?** No. The app states "We never delete cloud files".

**Is one copy in OneDrive enough?** Not for data you can't collect again. Keep a second copy somewhere that doesn't depend on the same account, such as a lab server or another cloud; the link under Next step shows one way.

## What's free and what needs PLUS

- Adding OneDrive, browsing it and uploading files by hand: Free
- Media Backup: PLUS
- Check backup integrity: PLUS

iPhone: PLUS is an in-app purchase. Android: a license key, or QR import from RcloneView Desktop. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

Back at your desk, make the second copy: [back up research data offsite and verify it with checksums](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview). If you use RcloneView Desktop there, one QR brings all its remotes to the phone, and one PLUS license covers both apps.

**Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sources:** [Microsoft: user and admin consent](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview)

---

**Related Guides:**

- [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- ["Need admin approval" when connecting OneDrive for Business](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)
- [Back up research data offsite and verify it with checksums](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview)
- [Copy files from a university HPC or lab server without the command line](https://rcloneview.com/support/blog/copy-files-from-a-university-hpc-or-lab-server-without-the-command-line-rcloneview)

<CloudSupportGrid />
