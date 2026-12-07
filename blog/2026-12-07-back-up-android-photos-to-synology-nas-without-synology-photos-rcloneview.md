---
slug: back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview
title: "Back Up Android Photos to a Synology NAS Automatically (No Synology Photos Needed) — over SMB, SFTP or WebDAV"
authors:
  - casey
description: "Back up Android photos to a Synology NAS automatically with RcloneView Mobile over SMB, SFTP or WebDAV — no Synology Photos, just a shared folder and the app."
keywords:
  - Back up Android photos to a Synology NAS automatically (no Synology Photos needed)
  - back up Android photos to Synology NAS
  - Android photo backup Synology without Synology Photos
  - Android photo backup over SMB
  - Android photo backup over SFTP
  - Android photo backup over WebDAV
  - Synology NAS photo backup app Android
  - RcloneView Mobile Media Backup NAS
  - automatic phone backup to home NAS
tags:
  - RcloneView
  - mobile
  - android
  - synology
  - backup
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Back Up Android Photos to a Synology NAS Automatically (No Synology Photos Needed) — over SMB, SFTP or WebDAV

:::tip[Quick answer]

- RcloneView Mobile connects straight to a shared folder on your Synology over SMB, SFTP or WebDAV, and **Media Backup** (PLUS) copies new and existing photos and videos there in the background. Nothing is installed on the NAS beyond the file service.
- Six steps: prepare a user and folder in DSM, activate PLUS, add the NAS, then pick the folder, layout and rules. Have the NAS address, user and password ready.
- Adding the NAS and browsing it are Free. Media Backup is PLUS; on Android you activate it with a license key, or QR import from RcloneView Desktop.

:::

Your Synology already holds the family documents and old laptop backups, and you want the phone's camera roll there too, without setting up a photo suite. You need every new photo and video from your Android phone copied into a NAS folder on its own while the phone is on home Wi-Fi.

<!-- truncate -->

## Before you start

- An Android phone with Android 7.0 or later.
- A Synology NAS on your home network, with its local address (for example `192.168.1.20`) or a host name.
- A DSM user that can write to one shared folder. A dedicated user and a folder such as `phone-backup` keep the backup apart from everything else.
- One file service turned on in DSM: SMB, SFTP or WebDAV (see the table below).
- A PLUS license: Media Backup (PLUS) needs one, and the app has no in-app trial.
- The first run uploads the whole camera roll: start it on Wi-Fi with the phone charging.

The backup writes ordinary files into the shared folder. It needs no Synology Photos or other package on the NAS.

## Pick how the phone reaches the NAS

RcloneView Mobile reaches the NAS through rclone's protocol backends, part of its 68 clouds. Pick the one your NAS already offers.

