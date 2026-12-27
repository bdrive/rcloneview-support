---
slug: copy-files-between-two-google-drive-accounts-on-your-phone-rcloneview
title: "Copy Files Between Two Google Drive Accounts on Your Phone, Cloud to Cloud — with RcloneView Mobile"
authors:
  - casey
description: "Copy a folder from one Google Drive account to another on your iPhone or Android phone with RcloneView Mobile: add both accounts, preview, run the copy."
keywords:
  - copy files between two Google Drive accounts on your phone, cloud to cloud
  - transfer files between Google Drive accounts Android
  - transfer files between Google Drive accounts iPhone
  - Google Drive to Google Drive copy on phone
  - move Google Drive folder to another account
  - two Google Drive accounts one app
  - rclone Android Google Drive to Google Drive
  - cloud to cloud transfer app
  - RcloneView Mobile sync job
tags:
  - RcloneView
  - google-drive
  - mobile
  - cloud-to-cloud
  - guide
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Copy Files Between Two Google Drive Accounts on Your Phone, Cloud to Cloud — with RcloneView Mobile

:::tip[Quick answer]

- Add both Google accounts to RcloneView Mobile, then create a Sync job (PLUS) from a folder in one Drive to a folder in the other. Choose **Backup**, which never deletes anything at the destination.
- Six steps, no computer and no terminal. Have both Google sign-ins ready, and use Wi-Fi.
- Adding accounts, browsing, downloading and uploading are Free, so a handful of files can go across without PLUS.
- Get the app: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

One Google account is full, or it's the old one you're leaving, and its folders belong in the other account. All you have with you is a phone. Sharing every file and making copies by hand is fine for three documents, but not for a folder tree with years of scans in it.

<!-- truncate -->

## Set it up

### Step 1 — Add both Google accounts

1. Install **RcloneView: Photo Backup** from Google Play or the App Store. That is the store name of RcloneView Mobile.
2. Tap **Add manually**, then Google Drive in the **Add a cloud** picker. Name it after its role, for example `Drive Old`.
3. Sign in on Google's page, which opens inside the app, and allow access.
4. Add Google Drive again from the **Home** tab as `Drive New`. Before you allow access, read the address on Google's page. It has to be the second account.

You should now see `Drive Old` and `Drive New` under "My clouds". Open each one and look for a folder you know belongs to it.

**If you use RcloneView Desktop,** there is a better route for Google Drive. Remotes added on the phone use the client ID that all rclone users share, and rclone's author [reported on the rclone forum](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) in November 2026 that it will be heavily rate-limited from April 1, 2027. Set up both accounts on the desktop with [your own Google Drive client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id). Then open **Send to Mobile** there, tap "Import from Desktop" on the phone, scan the QR code and enter the 6-digit PIN.

### Step 2 — Choose the source folder

1. Open the **Sync** tab and start a **New Sync job** (PLUS).
2. Under **Choose a source**, tap `Drive Old`.
3. Under **Source folder**, tap **Change** and open the folder you want to copy. Everything inside it goes along.
4. Tap **Continue**.

<img src="/support/images/en/captures/ios/sync-new-job-source-ios-dark-01.png" alt="RcloneView Mobile New Sync job, step 1 of 5, Choose a source: a list with My Device and three demo clouds, one selected, and the source folder /Photos with a Change button" class="img-phone img-center" />

You should now be on step 2 of 5. The screenshots here show demo servers; your list shows the two Drive names.

### Step 3 — Choose the destination folder

1. Under **Choose a destination**, tap `Drive New`. The source account is greyed out with "Same as source — not selectable", so you can't pick it by mistake.
2. Under **Destination folder**, tap **Change** and create a new folder, for example `From old account`. A separate folder keeps the copy apart from what's already there.
3. Check the **Full path** line, then tap **Continue**.

<img src="/support/images/en/captures/ios/sync-new-job-destination-ios-dark-01.png" alt="RcloneView Mobile New Sync job, step 2 of 5, Choose a destination: the source cloud is greyed out as not selectable, another cloud is selected, and the full path of the destination folder is shown" class="img-phone img-center" />

You should now see step 3, **Choose the operation**.

### Step 4 — Pick Backup, not Sync

1. Tap **Backup**, marked SAFE and "Same as rclone copy".
2. Tap **Continue**.

<img src="/support/images/en/captures/ios/sync-new-job-operation-ios-dark-01.png" alt="RcloneView Mobile step 3 of 5, Choose the operation: Backup marked SAFE is selected, and Sync marked CAUTION warns that files missing in source are deleted from destination" class="img-phone img-center" />

| | Backup | Sync |
|---|---|---|
| New files in the source | Copied | Copied |
| Changed files | Overwrite the destination | Overwrite the destination |
| Files that exist only in the destination | Kept | **Deleted** |

