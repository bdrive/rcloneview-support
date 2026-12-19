---
slug: icloud-drive-on-windows-or-linux-copy-files-out-rcloneview
title: "iCloud Storage Full on Windows or Linux? Copy iCloud Drive Files to Another Cloud — OneDrive or Google Drive"
authors:
  - morgan
description: "iCloud storage full and you work on Windows or Linux? Copy iCloud Drive files to OneDrive or Google Drive with RcloneView, check them, then free up iCloud."
keywords:
  - iCloud storage full on Windows or Linux copy iCloud Drive files to another cloud
  - copy iCloud Drive to OneDrive
  - copy iCloud Drive to Google Drive
  - iCloud Drive on Linux
  - iCloud Drive Windows without iCloud for Windows
  - rclone iclouddrive remote
  - free up iCloud storage without buying more
  - move files out of iCloud Drive
  - iCloud Drive rclone 2FA setup
tags:
  - RcloneView
  - cloud-migration
  - onedrive
  - google-drive
  - windows
  - linux
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# iCloud Storage Full on Windows or Linux? Copy iCloud Drive Files to Another Cloud — OneDrive or Google Drive

:::tip[Quick answer]

- Connect iCloud Drive once from RcloneView's **Terminal** tab (Apple ID password + 2FA code), add OneDrive or Google Drive with a browser sign-in, then run a **Copy** job from iCloud Drive to the new cloud.
- Seven steps, about 15 minutes of setup plus the copy itself. You need your iPhone nearby for the 2FA code; rclone's iCloud Drive backend is experimental.
- Connecting clouds, Copy, Dry Run, Folder Compare and Job History are free. Re-running the copy automatically every week needs Job Scheduling (PLUS), included in the 14-day free trial.

:::

Your iPhone says iCloud storage is full. You already have room in OneDrive or Google Drive and would rather not buy a bigger iCloud plan. But your computer runs Windows or Linux, with no drag-and-drop between iCloud Drive and another cloud. This guide moves the files from that computer and checks them before you delete anything in iCloud.

<!-- truncate -->

## Before you start

