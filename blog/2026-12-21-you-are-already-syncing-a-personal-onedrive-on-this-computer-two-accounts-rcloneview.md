---
slug: you-are-already-syncing-a-personal-onedrive-on-this-computer-two-accounts-rcloneview
title: "\"You are already syncing a personal OneDrive on this computer\" — Open a Second Personal OneDrive Anyway"
authors:
  - jay
description: "Fix \"You are already syncing a personal OneDrive on this computer\": add the second personal OneDrive to RcloneView as its own remote and mount it as a drive."
keywords:
  - '"You are already syncing a personal OneDrive on this computer" - open a second personal OneDrive anyway'
  - two personal OneDrive accounts on one PC
  - second personal OneDrive account Windows
  - OneDrive only one personal account
  - mount second OneDrive as drive letter
  - open two OneDrive accounts at the same time
  - rclone OneDrive mount Windows
  - RcloneView OneDrive mount
  - multiple Microsoft accounts OneDrive desktop
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - mount
  - windows
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# "You are already syncing a personal OneDrive on this computer" — Open a Second Personal OneDrive Anyway

:::tip[Quick answer]

- The OneDrive app accepts one personal Microsoft account per user. Leave it as it is, add the second personal account to RcloneView as its own OneDrive remote, and mount it to another drive letter.
- Two parts, about ten clicks: a browser sign-in for the second account, then a mount. You need the second account's password and a free drive letter. No terminal.
- Adding the remote and mounting it by hand are Free. Mounting it again by itself each time the app starts is Auto mount (PLUS).

:::

You have two personal Microsoft accounts: maybe an old Hotmail address with years of family photos and the Outlook.com account you use now. The OneDrive app already runs one of them. When you try to add the second, OneDrive stops you with "You are already syncing a personal OneDrive on this computer", and switching accounts means unlinking the first one.

<!-- truncate -->

## What "You are already syncing a personal OneDrive on this computer" means

The message appears in the OneDrive desktop app when you open **Settings** > **Account** > **Add an account** and sign in with a second personal Microsoft account. Nothing is broken. As of December 2026, Microsoft's [add an account](https://support.microsoft.com/en-gb/topic/6b5e7a12-2d19-4438-89f4-bc8f4ba74d23) page says you can have multiple work or school accounts "but only one Personal OneDrive account", on Windows and on Mac alike.

RcloneView does not change the OneDrive app or that limit. It talks to OneDrive through rclone's own OneDrive backend, so each account you add becomes a separate remote with its own sign-in. Two personal accounts are two remotes, side by side, and each one can be mounted as its own drive.

## Causes and fixes

| Cause | How to check | Fix |
|---|---|---|
| The OneDrive app already holds a personal account | OneDrive **Settings** > **Account** lists a personal account | Keep it. Add the second account to RcloneView and mount it (steps below) |
| You need both accounts in File Explorer at the same time | Switching Windows users or browser tabs all day | Mount the second account to its own drive letter, such as `O:` |
| You need the second account's files offline | You work on a laptop away from the internet | A mount fetches files on demand. Copy the folders you need to a local folder with a Sync job instead (see FAQ) |
| You only open the second account now and then | A few downloads a month | onedrive.com in a private browser window is enough; no setup needed |

## Fix it step by step

These steps follow our guides [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) and [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive). You need RcloneView 1.7 or later on Windows, macOS or Linux; the screenshots are from Windows.

### Step 1 — Sign the browser out of the first account

1. Open your default browser and go to onedrive.com.
2. If it shows the account the OneDrive app already uses, sign out.

You should now see the Microsoft sign-in page with no account filled in. This matters because RcloneView opens the sign-in in your default browser, and a browser that is still signed in may simply continue with the first account.

### Step 2 — Add the second personal account as a new remote

1. In RcloneView, open the **Remote** tab and click **New Remote**.
2. Choose **Microsoft OneDrive** from the provider list. The **personal** tab narrows the list.

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-01.png" alt="RcloneView New Remote provider list on Windows with the category tabs all, personal, s3_compatible, servers, virtual and business" class="img-large img-center" />

3. In **Remote name**, type a name that tells the accounts apart, for example `OneDrive-Family`. Leave **Show advanced options** closed.
4. Click **Add Remote**. Your browser opens Microsoft's sign-in page.
5. Sign in with the **second** personal account and accept the permissions.

You should now see `OneDrive-Family` open in an Explorer pane in RcloneView, showing the second account's folders. The first account in the OneDrive app is untouched.

### Step 3 — Mount the second account to a free drive letter

