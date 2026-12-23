---
slug: two-personal-onedrive-accounts-on-one-phone-rcloneview
title: "Open Two Personal OneDrive Accounts on One Phone Without Signing Out — with RcloneView Mobile"
authors:
  - casey
description: "Open two personal OneDrive accounts on one phone without signing out: add each one as its own cloud in RcloneView Mobile, free on iPhone and Android."
keywords:
  - Open two personal OneDrive accounts on one phone without signing out
  - two personal OneDrive accounts on one phone
  - second personal OneDrive account Android
  - multiple OneDrive accounts iPhone
  - OneDrive app only one personal account
  - switch OneDrive accounts without signing out
  - two Microsoft accounts on one phone
  - two Google Drive accounts one app
  - RcloneView Mobile OneDrive
tags:
  - RcloneView
  - mobile
  - onedrive
  - multi-cloud
  - guide
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Open Two Personal OneDrive Accounts on One Phone Without Signing Out — with RcloneView Mobile

:::tip[Quick answer]

- The OneDrive app takes one personal account at a time. In RcloneView Mobile, add each Microsoft account as its own cloud, and both stay on the **Home** tab, signed in.
- Four steps. Have both email addresses and passwords ready, plus the phone or app you use for Microsoft's security codes.
- Adding both accounts, browsing, uploading and downloading are Free. Copying straight from one account to the other is a Sync job (PLUS).
- Get the app: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

One OneDrive holds the family photos on an old Hotmail address. The other came with the Outlook.com account you use today. Every time you need a file from the "other" one, you sign out, sign in, wait for a security code, and then do it all again to get back.

<!-- truncate -->

## Why the OneDrive app makes you sign out

It is a limit of the app, not a fault in your accounts. As of December 2026, Microsoft's pages for [Android](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-android) and [iPhone](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-ios) both say you can add "only one personal account to the OneDrive app". To open a different personal account, you sign out of the current one.

If your two accounts are one personal and one work or school account, you don't need this guide. The OneDrive app can hold both and switch between them.

RcloneView Mobile doesn't alter the OneDrive app or your accounts. It connects to OneDrive directly and stores each login as a separate cloud, so two personal accounts are two entries in a list. You can keep the OneDrive app installed as well.

## Before you start

- An iPhone with iOS 15.0 or later, or an Android phone with Android 7.0 or later.
- The email address and password of both Microsoft accounts.
- A way to tell the accounts apart, such as a folder that exists in just one of them.

## Set it up

### Step 1 — Install the app

1. Install **RcloneView: Photo Backup** from Google Play or the App Store. That is the store name of RcloneView Mobile.
2. Open it and tap **Add manually**. There is no RcloneView account to create.

You should now see the **Add a cloud** picker.

### Step 2 — Add the first OneDrive account

1. Type `OneDrive` in the search box, or swipe along "Frequently used".
2. Tap OneDrive. Give it a name that identifies the account, for example `OneDrive Family`.
3. Continue to Microsoft's sign-in page, which opens in a browser inside the app. Sign in with the first account and accept the permissions.

<img src="/support/images/en/captures/ios/add-cloud-picker-ios-dark-01.png" alt="RcloneView Mobile Add a cloud picker with a search box, Import from Desktop, Frequently used cards for Google Drive, Amazon S3, WebDAV and SFTP, and an Object Storage list" class="img-phone img-center" />

You should now see `OneDrive Family` under "My clouds" on the **Home** tab.

### Step 3 — Add the second account

1. On **Home**, tap the **+** button to open **Add a cloud** again.
2. Choose OneDrive once more and name it differently, for example `OneDrive Personal`.
3. Before you accept anything on the sign-in page, look at which account it shows. If it offers the first one, choose to use a different account and enter the second email address.

You should now see two OneDrive entries under "My clouds". Adding the second one did not sign the first one out.

### Step 4 — Open both

1. Tap `OneDrive Family` and look for the folder that exists only there.
2. Go back to **Home**, tap `OneDrive Personal`, and check for its own folders.

