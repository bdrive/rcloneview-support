---
slug: play-flac-from-dropbox-on-phone-cloud-music-player-rcloneview
title: "Play FLAC from Dropbox or Your NAS on Your Phone Without Downloading — with RcloneView Mobile"
authors:
  - alex
description: "Play FLAC from Dropbox or your NAS on your phone without downloading: RcloneView Mobile streams music straight from the cloud, with lock-screen controls."
keywords:
  - Play FLAC from Dropbox or your NAS on your phone without downloading
  - stream FLAC from Dropbox on iPhone
  - stream FLAC from NAS on Android
  - cloud music player FLAC
  - play music from WebDAV on phone
  - Synology NAS music streaming app
  - RcloneView Mobile streaming
  - play lossless music from cloud storage
  - Dropbox music player app
tags:
  - RcloneView
  - mobile
  - dropbox
  - nas
  - webdav
  - media
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Play FLAC from Dropbox or Your NAS on Your Phone Without Downloading — with RcloneView Mobile

:::tip[Quick answer]

- RcloneView Mobile plays FLAC, MP3, M4A, AAC, OGG, Opus and WAV straight from Dropbox or your NAS (over WebDAV) with **Streaming** (PLUS). Nothing is saved to the phone, and playback keeps going on the lock screen.
- Four steps: activate PLUS, add Dropbox or the NAS, open the music folder, tap a track. Have your Dropbox login or the NAS address, user and password ready.
- Adding clouds and browsing them are Free. Streaming is PLUS: an in-app purchase on iPhone; on Android a license key, or QR import from RcloneView Desktop.

:::

Your ripped CDs sit as FLAC files in Dropbox or on a Synology at home, a few hundred gigabytes that will never fit on the phone. You want to pick an album on the train and play it, without downloading each file first and deleting it afterwards to win back space.

<!-- truncate -->

## Before you start

- An iPhone with iOS 15.0 or later, or an Android phone with Android 7.0 or later.
- **RcloneView: Photo Backup** (the store name of RcloneView Mobile) from Google Play or the App Store.
- A PLUS license: Streaming (PLUS) needs one, and the app has no in-app trial.
- For Dropbox: your Dropbox sign-in.
- For a NAS: a WebDAV address, user and password. On a Synology, that is the WebDAV Server package; its default HTTPS port is 5006 ([Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server), as of December 2026).
- Your music in folders by artist or album. The app has no search inside the cloud, so you will browse to the album.

## Set it up

### Step 1 — Activate PLUS

1. Open **Settings** in the app and go to License Management.
2. On iPhone, buy "Plus Yearly" or "Plus Lifetime" in the app. On Android, use **Register license** with your email and the 16-character key, or **Import QR from desktop** if RcloneView Desktop on your computer already has PLUS.

You should now see your license in the account area of **Settings** instead of "Using RcloneView for free".

### Step 2 — Add Dropbox or your NAS

