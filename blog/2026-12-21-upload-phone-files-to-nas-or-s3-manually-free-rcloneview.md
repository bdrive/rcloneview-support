---
slug: upload-phone-files-to-nas-or-s3-manually-free-rcloneview
title: "Upload Photos and Files from Your Phone to a NAS or S3 Bucket (Free) — Step by Step with RcloneView Mobile"
authors:
  - steve
description: "Upload photos and files from your phone to a NAS or an S3 bucket for free with RcloneView Mobile: add the storage, pick the files, track them in Transfers."
keywords:
  - Upload photos and files from your phone to a NAS or S3 bucket (free)
  - upload photos from phone to NAS
  - upload files from iPhone to S3 bucket
  - Android app upload to S3 bucket
  - upload phone photos to Synology NAS over WebDAV
  - upload photos to Wasabi from phone
  - free S3 upload app iPhone Android
  - RcloneView Mobile upload
  - phone to NAS file transfer app
tags:
  - RcloneView
  - mobile
  - nas
  - s3
  - photography
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Upload Photos and Files from Your Phone to a NAS or S3 Bucket (Free) — Step by Step with RcloneView Mobile

:::tip[Quick answer]

- Add your NAS (WebDAV, SFTP or SMB) or your S3 bucket (Amazon S3, Wasabi and other S3-compatible storage) to RcloneView Mobile, open the target folder, tap upload and choose **Photos & videos**, **Take photo** or **Files**.
- Five steps. Have the NAS address, user and password, or the bucket's access key, secret key and endpoint. No account, no server in between.
- Manual uploads and the **Transfers** tab with **Retry** are Free. Automatic backup of the whole camera roll is Media Backup (PLUS).

:::

You shoot on location and pick your keepers on the phone: a handful of photos, a few clips, maybe RAW files that came over from the camera into the Files app. You want those originals on your own NAS at home and in an S3 bucket off-site, two copies under your control, and you do not want a subscription app just to move them there.

<!-- truncate -->

## Before you start

- An iPhone with iOS 15.0 or later, or an Android phone with Android 7.0 or later.
- **For the NAS:** a file service the phone can reach, and a user with write permission on a shared folder. On a Synology, that can be the [WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server) package, SFTP or SMB.
- **For the bucket:** an access key ID and secret access key that can write to the bucket, plus the bucket's region and endpoint.
- About five minutes for the first setup. After that, each upload is three taps.

## Set it up

### Step 1 — Install RcloneView Mobile

1. Install **RcloneView: Photo Backup** from Google Play or the App Store.
2. Open it. There is no sign-up: the onboarding screen offers **Import**, **Add manually** and **Maybe later**.

You should now see the onboarding screen "Your desktop, in your hand."

Already use RcloneView Desktop with the NAS and the bucket in it? Tap **Import**, then on the computer click **Send to Mobile** in the **Remote** tab, scan the QR and enter the 6-digit PIN. The QR expires after 60 seconds. Both remotes arrive at once, and you can skip to Step 4.

### Step 2 — Add the NAS

1. Tap **Add manually**. The **Add a cloud** picker covers the app's 68 clouds and opens with the groups "Frequently used", "Object Storage", "File Servers", "Cloud Drives" and "Wrappers".
2. Under "File Servers", tap the protocol your NAS offers. WebDAV is used here.
3. Fill in the form:
   - **Remote name:** `My NAS`
   - **Url:** your NAS address with `https://` and the port set in the WebDAV Server package, in the form `https://nas.example.com:port`
   - **User** and **Pass:** the NAS user that may write to the shared folder
4. Tap **Save and verify**.

<img src="/support/images/en/captures/ios/add-cloud-webdav-form-ios-dark-01.png" alt="RcloneView Mobile Add WebDAV form with Remote name My NAS, the Url https://nas.example.com/webdav, User demo, an empty Pass field, Advanced settings and the Save and verify button" class="img-phone img-center" />

You should now see `My NAS` under "My clouds" on the **Home** tab. The password goes into the iOS Keychain or the Android Keystore; the app keeps no rclone.conf file on the phone.

For SFTP the form asks for rclone's `host`, `user` and `pass`; for SMB the share name is the first folder of the path ([rclone SFTP](https://rclone.org/sftp/), [rclone SMB](https://rclone.org/smb/)).

### Step 3 — Add the S3 bucket

1. Open the **Add a cloud** picker again and type `S3` in the search box, or look under "Object Storage".
2. Tap the card for your provider, for example Amazon S3 or Wasabi.
3. Fill in the fields the form shows. They are rclone's S3 options ([rclone S3](https://rclone.org/s3/)): `access_key_id`, `secret_access_key`, `region`, and for Wasabi the `endpoint` of your bucket's region. As of December 2026, Wasabi's [service URL list](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions) gives `s3.wasabisys.com` for US East 1.
4. Name it, for example `Offsite Bucket`, and save.

