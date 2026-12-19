---
slug: icloud-missing-pcs-cookies-error-fix-rcloneview
title: "iCloud \"Missing PCS cookies from the request\" (HTTP 423) — Fix for rclone and RcloneView"
authors:
  - casey
description: "Fix iCloud \"Missing PCS cookies from the request\" (HTTP 423) in rclone and RcloneView: web access, Advanced Data Protection approval and a clean reconnect."
keywords:
  - 'iCloud "Missing PCS cookies from the request" (HTTP 423) - fix'
  - '"Missing PCS cookies from the request" rclone'
  - rclone iCloud HTTP error 423 Locked
  - rclone iclouddrive requestPCS error
  - iCloud Advanced Data Protection rclone
  - Access iCloud Data on the Web rclone
  - rclone config reconnect iCloud
  - iCloud Drive remote not working RcloneView
  - rclone iCloud trust_token cookies reset
tags:
  - RcloneView
  - troubleshooting
  - rclone
  - cli
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# iCloud "Missing PCS cookies from the request" (HTTP 423) — Fix for rclone and RcloneView

:::tip[Quick answer]

- Apple refused to hand rclone the extra keys it needs to read iCloud Drive. Turn on **Access iCloud Data on the Web**, approve the prompt on your iPhone, then run `rclone config reconnect` on the remote. If that fails, delete and recreate the remote.
- Up to five steps in RcloneView's **Terminal** tab, with your iPhone at hand. Apple setting changes can take hours to apply.
- Every step here is free. Scheduled runs (PLUS) and the RcloneView Email Relay (PLUS) are in the 14-day free trial.

:::

You finished `rclone config` for iCloud Drive, the 2FA code was accepted, and the remote appears in RcloneView. Then the first listing fails with `HTTP error 423 (423 Locked)` and `"errorReason":"Missing PCS cookies from the request"`. Some people see it even though they're sure Advanced Data Protection is off. Here's what the message means and how to clear it.

<!-- truncate -->

## What "Missing PCS cookies from the request" means

The 2FA sign-in gives rclone a session. Reading iCloud Drive files also needs PCS cookies from Apple. If you have Advanced Data Protection (ADP) on, rclone asks for these cookies after 2FA, and Apple may want you to approve that on a trusted device first. When the cookies never arrive, every request is answered with HTTP 423 "Locked". rclone's docs put it this way: the error, or a `requestPCS:` error, means "the ADP approval flow did not complete successfully" ([rclone: iCloud Drive troubleshooting](https://rclone.org/iclouddrive/#troubleshooting), as of December 2026).

Apple's side of it: with ADP on, access to your data through iCloud.com is disabled by default, and you have to turn it on ([Apple: iCloud data security overview](https://support.apple.com/en-us/102651), as of December 2026).

In RcloneView it appears when you open the iCloud Drive remote in an Explorer pane, or when a job that reads from it ends with **Errored** in Job History. In the **Terminal** tab, `rclone lsd icloud:` shows the full message.