1. On the onboarding screen tap **Add manually**, or open the **Add a cloud** picker from the **Home** tab later.
2. For Dropbox, pick it from the list or type `Dropbox` in the search box, then sign in. The login opens in a browser inside the app.
3. For the NAS, pick **WebDAV** under "Frequently used". Enter a **Remote name** such as `Home NAS`, the **Url** (for example `https://192.168.1.20:5006`, your NAS address and WebDAV port), the **User** and the **Pass**, then tap **Save and verify** ([rclone WebDAV](https://rclone.org/webdav/)).

You should now see the new remote under "My clouds" on the **Home** tab.

Already use Dropbox or the NAS in RcloneView Desktop? Choose **Import** instead: on the computer click **Send to Mobile**, then in the app tap **Start QR Scan** and enter the 6-digit PIN. The QR expires after 60 seconds, and a desktop PLUS license comes along with it.

### Step 3 — Open your music folder

1. On the **Home** tab, tap the remote.
2. Tap down to the album folder, for example `Music` › `Artist` › `Album`. Switch between list and grid, and sort by **Name** to keep track order.

You should now see the album's `.flac` files with their sizes.

<img src="/support/images/en/captures/ios/file-browser-nas-root-ios-dark-01.png" alt="RcloneView Mobile file browser at the root of a WebDAV NAS remote named Home NAS WebDAV, listing five folders: Documents, Encrypted, Music, Photos and Videos" class="img-phone img-center" />

The remote in the screenshot is a demo WebDAV server named Home NAS WebDAV; your list shows your own NAS or Dropbox folders.

### Step 4 — Tap a track and play

1. Tap the first FLAC file. Playback starts while rclone fetches the file from the cloud; nothing is written to your phone's storage.
2. Use **Next track**, **Shuffle**, or **Repeat** (all or one) to play the rest of the folder.
3. Lock the phone. Audio keeps playing, and the lock-screen / Now Playing controls pause and skip.

You should now hear the album and see the track on the lock screen.

**Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Set streaming for mobile data

1. Open **Settings** and scroll to **Streaming**.
2. Turn on **Play only on Wi-Fi** if a FLAC album over mobile data would eat your plan. Leave it off and the app shows a cellular data warning instead.
3. Keep **Auto-play next item** on so the folder plays through.
4. **Clear resume history** removes the saved playback positions.

You should now see the three Streaming options with your choices.

<img src="/support/images/en/captures/ios/settings-ios-dark-01.png" alt="RcloneView Mobile Settings screen with a PLUS Lifetime License in the account area, Appearance, Language, Clear cache 0 B, Download location Files app > RcloneView, and the Streaming section with Play only on Wi-Fi off, Auto-play next item on and Clear resume history" class="img-phone img-center" />

FLAC files are larger than MP3, so a lossless album uses more data per minute. On a NAS reached by a home address such as `192.168.1.20`, streaming works on your home Wi-Fi only.

## Check that it worked

1. Play a full track, then skip to the next with **Next track**.
2. Lock the phone and pause from the lock screen, then resume.
3. Play a second album from another folder to confirm the whole library is reachable.

## iPhone and Android

| | iPhone | Android |
|---|---|---|
| Getting PLUS | In-app purchase, license key, or QR import | License key, or QR import from RcloneView Desktop (no in-app purchase) |
| Background audio | Keeps playing with lock-screen controls | Keeps playing with lock-screen controls |
| Where **Download** saves a file | Files app > RcloneView | Download/RcloneView |

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| "Streaming is a PLUS feature" | No PLUS license on this phone | Activate PLUS (Step 1), or use **Download and open** |
| "This format isn't supported" | The file's codec isn't one the player handles | Tap **Download and open in another app** |
| The NAS won't open away from home | The WebDAV **Url** is a home-network address | Play from the NAS on home Wi-Fi, or keep travel albums in Dropbox |
| Dropbox asks you to log in again | The sign-in expired | Tap **Re-authenticate** on the remote |
| Nothing plays on mobile data | **Play only on Wi-Fi** is on | Turn it off in **Settings** › **Streaming** |

## FAQ

**Can I listen offline on a flight?** Streaming does not cache files for offline use. Before you leave, open each file's ⋯ menu and tap **Download**, which saves a copy to the phone (Free).

**Does the app read my files from a Bdrive server?** No. The app talks to Dropbox or your NAS directly; there is no middleman server and no account.

**Can I stream video from the same NAS?** Yes. Streaming (PLUS) also plays MP4, MKV, MOV and other video formats, and shows photos without downloading them.

## What's free and what needs PLUS

- Adding Dropbox or a NAS, and QR import from desktop: Free.
- Browsing folders, **Download**, the **Transfers** tab: Free.
- Streaming music, video and photos: PLUS.

iPhone: buy PLUS as an in-app purchase. Android: activate with a license key, or QR import from RcloneView Desktop. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

Once the albums play, the same app can back up your camera roll to the NAS with Media Backup (PLUS): [Back Up Android Photos to a Synology NAS Automatically](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview). Already have your remotes in RcloneView Desktop? One QR imports all of them, and one PLUS license covers both apps.

**Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sources:** [rclone WebDAV](https://rclone.org/webdav/) · [rclone Dropbox](https://rclone.org/dropbox/) · [Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server)

---

**Related Guides:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [RcloneView Mobile: back up, stream and sync your phone with your own cloud](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Back Up Android Photos to a Synology NAS Automatically (No Synology Photos Needed)](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)
- [rclone Mount for Plex and Jellyfin Without Stuttering: The Media Streaming Mount](https://rcloneview.com/support/blog/media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview)

<CloudSupportGrid />
