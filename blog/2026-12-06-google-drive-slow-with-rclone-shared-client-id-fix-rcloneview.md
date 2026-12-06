---
slug: google-drive-slow-with-rclone-shared-client-id-fix-rcloneview
title: "Google Drive Slow or 403 with rclone? Your Client ID Is Probably Why — Fix for Plex and Jellyfin"
authors:
  - tayson
description: "Google Drive slow or 403 with rclone under Plex or Jellyfin? Tell the two 403 causes apart, set your own client ID in RcloneView, and remount for streaming."
keywords:
  - Google Drive slow or 403 with rclone
  - rclone shared client ID slow
  - rclone Google Drive 403 rateLimitExceeded
  - userRateLimitExceeded Google Drive upload
  - Plex Google Drive rclone mount slow
  - Jellyfin Google Drive rclone 403
  - rclone own client_id Google Drive
  - RcloneView Media streaming mount
  - Google Drive 750 GB daily upload limit
  - RcloneView Google Drive client ID
tags:
  - RcloneView
  - google-drive
  - plex
  - mount
  - troubleshooting
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Google Drive Slow or 403 with rclone? Your Client ID Is Probably Why — Fix for Plex and Jellyfin

:::tip[Quick answer]

- If folder listings crawl or fail with 403 while Plex or Jellyfin scans a mounted Google Drive, the remote is almost certainly on rclone's shared client ID. Give it your own `client_id` and `client_secret`, sign in again, and remount.
- 5 steps, no terminal: one in the Google Cloud console, four in RcloneView 1.7 or later.
- A 403 that appears only during big uploads (`userRateLimitExceeded`, or the 750 GB/day limit) is a different limit; your own client ID does not lift it.
- The client ID notice, Edit Remote and mounting (including **Media streaming**) are Free. Auto mount (PLUS) brings the drive back after a reboot.

:::

Your movie library lives in Google Drive, mounted with rclone so Plex or Jellyfin can read it. Lately a library scan takes ages, posters load one by one, and the server log shows 403 errors. Before you tune cache settings, check which client ID that remote signs in with.

<!-- truncate -->

## Before you start

- RcloneView 1.7 or later on Windows, macOS or Linux, with your Google Drive remote already added.
- A Google account for the Google Cloud console. It does not need to own the Drive.
- Stop the Plex or Jellyfin scan while you work: the remote has to sign in to Google again, and you remount the library in Step 5.
- Windows mounts need WinFsp; Linux mounts need FUSE (fuse3 recommended).

## Step 1 — Find out which 403 you have

Google Drive returns 403 for two different limits. Google's [error reference](https://developers.google.com/workspace/drive/api/guides/handle-errors) (as of December 2026) separates them: `rateLimitExceeded` means the *project's* rate limit was reached, and `userRateLimitExceeded` means a *per-user* limit was reached.

| When it happens | Likely cause | Does your own client ID fix it? |
|---|---|---|
| Connecting, listing folders, a library scan, opening the mount | The remote uses rclone's shared client ID, so its "project" quota is shared by every rclone user who left `client_id` empty | Yes |
| Uploading a large batch of new media | `userRateLimitExceeded`, or Google's 750 GB per day upload limit for your account | No — wait and rerun |

To check the remote:

1. On the **Remote** tab, click **Remote Manager**, then click **Edit** on the Google Drive remote's card.
2. Look at the top of the dialog. A notice says that the remote uses rclone's shared client ID, which can be slow or return 403, with the link **How to create your own client ID**.

You should now know which case you are in. Notice present and problems during scans: continue with Step 2. No notice and errors only while uploading: skip to "When it fails".

The same notice appears in the **Add Google Drive** dialog when you create a Google Drive remote without a client ID:

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="RcloneView Add Google Drive dialog on Windows showing the notice that the remote uses rclone's shared client ID, the How to create your own client ID link, and the remote name Team Drive" class="img-large img-center" />

Why this matters now: rclone's [documentation](https://rclone.org/drive/#making-your-own-client-id) says the shared client ID is being retired, and on 26 November 2026 rclone's author [reported on the rclone forum](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) that Google will instead rate-limit it heavily from 1 April 2027. A media server that scans thousands of folders will feel that first.

## Step 2 — Create a client ID in the Google Cloud console

The full walkthrough with screenshots is our guide [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id). The short version, with the console's labels as of December 2026:

