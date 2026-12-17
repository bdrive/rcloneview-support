---
slug: onedrive-config-403-forbidden-failed-to-query-drives-rcloneview
title: "OneDrive \"403 Forbidden\" / \"Failed to query available drives\" when adding an account — Fix the Missing Drive ID"
authors:
  - jay
description: "Fix OneDrive \"403 Forbidden\" / \"Failed to query available drives\" when adding a personal account in RcloneView or rclone: add drive_id and drive_type."
keywords:
  - 'OneDrive "403 Forbidden" / "Failed to query available drives" when adding an account'
  - rclone onedrive Failed to query available drives 403
  - rclone config onedrive 403 Forbidden personal account
  - OneDrive me/drives accessDenied rclone
  - rclone onedrive drive_id drive_type personal
  - find OneDrive drive ID Graph Explorer
  - OneDrive Database Is Read Only serviceReadOnly rclone
  - RcloneView add OneDrive remote error
  - update embedded rclone RcloneView
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - rclone
  - microsoft-365
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# OneDrive "403 Forbidden" / "Failed to query available drives" when adding an account — Fix the Missing Drive ID

:::tip[Quick answer]

- The sign-in worked; the step after it failed. rclone asks Microsoft for the list of your drives, Microsoft answers 403 for some personal accounts, and the remote is left without a `drive_id`.
- Fix: look up your drive ID once in Microsoft Graph Explorer and add two lines (`drive_id`, `drive_type = personal`) to the remote. About 10 minutes, no rclone prompts. Updating the embedded rclone is a second option to try.
- Adding and editing remotes, browsing and manual Copy jobs are Free. Scheduling the backup afterwards is Job Scheduling (PLUS).

:::

You use OneDrive for personal files and a work account for everything else, and you want both in one window so you can move files between them without downloading. You add the personal OneDrive, Microsoft's sign-in page says you're done, and then the remote setup stops with `Failed to query available drives: HTTP error 403 (403 Forbidden)`. Your files are fine and your password is fine. One API call is being refused, and you can work around it.

<!-- truncate -->

## What "Failed to query available drives" means

When you add a OneDrive remote, rclone runs two stages. First it opens Microsoft's OAuth sign-in in your browser and stores the token it gets back. Then it calls Microsoft Graph to list the drives your account can reach (`/me/drives`), so it can save the right `drive_id` and `drive_type` into the remote. The 403 comes from that second call.