You should now see `Offsite Bucket` next to `My NAS` on the **Home** tab. Open it: your buckets appear as top-level folders.

### Step 4 — Open the destination folder

1. On **Home**, tap `My NAS` and browse to the folder for this shoot, for example `Photos/2026 Summer`.
2. If it does not exist yet, use **New folder**.

<img src="/support/images/en/captures/ios/file-browser-photos-list-ios-dark-01.png" alt="RcloneView Mobile file browser in Home NAS WebDAV, Photos, 2026 Summer, listing IMG_2041 to IMG_2049 jpg files with sizes and dates and the upload button" class="img-phone img-center" />

You should now see the folder's contents with sizes and dates. The screenshot uses a demo remote named Home NAS WebDAV.

### Step 5 — Upload the files

1. Tap the upload button. A sheet shows the destination folder and three sources.
2. Choose the source:
   - **Photos & videos** — pick shots and clips from the photo library.
   - **Take photo** — shoot now and upload the picture straight into this folder.
   - **Files** — pick documents or RAW files from the Files app (iPhone) or the file picker (Android).

<img src="/support/images/en/captures/ios/upload-source-sheet-ios-dark-01.png" alt="RcloneView Mobile upload sheet for the destination Home NAS WebDAV, Documents, with the options Photos and videos, Take photo and Files" class="img-phone img-center" />

3. Select the files and confirm.

You should now see the uploads in the **Transfers** tab under "Preparing" and "In progress", then in "Recently completed". If a name already exists in the folder, **Add numbers and continue** keeps both files.

### Make the second copy

Repeat Steps 4 and 5 with `Offsite Bucket`. Upload from the phone a second time: **Move** and **Copy** in the file browser work inside one cloud only, so they cannot copy the NAS folder into the bucket.

**Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Check that it worked

1. Open `My NAS` and the shoot folder. Every file should be listed with its size and date.
2. Open the **Transfers** tab. Nothing should remain under "Failed". **Transfer history** keeps the record after you close the app.
3. For a file you want to share with an editor, tap it, choose **Get info** and **Copy path**.

## iPhone and Android

| | iPhone | Android |
|---|---|---|
| Upload sources | **Photos & videos**, **Take photo**, **Files** | Same |
| "My device" in the app | The app's own folder only: Files > On My iPhone > RcloneView | Whole shared storage after "All files access" is granted |
| Where **Download** saves | Files app > RcloneView | Download/RcloneView |
| Getting PLUS | In-app purchase | A license key, or QR import from RcloneView Desktop |

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| **Save and verify** fails for the NAS | Wrong URL, port, user or password, or the WebDAV/SFTP/SMB service is off | Open the same address from a computer with the same user, fix the form and verify again |
| Uploads land under "Failed" away from home | The NAS address only works on your home network | Tap **Retry all** when you are back on the home Wi-Fi |
| The bucket stays empty or errors on open | Wrong `region` or `endpoint`, or a key without write access | Copy the endpoint from your provider's region list and check the key's permissions |
| "Re-authenticate" appears | A cloud login expired | Tap it and sign in again; your remote's settings stay |
| "Media backup is a PLUS feature" | You opened the **Media Backup** (PLUS) tab on Free | Manual upload from the file browser stays Free; Media Backup (PLUS) needs a PLUS license |

## Go further

Uploading by hand suits a curated shoot. When you want every new photo and video to leave the phone on its own, that is **Media Backup** (PLUS): it copies new and existing camera-roll items to one chosen folder, never deletes cloud files, and backs up both files of a RAW+JPG pair. A Sync job (PLUS) on the **Sync** tab can then copy that folder from the NAS to the bucket, cloud to cloud.

## What's free and what needs PLUS

- Adding a NAS or an S3 bucket, and QR import from RcloneView Desktop: Free.
- Browsing, uploading, downloading, **New folder**, rename, move and copy within one cloud: Free.
- The **Transfers** tab, **Retry** and **Transfer history**: Free.
- Media Backup and Sync jobs: PLUS.

iPhone: buy PLUS as an in-app purchase. Android: activate with a license key, or QR import from RcloneView Desktop. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

With the shoot on the NAS and in the bucket, read [RcloneView Mobile: back up, stream and sync your phone with your own cloud](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud) to see what else the app does with the same two remotes. Already on RcloneView Desktop? Import all its remotes to the phone with one QR, and one PLUS license covers both apps.

**Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sources:** [rclone S3](https://rclone.org/s3/) · [rclone SFTP](https://rclone.org/sftp/) · [rclone SMB](https://rclone.org/smb/) · [Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server) · [Wasabi service URLs](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions)

---

**Related Guides:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [AWS S3 and S3-Compatible](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3)
- [Back Up Android Photos to a Synology NAS Automatically](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)
- [RcloneView Mobile: back up, stream and sync your phone with your own cloud](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [3-2-1 Backup at Home: A NAS Plus One Cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