| Protocol | Turn on in DSM | What the app form asks for |
|---|---|---|
| SMB | The SMB service ([Synology: Windows/macOS file service](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/file_winmacnfs_winmac)). If your computers already open the NAS shares, it is on | `host`, `user`, `pass`; the share name is the first folder of the path ([rclone SMB](https://rclone.org/smb/)) |
| SFTP | The SFTP service ([Synology: SFTP](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/file_ftp_sftp)) | `host`, `user`, `pass`, and `port` if you changed it ([rclone SFTP](https://rclone.org/sftp/)) |
| WebDAV | The WebDAV Server package ([Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server)) | **Url**, **User**, **Pass** ([rclone WebDAV](https://rclone.org/webdav/)) |

A local address such as `192.168.1.20` reaches the NAS from your home network only. Uploads made elsewhere fail and wait for **Retry**, which suits a phone that comes home every evening.

## Set it up

### Step 1 — Prepare the user and folder on the NAS

1. In DSM, create the shared folder for the backup, for example `phone-backup`.
2. Give your DSM user read/write permission on it.
3. Turn on the file service you picked above.

You should now be able to open `phone-backup` from a computer with that user's password.

### Step 2 — Install the app and activate PLUS

1. Install **RcloneView: Photo Backup** from Google Play.
2. In **Settings**, open License Management and use **Register license** (your email and the 16-character key). If RcloneView Desktop on your computer already has PLUS, **Import QR from desktop** brings the license along with your remotes.

You should now see your license, not "Using RcloneView for free", in **Settings**.

### Step 3 — Add the NAS

1. In the onboarding screen tap **Add manually**, or open the **Add a cloud** picker later.
2. Look under "File Servers", or type `WebDAV`, `SFTP` or `SMB` in the search box.
3. Give the remote a name, for example `My NAS`, and fill in the fields from the table. For WebDAV, the **Url** is your NAS address with the WebDAV Server port and `https://`.
4. Tap **Save and verify**.

You should now see `My NAS` under "My clouds" on the **Home** tab. Open it and browse to `phone-backup` to confirm the user can see the folder.

<img src="/support/images/en/captures/ios/add-cloud-webdav-form-ios-dark-01.png" alt="RcloneView Mobile Add WebDAV form with the remote name My NAS, the Url https://nas.example.com/webdav, the user demo, an empty Pass field, Advanced settings and the Save and verify button" class="img-phone img-center" />

The address in the screenshot is an example. The password is stored in the Android Keystore.

Already have the NAS in RcloneView Desktop? Choose **Import** instead, scan the **Send to Mobile** QR and enter the 6-digit PIN. You skip typing the address and password.

### Step 4 — Point Media Backup at the NAS folder

1. Tap the **Media Backup** tab, go through the intro and allow access to photos and videos.
2. Under "Where do we back up?", select `My NAS`.
3. Set the backup folder inside your share, for example `phone-backup/media-backup` (over SMB, the share name comes first).

You should now see the NAS selected and the full destination path in the preview.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile Where do we back up? screen with the Home NAS WebDAV remote selected, SFTP Server, S3 Archive and Encrypted NAS also listed, media-backup as the backup folder and a path preview" class="img-phone img-center" />

The screenshot uses a demo remote named Home NAS WebDAV; your list shows `My NAS`. A phone has one backup destination. Choose the NAS here, and copy onward from the NAS when you want a second copy (see Go further).

### Step 5 — Choose the folder layout

1. Under "Folder layout", keep **Year / Month folders**.

You should now see the layout in the summary; the NAS gets `2026/12`-style folders.

### Step 6 — Set the backup rules and start

1. Under "Backup rules", leave **Only on Wi-Fi** on and **Minimum battery** at 30%.
2. Keep **Photos** and **Videos** on; turn screenshots on if you want them.
3. Tap **Start backup**.

You should now see "Looking through your media" while the app scans the library, followed by the upload count.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="RcloneView Mobile Backup rules screen with Only on Wi-Fi on, Minimum battery 30%, Photos and Videos on, Screenshots off, and the Start backup button" class="img-phone img-center" />

Files reach the NAS in their original format: HEIC is not converted, and RAW+JPG pairs both go up.

## Keep it running in the background

On Android, Media Backup runs as a foreground service after you leave the app. The phone maker's battery management can still stop it, so set the app's battery usage to **Unrestricted**, as the app suggests. If nothing moves for a day, you get the reminder "Backup hasn't progressed for a day".

## Check that it worked

1. On the **Home** tab, open `My NAS` and browse into the `Year / Month` folders. The newest photos should be there.
2. On the **Media Backup** tab, tap **Run check now** under "Check backup integrity". The app compares the phone's media with the NAS copy.
3. Turn on **Monthly auto check** so the comparison repeats on its own.

You should now see `All items verified ({count})`. "Missing files detected" means some items never arrived; the check uploads them again.

**Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone and Android

| | Android | iPhone |
|---|---|---|
| Background backup | Foreground service; set battery usage to **Unrestricted** | iOS decides when the app may run, so most uploading happens while the app is open |
| Photo access | Reads originals with location data | "Only the photos you selected will be backed up" if you granted limited access |
| Getting PLUS | License key, or QR import from RcloneView Desktop | In-app purchase, license key, or QR import |

## Go further

- **Free up space** (PLUS, inside Media Backup) removes photos from the phone only after each one matches its NAS copy. Android 11+ is required. Tap **Start check**, then `Remove {count} ({size})`; removed items stay in the system trash and the app's **Trash** for 30 days.
- **An off-site copy:** a Sync job (PLUS) on the **Sync** tab can copy `phone-backup` from the NAS to a cloud such as Backblaze B2. Pick **Backup** as the operation so nothing at the destination is deleted.

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| **Save and verify** fails | Wrong address, port or password, or the file service is off | Check the service in DSM and log in from a computer with the same user |
| Uploads fail when you are out | The NAS address is a home-network address | Tap **Retry** at home, or leave **Only on Wi-Fi** on and let it catch up |
| Uploads stop with the screen off | Battery management paused the app | Set battery usage to **Unrestricted** |
| "Media backup is a PLUS feature" | No PLUS license on the phone | **Register license**, or import the QR from RcloneView Desktop |
| A failure reason on some items | The user lacks write permission on the folder | Give the DSM user read/write on the share, then tap **Retry** |

## FAQ

**If I delete a photo on the phone, does it disappear from the NAS?** No. Media Backup only copies ("We never delete cloud files").

**Are Live Photos kept?** Only the still image is backed up.

## What's free and what needs PLUS

- Adding the NAS, QR import from desktop and browsing files: Free.
- Media Backup and Check backup integrity: PLUS.
- Free up space: PLUS (Android 11+).
- Sync jobs on the Sync tab: PLUS.

iPhone: buy PLUS as an in-app purchase. Android: activate with a license key, or QR import from RcloneView Desktop. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

With the photos on the NAS, give them a copy outside the house: [3-2-1 backup at home: a NAS plus one cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview) sets that up from your computer.

**Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sources:** [rclone SMB](https://rclone.org/smb/) · [rclone SFTP](https://rclone.org/sftp/) · [rclone WebDAV](https://rclone.org/webdav/) · [Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server)

---

**Related Guides:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [3-2-1 Backup at Home: A NAS Plus One Cloud, Set Up from Your Desktop](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [RcloneView Mobile: back up, stream and sync your phone with your own cloud](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Synology → Cloud, Made Easy: Off-Site Backups & Sync with RcloneView](https://rcloneview.com/support/blog/synology-to-cloud-backup-with-rcloneview)

<CloudSupportGrid />