In August 2026 several users on the rclone forum [reported this error](https://forum.rclone.org/t/onedrive-config-403-forbidden/54161) when they created a OneDrive **personal** remote, while OneDrive for Business remotes still worked. Another user [reported the same 403](https://forum.rclone.org/t/onedrive-wizard-fails-to-fetch-me-drives-for-some-accounts/54170) with the body `"message":"Database Is Read Only"` and `"code":"serviceReadOnly"`, and found that `/me/drives` failed while `/me/drive` (your own drive) worked in Graph Explorer. The rclone maintainer wrote that Microsoft appears to have changed something. A change to rclone's OneDrive setup was merged in that thread.

A user in the same thread reported that the failed setup still left a remote with a valid token, and that adding `drive_id` and `drive_type = personal` by hand made it work. That is the fix below.

The full message usually looks like this:

```
Failed to query available drives: HTTP error 403 (403 Forbidden) returned body: "{"error":{"code":"accessDenied","message":"Access denied", ...}}"
```

## Causes and fixes

| Cause | How to check | Fix |
|---|---|---|
| Microsoft refuses the drive list (`/me/drives`) for your personal account | The error appears right after a successful browser sign-in; the account opens fine at onedrive.com | Add `drive_id` and `drive_type` to the remote (Steps 2–4) |
| Same refusal, reported as `Database Is Read Only` / `serviceReadOnly` | The 403 body contains `serviceReadOnly` | Same fix: the drive ID from `/me/drive` works |
| The setup stopped before saving anything | In Remote Manager, no card has the remote name you typed | Update the embedded rclone and add the remote again (Step 5) |
| You expected your own client ID to help | You entered a `client_id` under **Show advanced options** and still get 403 | A forum user reported the same 403 with their own client ID. Use the drive ID fix instead |

## Fix it step by step

### Step 1 — Add the remote and confirm where it fails

1. In RcloneView, open the **Remote** tab and click **+ New Remote**, then choose **Microsoft OneDrive** (see [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)).
2. Enter a **Remote name**, for example `Personal OneDrive`. Leave the advanced fields empty.

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-01.png" alt="Add Microsoft OneDrive form with the remote name field, Launch CLI Terminal, Show advanced options, and the Cancel and Add Remote buttons" class="img-large img-center" />

3. Click **Add Remote** and sign in with your Microsoft account in the browser.

You should now see the 403 message after the browser says sign-in is complete. If the browser itself shows an error instead, this post is not your fix; see the FAQ.

### Step 2 — Check that the remote was saved

1. Open the **Remote** tab and click **Remote Manager**.
2. Look for a card with the name you typed.
3. Optional check in the **Terminal** tab at the bottom of the window:

```
rclone listremotes
rclone config show "Personal OneDrive"
```

You should now see the remote listed with `type = onedrive` and a `token` line, but no `drive_id`. If the remote is missing, go to Step 5.

### Step 3 — Look up your drive ID in Graph Explorer

1. Open Microsoft [Graph Explorer](https://developer.microsoft.com/en-us/graph/graph-explorer) and sign in with the same personal Microsoft account.
2. Set the request to `GET` and the URL to:

```
https://graph.microsoft.com/v1.0/me/drive
```

3. Click **Run query**. If Graph Explorer asks for permission to read your files, consent and run it again.
4. Copy the `id` value and note the `driveType` value from the response. As of December 2026, Microsoft's [Get Drive](https://learn.microsoft.com/en-us/graph/api/drive-get?view=graph-rest-1.0) reference documents `/me/drive` as the call that returns the signed-in user's OneDrive.

You should now have something like `"id": "a1b2c3d4e5f6a7b8"` and `"driveType": "personal"`.

### Step 4 — Add drive_id and drive_type to the remote

`drive_id` and `drive_type` are rclone OneDrive options ([rclone docs](https://rclone.org/onedrive/): `drive_type` is `personal`, `business` or `documentLibrary`). The forum users added them to `rclone.conf` directly.

1. In **Remote Manager**, open the menu with the tooltip "Back up or restore remotes" and choose **Where are my remotes saved?**. It shows the `rclone.conf` path and lets you copy it.
2. Quit RcloneView, so nothing writes to the file while you edit it.
3. Open `rclone.conf` in a text editor (TextEdit in plain-text mode, Notepad, or any code editor) and find your remote's section. Add two lines under it:

```
[Personal OneDrive]
type = onedrive
token = {...leave as it is...}
drive_id = a1b2c3d4e5f6a7b8
drive_type = personal
```

4. Save the file and start RcloneView again.

You should now see the remote open in an Explorer pane with your OneDrive folders, and the breadcrumb path bar shows the drive's free space.

### Step 5 — Path B: update the embedded rclone and add the remote again

Use this when no remote was saved, or when you'd rather not edit the file.

1. Check the rclone version in the footer at the bottom of the window.
2. On the **Settings** tab, click **Rclone Connections** and click **Self Update** next to **Embedded Rclone** (see [Manage Rclone Connections in RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/connection-manager)). The **Update Embedded Rclone** dialog shows **Latest stable version** and **Latest beta version**. Click **Install Stable \{version\}**.
3. Repeat Step 1.

You should now either finish the setup normally or get the same 403. A newer rclone may or may not change the result for your account, so treat this as one option to try, not a guaranteed fix. If you still get the 403, use Steps 3 and 4. On Linux, RcloneView cannot update the bundled rclone, only an rclone binary you own.

## Confirm it's fixed

1. Browse a few folders of the OneDrive remote, including one with many files.
2. Open your work remote in the second pane. On the **Home** tab, click **Copy**, choose a test folder on the work account as source and a folder on the personal OneDrive as destination, and run **Dry run**. The preview lists what would be copied; click **Run**.
3. Watch the **Transfer** tab. Once the job finishes, the **Completed at** column shows when it ended.

<RvCta title="Fix the remote once, then copy between accounts" subtitle="RcloneView keeps your personal and work OneDrive side by side and copies between them without downloading to your PC first." bullets={["Same rclone.conf as the rclone CLI", "Dry run preview before every copy", "Nightly runs with Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Prevent it next time

- **Keep a copy of the working remote.** Export it with **Export remotes to a file…**, part of Remote Import & Export (PLUS — included in the 14-day free trial; this feature also has its own 7-day trial). Turn on **Leave out passwords and tokens** only if you plan to share the file. If you add the remote on another PC later, import the file instead of running the setup again.
- **Preview before you copy.** Dry run is free; use it whenever you change a job's source or destination.
- **Schedule it.** Job Scheduling (PLUS) runs the copy every day from the **Scheduling** step of the job dialog. See [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).

## Still stuck?

Collect a log: **Settings** > **Embedded Rclone** > turn on **Enable rclone Logging**, set **Log level** to `DEBUG`, click **Restart Embedded Rclone**, add the remote again, then use **Open log folder** to find the file. Remove tokens and IDs before you post it on the [RcloneView forum](https://forum.rcloneview.com).

## FAQ

**Is this a OneDrive for Business problem too?** The forum testers could create Business remotes while personal ones failed. Business accounts have their own errors; see the "Need admin approval" post in Related Guides.

**Will my files be affected by editing rclone.conf?** No. The file only stores the connection. Your OneDrive content is not touched.

**The browser shows an error and never says sign-in is complete.** Then the token step failed, not the drive query. Check the account, then the [invalid_grant guide](https://rcloneview.com/support/blog/onedrive-invalid-grant-aadsts-token-revoked-fix-rcloneview).

## What's free and what needs PLUS

- New Remote, Remote Manager, **Where are my remotes saved?** and the Terminal: Free.
- Copy and Sync jobs run by hand, Dry run, Job History: Free.
- Job Scheduling: PLUS.
- Remote Import & Export: PLUS (7-day trial on FREE).
- PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

With both accounts connected, move your files between them: [Leaving a job? Copy your OneDrive work files to personal OneDrive](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview) walks through the job.

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [rclone forum: OneDrive config 403 Forbidden](https://forum.rclone.org/t/onedrive-config-403-forbidden/54161) · [rclone forum: OneDrive wizard fails to fetch me/drives](https://forum.rclone.org/t/onedrive-wizard-fails-to-fetch-me-drives-for-some-accounts/54170) · [rclone OneDrive docs](https://rclone.org/onedrive/) · [Microsoft Graph: Get Drive](https://learn.microsoft.com/en-us/graph/api/drive-get?view=graph-rest-1.0)

---

**Related Guides:**

- [Add and Manage Remote Storages in RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Leaving a Job? Copy Your OneDrive Work Files to Personal OneDrive](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview)
- ["Need admin approval" when connecting OneDrive for Business — Fix with Admin Consent or Your Own App](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)
- [Move Your rclone Remotes to a New PC: Import / Export Remotes](https://rcloneview.com/support/blog/move-rclone-remotes-to-a-new-pc-import-export-rcloneview)

<CloudSupportGrid />