**Sync** makes the destination folder match the source. Pointed at a folder with other files in it, it removes them. For a one-time copy between accounts, you don't need it.

### Step 5 — Set when it runs

1. Under **When to run?**, choose "Manual only".
2. On the last screen, name the job and leave **Wi-Fi only** on.
3. Read the summary and tap **Create job**.

You should now see the job on the **Sync** tab.

## Preview, then run

### Step 6 — Check the list before anything is copied

1. Open the job and use **Preview changes**. This is a trial run that copies nothing.
2. Look through ADD, UPDATE and DELETE. For a **Backup** into a new folder, everything should be under ADD, and DELETE should be empty.
3. If the list looks right, run the job. You can also start it later with **Run now**.
4. Keep the app open for a long copy, with the phone on its charger.

You should now see progress with a file count and a **Stop** button.

"Cloud to cloud" means you don't have to save the files on your phone and upload them again yourself. It doesn't mean your phone is idle: count on the data going through its connection, down from one account and up to the other. That's why **Wi-Fi only** is worth keeping on.

## Check that it worked

1. When the run ends, read the result: the Transferred count should match the preview, and Failed should be 0.
2. On **Home**, open `Drive New`, go to `From old account` and open a few files.
3. Use **Preview changes** once more. If nothing changed in the source, ADD should be empty or list only what still has to go.
4. Leave the originals in `Drive Old` until you've done this.

**Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## What happens to Google Docs, Sheets and Slides

These aren't ordinary files, so they don't arrive as they left. As of December 2026, [rclone's Google Drive page](https://rclone.org/drive/) says it exports them as `.docx`, `.xlsx` and `.pptx` by default and doesn't convert them back on upload. In the new account you get Office files. For a document that has to stay a Google Doc, share it with the other account and [make a copy there](https://support.google.com/docs/answer/49114).

## A few files, without PLUS

**Copy** and **Move** in the file browser stay within one cloud, so they can't cross accounts. For a few files:

1. In `Drive Old`, open the file's "⋯" menu and tap **Download**.
2. In `Drive New`, start an upload, choose **Files** and pick the downloaded file.

It takes space on your phone, but it's Free.

## iPhone and Android

| | iPhone | Android |
|---|---|---|
| Leaving the app during a run you started | Continues on iOS 26 or later, shown as a Live Activity; iOS can still end it. Below iOS 26, about 30 seconds | Continues in the background |
| "Run automatically" (PLUS), if you want repeats | iOS decides when; no exact time. If it can't run within an hour, you get a notification to tap | Runs at the set time once "Alarms & reminders" is allowed |
| Where **Download** saves | Files app > RcloneView | Download/RcloneView |
| Getting PLUS | In-app purchase | A license key, or QR import from RcloneView Desktop |

"Notify me" is a reminder on both: you tap it to start the job.

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| Both entries show the same files | Google's page signed you in with the first account again | Delete the second entry from its "⋯" menu (your files stay in the cloud) and repeat Step 1 |
| "Sync is a PLUS feature" | The app is on Free | Activate PLUS, or use the download-and-upload route |
| Copying is slow, or Google reports a rate limit | The shared client ID is busy, or there are many small files | Wait and run the job again, or import remotes with your own client ID ([why it's slow](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview)) |
| A very large copy stops partway through | Google's Workspace limits allow each user [750 GB of uploads and copies in 24 hours](https://support.google.com/a/answer/172541) (as of December 2026), or the new account is full | Check the free space, then run the job again the next day. Files already copied are skipped |
| "Re-authenticate" appears | That account's sign-in expired | Tap it and sign in with the same account |

## What's free and what needs PLUS

- Adding both Google accounts, by hand or by QR: Free
- Browsing, download and upload: Free
- Sync jobs with **Backup**, **Sync** and **Preview changes**: PLUS

iPhone: buy PLUS as an in-app purchase. Android: use a license key, or QR import from RcloneView Desktop. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

If you're leaving the old account for good, work through [moving a school Google Drive to a personal account](https://rcloneview.com/support/blog/graduating-move-school-google-drive-to-personal-account-rcloneview); its checks apply to any account you're about to lose. If you use RcloneView Desktop too, one QR imports all its remotes to the phone, and one PLUS license covers both apps.

**Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sources:** [rclone Google Drive backend](https://rclone.org/drive/) · [Google: storage and upload limits](https://support.google.com/a/answer/172541) · [rclone forum: Google Drive client ID announcement](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**Related Guides:**

- [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Graduating? Move Your School Google Drive to a Personal Account](https://rcloneview.com/support/blog/graduating-move-school-google-drive-to-personal-account-rcloneview)
- [Sync Two Google Drive Accounts on a Computer](https://rcloneview.com/support/blog/sync-two-google-drive-accounts-rcloneview)
- [Copy vs Sync vs Move: Which One Deletes Files?](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)

<CloudSupportGrid />