1. In the `OneDrive-Family` pane, open the folder you want as the drive's top level, or stay at the root for the whole account.
2. Click the **Mount folder** icon in the pane's toolbar. The mount window opens with the remote path filled in.
3. Pick the **Standard** card ("For opening and saving files, such as documents and photos").
4. Open **Mount location** and choose a letter that is not in use, for example `O:`. Letters already taken by local disks and other mounts are marked in the list.

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-02.png" alt="Mount location drop-down on Windows listing drive letters, with C: and D: as local drives and M: already used by a Google Drive mount" class="img-large img-center" />

5. In **Volume name**, type `OneDrive Family` so File Explorer shows a readable label.
6. Click **Save and mount**.

You should now see `O:` in File Explorer next to your regular OneDrive folder. On macOS and Linux, **Mount location** is a folder path instead of a letter; use **Browse** to pick an empty folder.

Keep **Cache mode** at its default, `writes`. Files you open are fetched from the cloud on demand, and files you save are written to a local cache first and then uploaded.

## Confirm it's fixed

1. Open the **Remote** tab and click **Mount Manager**.
2. Find the row for `OneDrive-Family`. Its **Status** should read **Mounted** and **Mount point** should show `O:`.

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Mount Manager on Windows with two rows marked Mounted: Google Drive:/Music on M: with a Media streaming tag, and Home NAS:/Family Photos on P:" class="img-large img-center" />

The screenshot shows two other remotes; your list shows `OneDrive-Family` on `O:`.

3. Open `O:` in File Explorer and open one photo or document. It should open after a short download.
4. Save a small test file into `O:`, then check onedrive.com while signed in to the second account. The file should appear there.

Both personal accounts are now open on the same computer: the first in the OneDrive app, the second as `O:`.

<RvCta title="Two personal OneDrives on one PC" subtitle="Add each Microsoft account as its own remote in RcloneView and mount the second one to a drive letter, without touching the OneDrive app." bullets={["OneDrive sign-in in your browser", "Manual mount on any free letter", "Auto mount at startup (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Prevent it next time

A manual mount is gone after a restart until you mount it again from **Mount Manager** or the tray icon. To make `O:` come back by itself, turn on **Auto mount** (PLUS — included in the 14-day free trial) for this mount:

1. In **Mount Manager**, open the ⋯ menu on the `OneDrive-Family` row and choose **Edit**.
2. Turn on **Auto mount** and click **Save**.

You should now see the row marked in the **Auto** column. If RcloneView starts and the mount is missing, Mount Manager marks it **Disconnected** ("Auto mount is on, but this is not mounted") so you can spot it. Turn on **Launch at login** in General settings so the app, and the mount with it, starts when you sign in to Windows.

## FAQ

**Does this sync the second account's files to my PC like the OneDrive app?** No. A mount is not offline sync: files stay in the cloud and download when you open them. For an offline copy of a few folders, create a one-way Sync job (Free) from `OneDrive-Family` to a local folder. Running that job on a timetable is Job Scheduling (PLUS).

**Can I add a third or fourth personal account?** Yes. Each account is one more remote with its own name and drive letter.

**Can I copy files between the two accounts?** Yes. Open both remotes in two panes and drag files across, or create a Copy job.

## Still stuck?

If the sign-in or the mount fails, collect a log:

1. Open **Settings** > **Embedded Rclone** and tick **Enable rclone Logging**.
2. Set **Log level** to **DEBUG**, then click **Restart Embedded Rclone**.
3. Repeat the step that failed.
4. Click **Open log folder** and send the newest log file to rcloneview@bdrive.com, or post the error lines on the [RcloneView forum](https://forum.rcloneview.com).

## What's free and what needs PLUS

- New Remote with OneDrive browser sign-in: Free.
- Manual mount, Mount Manager and the tray mount menu: Free.
- One-way Sync and Copy jobs, run by hand: Free.
- Auto mount on startup: PLUS.
- Job Scheduling: PLUS.

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

With both accounts open, you can move files from one into the other folder by folder. [Remote Manager](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager) shows how to rename or edit the remotes later.

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [Microsoft Support: How to add an account in Microsoft OneDrive](https://support.microsoft.com/en-gb/topic/6b5e7a12-2d19-4438-89f4-bc8f4ba74d23) · [rclone OneDrive backend](https://rclone.org/onedrive/)

---

**Related Guides:**

- [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [Move OneDrive Work Account Files to Your Personal OneDrive](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview)
- [Fix Auto Mount Not Working at Startup](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)
- [Make a Mounted Google Drive Feel Like Drive for Desktop: Cache Settings](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)

<CloudSupportGrid />