1. In the [Google Cloud console](https://console.cloud.google.com/), create a project and enable the **Google Drive API**.
2. Under **APIs & Services** › **Credentials**, click **Configure consent screen**, then **Get started**. Enter an **App name**, choose **External** under **Audience**, and click **Create**.
3. Under **Data Access**, click **Add or remove scopes** and add `https://www.googleapis.com/auth/docs`, `https://www.googleapis.com/auth/drive` and `https://www.googleapis.com/auth/drive.metadata.readonly`. Click **Save**.
4. Under **Audience**, add the Google account that owns the Drive as a test user.
5. Under **Clients**, create a client with the **Application type** **Desktop app**. Copy the **Client ID** and **Client secret** before you click **OK**: the secret cannot be viewed again.

You should now have both values saved somewhere private.

A media server runs unattended, so note the publishing status. [rclone's docs](https://rclone.org/drive/#making-your-own-client-id) say (as of December 2026) that an app left in **Testing** has its sign-in grants expire after a week. For a server that should keep reading for months, publish the app, or plan to sign in again weekly.

## Step 3 — Paste the client ID into the remote

1. Open **Remote Manager** and click **Edit** on the remote again.
2. Click **Show advanced options**.
3. Paste the client ID into **client_id** and the secret into **client_secret**.
4. Click **Save**.

You should now see the shared client ID notice disappear as soon as **client_id** has a value. RcloneView writes both values to your `rclone.conf`, so an rclone command line using the same config file picks them up too.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-client-id-entered.png" alt="Edit Google Drive dialog with client_id and client_secret filled in and the shared client ID notice gone" class="img-large img-center" />

## Step 4 — Sign in to Google again

A token issued to the shared client ID does not work with yours.

1. After **Save**, your browser opens Google's sign-in page. Choose the account you added as a test user.
2. Google warns that it hasn't verified the app; that is the app you created in Step 2. Click **Advanced**, then the link to continue to your app, and allow access.
3. Close the tab when rclone's success page appears.

You should now be able to open the remote in an Explorer pane and see your library folders. If the old remote still fails, click **+ New Remote** on the **Remote** tab, pick **Google Drive** from the provider list, enter a **Remote name**, open **Show advanced options**, paste the same two values, and click **Add Remote**. Then delete the old remote.

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-01.png" alt="RcloneView New Remote dialog on Windows with the provider list and its category tabs" class="img-large img-center" />

## Step 5 — Remount the library for streaming

1. On the **Remote** tab, click **Mount Manager**. If an old mount of this remote is running, unmount it first.
2. Click **New mount** and choose the remote and the library folder (for example `/Movies`) with **Browse**.
3. Choose the **Media streaming** card instead of **Standard**. It fills in cache and read-ahead values for Plex, Jellyfin and video players, mounts read-only, and sizes the maximum cache from your free disk space.
4. Check **Mount location**: a drive letter on Windows, a folder on macOS and Linux.
5. Click **Save and mount**.

You should now see the mount listed as **Mounted** in Mount Manager with a "Media streaming" tag. Point your Plex or Jellyfin library at that drive letter or folder.

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-01.png" alt="RcloneView Mount window on Windows with the Media streaming kind selected for Google Drive /Music, mount location drive M:, and the shared client ID banner still shown because the remote had no client_id yet" class="img-large img-center" />

*Windows screenshot, taken before the client ID was set: the mount gets drive letter M:. On macOS and Linux the mount location is a folder, not a drive letter, and macOS always uses nfsmount for Media streaming.*

## Check that it worked

1. Reopen **Edit** on the remote: no shared client ID notice.
2. Open the mount in your file manager and browse a few folders.
3. Start a library scan. Watch Mount Manager: the row should stay **Mounted**. An **Error** status shows rclone's reason with a **Remount** button.

<RvCta title="Fix the client ID, then stream" subtitle="RcloneView shows which Google Drive remotes still use rclone's shared client ID and mounts the fixed remote with streaming-ready cache values." bullets={["Notice on remotes with empty client_id", "Media streaming mount kind, free", "Auto mount at startup (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Go further

A media server reboots, and Plex finds an empty folder if the drive is not back. **Auto mount** (PLUS — included in the 14-day free trial) remounts the library when RcloneView starts; turn it on in the mount's settings, and Mount Manager marks a mount that should be up but isn't as **Disconnected**.

If you also copy new downloads into Drive on a routine, Batch Jobs (PLUS, with its own 7-day trial) include a "Media server automation (Plex/Jellyfin)" template.

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| `403 User Rate Limit Exceeded` while uploading | A per-user limit ([Google](https://developers.google.com/workspace/drive/api/guides/handle-errors)) | Lower **Number of file transfers** in the job's Advanced Settings and rerun later. See [Fix Google Drive 403 Errors](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview) |
| "Google Drive daily upload limit reached" | 750 GB per day per user ([Google](https://developers.google.com/workspace/drive/api/guides/limits), stated for Workspace users) | Rerun after 24 hours; RcloneView skips files already copied |
| Worked for a week, then sign-in errors | App in **Testing**: grants expire after a week | Sign in again, or publish the app |
| `redirect_uri_mismatch` in the browser | The client is not a **Desktop app** client | See [Fix redirect_uri_mismatch](https://rcloneview.com/support/blog/google-access-blocked-app-request-is-invalid-redirect-uri-rcloneview) |
| Playback stutters, cache disk fills | Cache too large for the disk | See [Fix VFS cache disk full errors](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview) |

## FAQ

**Can I use one client ID for several remotes?** Yes. Each remote must sign in again with it.

**Why not just add more cache?** Cache helps reading files you already opened. A scan lists folders through the API, and those requests count against the client ID's quota.

**Does Media streaming let Plex write files?** No. It mounts read-only. Use a **Standard** mount or a copy job for uploads.

## What's free and what needs PLUS

- Shared client ID notice, New Remote and Edit Remote: Free.
- Mount, including the **Media streaming** kind, and Mount Manager: Free.
- Auto mount: PLUS.
- Batch Jobs: PLUS, with a 7-day trial.

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

With the client ID set and the library mounted, tune playback: [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) covers Mount Manager and the tray menu.

Want the same library on your phone? RcloneView Mobile browses and transfers across 68 clouds for free, and adds streaming, sync, photo backup and free up space with PLUS: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753). See [RcloneView Mobile: back up, stream and sync with your own cloud](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) · [Google Drive API: Resolve errors](https://developers.google.com/workspace/drive/api/guides/handle-errors) · [Google Drive API: Usage limits](https://developers.google.com/workspace/drive/api/guides/limits) · [rclone forum: client ID announcement](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**Related Guides:**

- [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Create your own Google Drive client ID for rclone — step by step](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)
- [Fix Plex buffering with RcloneView](https://rcloneview.com/support/blog/plex-buffering-fix-rcloneview)
- [Fix VFS cache disk full errors](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview)

<CloudSupportGrid />