<img src="/support/images/en/captures/ios/home-cloud-list-ios-dark-01.png" alt="RcloneView Mobile Home tab with My device at the top and four demo entries under My clouds: Home NAS WebDAV, SFTP Server, S3 Archive and Encrypted NAS, and a plus button" class="img-phone img-center" />

The screenshot shows demo clouds. Yours lists the two OneDrive names in the same place, and changing accounts is a tap on the other name.

**Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Check that it worked

1. Close the app fully and open it again. Both entries should open without a password.
2. Upload a small test file into one account: open a folder, tap the upload button and pick **Photos & videos**, **Take photo** or **Files**.
3. Open the **Transfers** tab. The file should appear under "Recently completed".
4. Check that the file is in that account and not in the other one.

## Get a file from one account to the other

**Move** and **Copy** in the file browser work inside one cloud. Your two accounts count as two clouds, so choose one of these:

- **A few files, Free:** open the file's "⋯" menu in the first account and tap **Download**. Then open the second account, tap the upload button, choose **Files** and pick the file you just saved. It passes through your phone, so it needs storage space and data twice.
- **Whole folders, with a Sync job (PLUS):** on the **Sync** tab, create a **New Sync job** with one OneDrive as the source and the other as the destination. Choose **Backup**, which never deletes at the destination, and use **Preview changes** before you run it. The files don't have to be saved to the phone first.

## iPhone and Android

| | iPhone | Android |
|---|---|---|
| Where **Download** saves | Files app > RcloneView | Download/RcloneView |
| "My device" in the app | The app's own folder only | Whole shared storage, after you grant "All files access" |
| Where the logins are kept | iOS Keychain | Android Keystore |
| Getting PLUS | In-app purchase | A license key, or QR import from RcloneView Desktop |

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| Both entries show the same files | The sign-in page reused the first account | On **Home**, open the "⋯" menu, **Delete** the second entry and repeat Step 3. This removes the connection; files in the cloud stay as they are |
| "Re-authenticate" appears on one account | That login expired | Tap it and sign in with the same account. The other one is not affected |
| You can't find a file by name | The app has no search inside a cloud | Open the folder and sort by **Name** or **Date** |
| "Sync is a PLUS feature" | You opened the **Sync** tab on Free | Use **Download**, then upload, for a few files |

## FAQ

**Can I add a third account?** Yes. Repeat Step 3 with another name.

**Does this work for two Google Drive or Dropbox accounts?** Yes. Pick Google Drive or Dropbox in **Add a cloud**, once per account. The app supports 68 clouds, and different services sit in the same list.

**Do my files pass through your servers?** No. The app talks to OneDrive directly, with no middleman server.

## What's free and what needs PLUS

- Adding both OneDrive accounts, and opening them side by side in the list: Free.
- Upload, **Download**, rename, delete, and move or copy within one account: Free.
- The **Transfers** tab: Free.
- Sync jobs between the two accounts: PLUS.

iPhone: buy PLUS as an in-app purchase. Android: activate with a license key, or QR import from RcloneView Desktop. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

With both accounts on the phone, do the same on your computer: [open a second personal OneDrive on a PC](https://rcloneview.com/support/blog/you-are-already-syncing-a-personal-onedrive-on-this-computer-two-accounts-rcloneview). If both are already in RcloneView Desktop, you can import all your remotes to the phone with one QR instead of signing in again, and one PLUS license covers both apps.

**Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sources:** [Microsoft Support: Use OneDrive on Android](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-android) · [Microsoft Support: Use OneDrive on iOS](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-ios)

---

**Related Guides:**

- [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- ["You are already syncing a personal OneDrive on this computer" — Open a Second Personal OneDrive Anyway](https://rcloneview.com/support/blog/you-are-already-syncing-a-personal-onedrive-on-this-computer-two-accounts-rcloneview)
- [Upload Photos and Files from Your Phone to a NAS or S3 Bucket (Free)](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [RcloneView Mobile: back up, stream and sync your phone with your own cloud](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)

<CloudSupportGrid />
