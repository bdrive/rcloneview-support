---
slug: watch-nas-videos-on-phone-webdav-sftp-streaming-rcloneview
title: "Watch Videos from Your NAS on Your Phone over WebDAV or SFTP — No Download, No Media Server"
authors:
  - alex
description: "Watch videos from your NAS on your phone over WebDAV or SFTP with RcloneView Mobile: add the NAS, open the folder, and stream MKV or MP4 without downloading."
keywords:
  - Watch videos from your NAS on your phone over WebDAV or SFTP
  - stream NAS video to iPhone
  - stream NAS video to Android
  - WebDAV video player for phone
  - SFTP video player iPhone Android
  - play MKV from Synology NAS on phone
  - NAS video streaming without Plex
  - Synology WebDAV streaming app
  - RcloneView Mobile streaming
tags:
  - RcloneView
  - mobile
  - nas
  - webdav
  - sftp
  - media
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Watch Videos from Your NAS on Your Phone over WebDAV or SFTP — No Download, No Media Server

:::tip[Quick answer]

- Turn on WebDAV or SFTP on the NAS, add it to RcloneView Mobile, open the folder and tap the video. **Streaming** (PLUS) plays it without saving the file to your phone.
- Four steps. Have the NAS address, port, user name and password ready. Nothing extra to install on the NAS beyond its own WebDAV or SFTP service.
- Adding the NAS and browsing it are Free; playing without a download is PLUS. Get the app from [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) or the [App Store](https://apps.apple.com/app/id6773249753).

:::

Your films and home videos live on the NAS, and Plex or Jellyfin serves them to the TV. But some files never made it into the library: a clip you copied over last night, drone footage, a folder of raw recordings. You want to tap one on your phone and watch it, without scanning a library or copying 8 GB first.

<!-- truncate -->

## Before you start

- An iPhone with iOS 15.0 or later, or an Android phone with Android 7.0 or later.
- A license for Streaming (PLUS). Without one, the app offers **Download and open** instead.
- A NAS user that can read the video folder. Read-only access is enough to watch.
- About ten minutes, most of it on the NAS side.

This is a file player, not a Plex or Jellyfin client: it plays the file you tap and shows no posters or watch lists. The media server can keep running beside it.

## WebDAV or SFTP: pick one

Either works, and you only need one. The ports are Synology's defaults, as of December 2026.

| | WebDAV | SFTP |
|---|---|---|
| Turn it on (Synology) | Install and open WebDAV Server, then **Settings** > **HTTP/HTTPS** > **Enable HTTPS** ([Synology](https://kb.synology.com/en-us/DSM/help/WebDAVServer/webdav_server)) | **Control Panel** > **File Services** > **FTP** > **Enable SFTP service** ([Synology](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_ftp_sftp)) |
| Default port | 5006 (HTTPS), 5005 (HTTP) | 22 |
| What you enter | A full address with the port | Host, port, user, password |
| Choose it when | The NAS has a host name with a valid certificate | You connect by IP address at home, or have no certificate |

SMB is a third option if it is the one already running: in the path, the share name comes first ([rclone SMB](https://rclone.org/smb/)).

## Set it up

### Step 1 — Activate PLUS

1. Open **Settings** and tap the box under **Account**.
2. On iPhone, choose Plus Yearly or Plus Lifetime as an in-app purchase. On Android, enter a license key, or use the QR import from RcloneView Desktop.

You should now see a **PLUS** badge in that box.

### Step 2 — Add the NAS

1. On **Home**, open the **Add a cloud** picker. It lists the app's 68 clouds; type `WebDAV` or `SFTP` in the search box.
2. Enter a **Remote name** you will recognise, such as `My NAS`.
3. For WebDAV, fill in **Url** with `https://`, the NAS name and the port, for example `https://nas.example.com:5006`, then **User** and **Pass**.
4. For SFTP, enter the NAS address in rclone's `host` field, for example `192.168.1.20`, then `user`, `port` and `pass` ([rclone SFTP](https://rclone.org/sftp/)).
5. Tap **Save and verify**.

<img src="/support/images/en/captures/ios/add-cloud-webdav-form-ios-dark-01.png" alt="RcloneView Mobile Add WebDAV form filled in with Remote name My NAS, an example Url and User demo, the Pass field still empty, and the Save and verify button at the bottom" class="img-phone img-center" />

You should now see the NAS on **Home** under "My clouds".

If RcloneView Desktop already knows your NAS, you can skip the typing. Click **Send to Mobile** there, scan the QR with the phone and enter the 6-digit PIN before the code expires after 60 seconds.

### Step 3 — Tap the video

1. Open the NAS and go to the folder, for example `Videos`.
2. Tap a file. MP4, MOV, M4V, MKV, AVI, WebM, TS, M2TS, WMV, FLV and 3GP are supported.

You should now see the picture with the file's folder and size below it.

<img src="/support/images/en/captures/ios/video-player-ios-dark-01.png" alt="RcloneView Mobile playing the drone video Autumn bog from above.mkv from the Videos folder of a remote named Home NAS WebDAV, with a seek bar, speed 1.0x, Subtitles, Audio, lock and full screen buttons" class="img-phone img-center" />

The screenshot uses a demo server. The controls below the picture:

- **Speed**: the button reading `1.0×`.
- **Subtitles**: use a subtitle file with the video.
- **Audio**: switch track when the file has more than one language.
- **Lock controls** and **Full screen**: the last two buttons.

Close a film halfway and tap it again later: the app offers "Resume from" with the time, or "Start over".

### Step 4 — Decide what happens on mobile data

1. Open **Settings** and scroll to **Streaming**.
2. Turn on **Play only on Wi-Fi** to block video over your data plan. While it is off, the app asks before playing over mobile data.
3. Leave **Auto-play next item** on for a series, or turn it off to stop after each file.

<img src="/support/images/en/captures/ios/settings-ios-dark-01.png" alt="RcloneView Mobile Settings with the Streaming section showing Play only on Wi-Fi off, Auto-play next item on, and Clear resume history" class="img-phone img-center" />

You should now have the playback rules you want before you leave the house.

## Check that it worked

1. Play a video for a minute, then drag the seek bar to the middle. Playback should continue from there.
2. Leave the video and open it again. "Resume from" should show the time you stopped.
3. Look at **Download location** (**Files app > RcloneView** on iPhone, Download/RcloneView on Android). The film should not be there: streamed media stays in memory only.

**Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Watch away from home

An address like `192.168.1.20` exists only inside your home network. To play from elsewhere, the NAS needs an address reachable from outside. Synology's [external access guide](https://kb.synology.com/en-us/DSM/tutorial/Quick_Start_External_Access) covers a DDNS host name, port forwarding and the security settings that belong with them. Use WebDAV over HTTPS or SFTP for this, not plain HTTP, and enter that host name when you add the NAS. Your home connection's upload speed then limits what plays smoothly.

## iPhone and Android

| | iPhone | Android |
|---|---|---|
| Getting PLUS | In-app purchase | License key, or QR import from RcloneView Desktop |
| Where **Download** saves | Files app > RcloneView | Download/RcloneView |

On both, the picture stops when you leave the app and the audio goes on.

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| **Save and verify** fails on WebDAV with a correct password | The `https://` address is an IP, or the certificate is for another name; rclone checks both the certificate and the host name ([rclone docs](https://rclone.org/docs/#no-check-certificate)) | Use the host name on the certificate, or add the NAS over SFTP |
| "Streaming is a PLUS feature" | No PLUS license on this phone | Activate it (Step 1), or tap **Download and open** |
| "This format isn't supported" | The player can't handle that codec | Tap **Download and open in another app** |
| Video plays, but you can't jump ahead | The server doesn't report the file size | Add the same NAS over the other protocol |
| Works on the sofa, not on the train | Home-network address, or **Play only on Wi-Fi** is on | See "Watch away from home" and Step 4 |

## FAQ

**Does the video pass through your servers?** No. The phone connects straight to your NAS, with no middleman server and no account.

**Can I save a film for a flight?** Yes. Tap **Download** under the player or in the file's menu. That is Free and needs space on the phone; streaming itself keeps no offline copy.

## What's free and what needs PLUS

- Adding a NAS over WebDAV, SFTP or SMB: Free.
- Browsing, **Download** and opening the file in another app: Free.
- Streaming video, music and photos: PLUS.

On iPhone, PLUS is an in-app purchase. On Android, activate it with a license key, or QR import from RcloneView Desktop. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

The same NAS remote also plays your music: [Play FLAC from Dropbox or Your NAS on Your Phone](https://rcloneview.com/support/blog/play-flac-from-dropbox-on-phone-cloud-music-player-rcloneview) covers albums and lock-screen controls. If you use RcloneView Desktop, one QR imports all its remotes to the phone, and one PLUS license covers both apps.

**Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sources:** [Synology: WebDAV Server](https://kb.synology.com/en-us/DSM/help/WebDAVServer/webdav_server) · [Synology: SFTP](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_ftp_sftp) · [Synology: External Access](https://kb.synology.com/en-us/DSM/tutorial/Quick_Start_External_Access) · [rclone: SFTP](https://rclone.org/sftp/)

---

**Related Guides:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [Play FLAC from Dropbox or Your NAS on Your Phone](https://rcloneview.com/support/blog/play-flac-from-dropbox-on-phone-cloud-music-player-rcloneview)
- [Upload Photos and Files from Your Phone to a NAS or S3 Bucket](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [rclone Mount for Plex and Jellyfin Without Stuttering](https://rcloneview.com/support/blog/media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview)

<CloudSupportGrid />