- **Your Apple ID password and an iPhone, iPad or Mac signed in to it.** rclone signs in with your regular Apple ID password plus a 2FA code. It does not accept app-specific passwords ([rclone iCloud Drive docs](https://rclone.org/iclouddrive/), as of December 2026).
- **"Access iCloud Data on the Web" turned on.** On the iPhone, open Settings > [your name] (Apple Account) > iCloud and check **Access iCloud Data on the Web**. If you use Advanced Data Protection, read the note in Step 2.
- **A OneDrive or Google Drive account with enough free space** for what you're moving.
- **RcloneView 1.7 or later** on Windows (x64) or Linux (x86_64 or ARM64). On Linux, RcloneView needs a desktop session (X11 or Wayland) and GTK+ 3.
- **An idea of what to move.** In our example, a family's `Scans` and `Kids School` folders take 140 GB of a 200 GB plan, and they go to OneDrive.

:::caution iCloud Drive is an experimental rclone backend
rclone lists iCloud Drive in Tier 4, "experimental" ([rclone support tiers](https://rclone.org/tiers/), as of December 2026): it may break or change when Apple changes its service. Verify the copy (Step 7) before deleting anything. The backend needs rclone v1.69 or later; RcloneView bundles a newer one.
:::

## Step 1 — Open the Terminal tab

Apple's sign-in asks for a 2FA code during setup, so the iCloud Drive remote is created with `rclone config` rather than a form ([iCloud Drive guide](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)). RcloneView's built-in Terminal runs it; no separate rclone install.

1. Start RcloneView.
2. Click the **Terminal** tab at the bottom of the window.

You should now see a command prompt inside RcloneView. Typing `rclone` and a space lists the available commands.

<img src="/support/images/en/howto/rcloneview-basic/terminal/terminal-bottom.png" alt="RcloneView window with the Terminal tab selected in the bottom panel" class="img-large img-center" />

## Step 2 — Create the iCloud Drive remote

1. In the Terminal, type `rclone config` and press Enter.
2. Type `n` for **New remote** and give it a short name, for example `icloud`.
3. At `Storage>`, type `iclouddrive`.
4. If rclone asks for `service`, press Enter to keep the default `drive` (iCloud Drive).
5. At `apple_id>`, enter your Apple ID email. Choose `y` to type your own password and enter it twice.
6. At `Edit advanced config?`, answer `n`.
7. At `config_2fa>`, enter the six-digit code your iPhone shows. You can type `sms` instead to get the code by text message.
8. Confirm with `y`, then `q` to leave the menu.

```
rclone config
n                 # New remote
name> icloud
Storage> iclouddrive
apple_id> you@icloud.com
config_2fa> 123456
```

Check it right away:

```
rclone lsd icloud:
```

You should now see your top-level iCloud Drive folders listed.

**Advanced Data Protection on?** rclone's docs say ADP is supported, but Apple may ask you to approve the sign-in on a trusted device after the 2FA step. Approve it. If `rclone lsd` fails with "Missing PCS cookies from the request", that approval didn't complete: turn on **Access iCloud Data on the Web**, approve the prompt, and run `rclone config reconnect icloud:`.

## Step 3 — Check the remote in RcloneView

1. On the **Remote** tab, click **Remote Manager**.
2. Look for the `icloud` remote in the list.

You should now see it next to your other remotes. Open it in an Explorer pane like any other cloud and browse a folder or two.

<img src="/support/images/en/howto/Remote Storage Connection Settings/Connect using CLI/add-icloud-verify-step2.png" alt="RcloneView Remote Manager listing the iCloud Drive remote created with rclone config" class="img-large img-center" />

## Step 4 — Add OneDrive or Google Drive

1. Click **+ New Remote**.
2. On the **Provider** tab, pick **Microsoft OneDrive** or **Google Drive**.
3. Enter a name (for example `onedrive`), skip **Options**, and click **Save**.
4. Sign in to your account in the browser window that opens and allow access.

You should now see the new remote's folders in an Explorer pane. See [Auto Login (OneDrive, Box …)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) for the full flow.

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-01.png" alt="RcloneView New Remote dialog on Windows listing cloud providers with the category tabs all, personal, s3_compatible, servers, virtual and business" class="img-large img-center" />

For Google Drive, RcloneView shows a notice when the remote uses rclone's shared client ID. For a large move, follow [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) first.

## Step 5 — Set up a Copy job, not a Sync

Use **Copy** for this move. Copy only adds files to the destination. A one-way Sync makes the destination match the source, so it deletes destination files that aren't in iCloud.

The **Sync** dialog warns about this on its first step:

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="RcloneView Sync dialog on Windows at the Configure Storage step, with a Google Drive source, a MEGA alias destination and the warning that a sync may delete existing data in the destination folder" class="img-large img-center" />

1. Open `icloud:` in the left Explorer pane and the destination folder (for example `onedrive:iCloud-Archive`) in the right pane.
2. On the **Home** tab, click **Copy**.
3. In **Configure Storage**, check the source and destination folders and enter a **Job Name** such as `icloud-to-onedrive` (letters, numbers, `-` and `_` only).
4. Want a second copy in Google Drive as well? Click **Add Destination** and pick a Google Drive folder. This 1:N copy is free.
5. Leave **Advanced Settings** at the defaults. In **Filtering Settings**, you can skip big video files with **Max file size** if they're going somewhere else.

You should now see both folders filled in on the **Configure Storage** step.

## Step 6 — Preview with Dry Run, then run

1. Click **Dry run**. RcloneView lists what would be copied without moving anything.
2. Click **See details** and check the list: the right folders, nothing unexpected.
3. Click **Run** in the preview. It runs exactly the job you previewed.
4. Click **Save to Jobs** if you want to run it again later from **Job Manager**.

You should now see the copy progress in the **Transfer** tab at the bottom. Every file passes through your computer on the way, so keep it awake and online until the job ends.

<RvCta title="Move iCloud Drive files from a Windows PC" subtitle="RcloneView runs the iCloud Drive sign-in in its own Terminal, then copies, previews and checks the files in a window instead of rclone commands." bullets={["Built-in Terminal for rclone config", "Dry Run preview before any copy", "Weekly re-run with Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Step 7 — Check that it worked

Don't delete anything in iCloud until all three checks pass.

1. **Job History**: open **Job Manager**, click the **History** icon next to `icloud-to-onedrive`, and check the run's **Status** is **Completed** and the **Files** count looks right.
2. **Folder Compare**: open `icloud:Scans` on the left and `onedrive:iCloud-Archive/Scans` on the right, then click **Compare** on the **Home** tab. Turn on **Show left-only files** and **Show different files**. An empty list means everything arrived. If files appear, select them and click **Copy →**.
3. **Spot check**: open a few files in OneDrive's web app, especially large PDFs and the newest files.

Then free the space: delete the moved folders from iCloud Drive on your iPhone (Files app) or at iCloud.com.

## Go further

New files keep landing in iCloud Drive from the iPhone. Turn on Job Scheduling (PLUS — included in the 14-day free trial) in the saved job's **Scheduling** step: **Simple** mode with **Every week** re-runs the Copy, which copies only new or changed files. RcloneView must be open at that time. For an email after each run without an SMTP server, add the RcloneView Email Relay (PLUS); with your own SMTP server, email notifications are free.

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| `Missing PCS cookies from the request` (HTTP 423) | Advanced Data Protection approval didn't complete, or web access is off | Turn on **Access iCloud Data on the Web**, approve the prompt on your iPhone, run `rclone config reconnect icloud:` |
| `rclone config` doesn't list `iclouddrive` | RcloneView is connected to an external rclone older than v1.69 | Update that rclone, or switch back to the embedded rclone in Settings tab → **Rclone Connections** |
| Sign-in fails although the password is right | An app-specific password was used | Use your regular Apple ID password plus the 2FA code |
| The remote stopped working weeks later | The trust token is valid for 30 days, per [rclone's docs](https://rclone.org/iclouddrive/) (as of December 2026) | Run `rclone config reconnect icloud:` in the Terminal and enter a new 2FA code |
| "Google Drive daily upload limit reached" | Google's 750 GB per day upload limit ([Google](https://support.google.com/a/answer/172541), as of December 2026) | Run the job again the next day. Files already copied are skipped |

For more iCloud Drive errors, see [Fix iCloud Drive Sync Errors](https://rcloneview.com/support/blog/fix-icloud-drive-sync-errors-rcloneview).

## FAQ

**Can I do this on a Mac too?** Yes, the steps are the same in RcloneView for macOS.

**Will my iPhone photos come across?** Not through this remote. iCloud Drive and iCloud Photos are different services, and iCloud Photos is a separate, read-only Beta remote in RcloneView. See Next step for new photos.

## What's free and what needs PLUS

- New Remote, the Terminal tab and Remote Manager: Free.
- Copy jobs, 1:N destinations, Dry Run and Job History: Free.
- Folder Compare (basic): Free.
- Job Scheduling: PLUS.
- Email notifications with your own SMTP server: Free. RcloneView Email Relay: PLUS.

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

Once iCloud Drive files are out, the iPhone's new photos are what fills iCloud next. RcloneView Mobile can back them up straight to your own cloud: browse and transfer across 68 clouds is free; streaming, sync, photo backup and free up space are PLUS. **Get RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753). See [RcloneView Mobile: back up, stream and sync your phone](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [rclone: iCloud Drive](https://rclone.org/iclouddrive/) · [rclone: Support tiers](https://rclone.org/tiers/)

---

**Related Guides:**

- [iCloud Drive (connect using the CLI)](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)
- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [iCloud Storage Full? Back Up New iPhone Photos to Your Own Cloud Instead](https://rcloneview.com/support/blog/icloud-storage-full-back-up-new-iphone-photos-own-cloud-rcloneview)
- [Check and Verify Cloud File Integrity](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)
- [Email SMTP Job Notifications](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