Keep in mind that iCloud Drive is an experimental backend in rclone (Tier 4, [rclone support tiers](https://rclone.org/tiers/)). It may break or change when Apple changes its service, and RcloneView has no form for it: the remote is created with `rclone config`.

## Causes and fixes

| Cause | How to check | Fix |
|---|---|---|
| **Access iCloud Data on the Web** is off | iPhone: Settings > [your name] (Apple Account) > iCloud | Turn it on (Step 2) |
| ADP is on and the trusted-device approval was missed | The error came right after setup; no approval prompt was accepted on your iPhone or Mac | Reconnect and approve the prompt (Step 3) |
| The remote kept stale cookies or trust token | Steps 2 and 3 are done but the error stays | Delete and recreate the remote (Step 4) |
| Apple hasn't applied a changed setting yet | You changed web access or ADP within the last day | Wait, then repeat Step 3 or 4 (Step 5) |
| You're on an older rclone | `rclone version` in the Terminal; an old external rclone in **Rclone Connections** | Use the embedded rclone, or update the external one |

The ADP advice changed over time. In January 2025, rclone's author answered on the forum that ADP was not supported and had to be turned off ([rclone forum](https://forum.rclone.org/t/rclone-1-69-icloud-issue-http-error-423-missing-pcs-cookies-from-the-request/49494)). rclone's current docs say ADP is supported with the approval step. Try the approval path first; turning ADP off is the fallback.

## Fix it step by step

### Step 1 — Confirm it's the PCS error

1. In RcloneView, click the **Terminal** tab at the bottom.
2. Run `rclone listremotes` to see the remote's exact name.
3. Run `rclone lsd icloud:` (use your remote name).

You should now see either your iCloud Drive folders (nothing to fix) or the `423 Locked` / `Missing PCS cookies from the request` message. Any other error, such as a wrong password, belongs to [Fix iCloud Drive Sync Errors](https://rcloneview.com/support/blog/fix-icloud-drive-sync-errors-rcloneview). The [Terminal guide](https://rcloneview.com/support/howto/rcloneview-basic/using-terminal-in-rcloneview) covers the tab itself.

### Step 2 — Turn on web access to iCloud data

1. On your iPhone, open **Settings** and tap your name.
2. Tap **iCloud**.
3. Turn on **Access iCloud Data on the Web**.

You should now see the switch on. With ADP on, it is off by default, so check this even if you never touched it.

### Step 3 — Path A: reconnect and approve on your device

1. Keep your iPhone (or another trusted Apple device) unlocked next to you.
2. In the Terminal, run:

```
rclone config reconnect icloud:
```

3. Enter the 2FA code when rclone asks for `config_2fa`. Type `sms` instead if you want the code by text message.
4. If an approval prompt appears on the iPhone or Mac, approve it.
5. Run `rclone lsd icloud:` again.

You should now see your top-level iCloud Drive folders. If the 423 stays, go to Step 4.

### Step 4 — Path B: recreate the remote with a clean sign-in

rclone's docs say stale auth state can survive a reconnect. Clear the `cookies` and `trust_token` fields, or delete and recreate the remote. Recreating it is the simpler way:

1. On the **Remote** tab, open **Remote Manager** and delete the iCloud remote. Your files in iCloud are not touched.
2. In the Terminal, run `rclone config` and choose `n` for a new remote.
3. Use the **same name** as before (for example `icloud`), so saved jobs still find it.
4. At `Storage>`, type `iclouddrive`. Keep `service` at its default `drive`. Enter your Apple ID and your regular password (rclone does not accept app-specific passwords).
5. Enter the 2FA code, approve any prompt on your device, and confirm with `y`.

You should now see the remote in **Remote Manager** again, and `rclone lsd icloud:` lists your folders. The [iCloud Drive guide](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive) shows every prompt of `rclone config`.

If you try **New Remote** for this, RcloneView for macOS (1.7.7) shows the dialog below. iCloud Drive is set up in the Terminal instead.

<img src="/support/images/en/captures/macos/new-remote-icloud-drive-mac-dark-01.png" alt="RcloneView for macOS Add iCloud Drive dialog over the New Remote provider list, saying iclouddrive can only be added via the command-line interface, with Use CLI instead and Cancel buttons" class="img-large img-center" />

### Step 5 — Path C: give Apple time, or turn ADP off

1. If you just changed **Access iCloud Data on the Web** or ADP, wait. rclone's author reported that the change "may not take effect immediately", sometimes a few hours or a day, and suggested clearing the config and reconnecting until it works ([forum answer](https://forum.rclone.org/t/rclone-1-69-icloud-issue-http-error-423-missing-pcs-cookies-from-the-request/49494)).
2. If Path A and Path B keep failing with ADP on, you can turn ADP off on the iPhone (Settings > [your name] > iCloud > **Advanced Data Protection**) and repeat Step 4. ADP adds end-to-end encryption to more of your iCloud data ([Apple](https://support.apple.com/en-us/102651)), so decide whether you want that trade-off before you change it.

A user on the rclone forum reported the same 423 with ADP already off and web access on ([thread](https://forum.rclone.org/t/missing-pcs-cookies-from-the-request-even-with-adp-disabled-prior-to-ever-using-rclone/52868)). In that case, Steps 4 and 5 (clean remote, then time) are the ones left to try.

## Confirm it's fixed

1. In the Terminal, `rclone lsd icloud:` lists your folders with no 423.
2. Open the iCloud remote in an Explorer pane and open two or three folders.
3. Run the job that failed. Open **Job Manager**, click the **History** icon next to it, and check the new run shows **Completed**.

<RvCta title="Reconnect iCloud Drive without leaving the app" subtitle="RcloneView runs rclone config reconnect in its own Terminal, and its Explorer and Job History show right away whether iCloud Drive answers again." bullets={["Built-in Terminal runs the bundled rclone", "Job History marks failed runs Errored", "Scheduled jobs with email alerts (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Prevent it next time

- **Leave web access on.** Turning **Access iCloud Data on the Web** off later can bring the error back.
- **Expect a monthly re-sign-in.** [rclone's docs](https://rclone.org/iclouddrive/) say the iCloud trust token is valid for 30 days (as of December 2026); after that, run `rclone config reconnect icloud:` again.
- **Preview first.** A free **Dry run** of the job lists files from iCloud before anything is copied, so a broken sign-in shows up before the real run.
- **Find out the same day.** Email notifications through your own SMTP server are free. The RcloneView Email Relay (PLUS — included in the 14-day free trial) sends them without an SMTP server. If the job runs at night with Job Scheduling (PLUS), the email tells you the iCloud remote needs attention before the next run.

## Still stuck?

1. Open Settings → **Embedded Rclone** and turn on **Enable rclone Logging**.
2. Set **Log level** to DEBUG and click **Restart Embedded Rclone**.
3. Run `rclone lsd icloud:` or the failing job again.
4. Click **Open log folder**, then send the log (with your Apple ID removed) to rcloneview@bdrive.com or post it on the [RcloneView forum](https://forum.rcloneview.com).

## FAQ

**Is my iCloud data at risk when I delete the remote?** No. Deleting a remote in Remote Manager removes the connection settings only.

**Does this also apply to iCloud Photos?** In RcloneView, iCloud Photos is a separate, read-only Beta remote. This post covers the `iclouddrive` remote for iCloud Drive.

**Can I use an app-specific password to avoid this?** No. rclone's docs say only your regular Apple ID password with 2FA works.

## What's free and what needs PLUS

- The Terminal tab, Remote Manager and the remote reconnect: Free.
- Dry Run, Job History and rclone logging: Free.
- Email notifications with your own SMTP server: Free. RcloneView Email Relay: PLUS.
- Job Scheduling: PLUS.

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

With iCloud Drive answering again, pick up the task you started, for example copying it out with [Migrate iCloud Drive to Google Drive](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview).

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [rclone: iCloud Drive](https://rclone.org/iclouddrive/) · [Apple: iCloud data security overview](https://support.apple.com/en-us/102651) · [rclone forum: HTTP error 423 "Missing PCS cookies from the request"](https://forum.rclone.org/t/rclone-1-69-icloud-issue-http-error-423-missing-pcs-cookies-from-the-request/49494)

---

**Related Guides:**

- [iCloud Drive (connect using the CLI)](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)
- [Using the Terminal in RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/using-terminal-in-rcloneview)
- [Migrate iCloud Drive to Google Drive](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview)
- [Email SMTP Job Notifications](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [Preview a Sync with Dry Run Before You Transfer](https://rcloneview.com/support/blog/dry-run-preview-sync-before-transfer-rcloneview)

<CloudSupportGrid />
