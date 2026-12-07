---
slug: google-drive-token-has-been-expired-or-revoked-rcloneview
title: "Google Drive \"Token has been expired or revoked\" — Why Tokens Die After 7 Days and the Fix"
authors:
  - morgan
description: "Fix Google Drive \"Token has been expired or revoked\" in rclone and RcloneView: why a Testing OAuth app expires in 7 days, and how to publish and sign in again."
keywords:
  - 'Google Drive "Token has been expired or revoked" - why tokens die after 7 days and the fix'
  - '"Token has been expired or revoked" rclone'
  - rclone Google Drive token expires every 7 days
  - rclone invalid_grant Google Drive
  - Google OAuth app Testing publishing status
  - publish Google Cloud OAuth app for rclone
  - rclone config reconnect Google Drive
  - rclone own client ID token expired
  - Google Drive remote sign in again RcloneView
  - rclone Google Drive refresh token revoked
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - rclone
  - cloud-sync
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Google Drive "Token has been expired or revoked" — Why Tokens Die After 7 Days and the Fix

:::tip[Quick answer]

- If you made your own Google Drive client ID and left the OAuth app in **Testing**, Google expires its sign-in after 7 days. Publish the app in the Google Cloud console, then sign the remote in again.
- Five steps: check the remote, check the publishing status, publish (or accept a weekly re-sign-in), and sign in again from **Edit Remote**. No terminal needed.
- Signing in again, the client ID notice and email alerts through your own SMTP server are Free. Scheduled jobs (PLUS) and the RcloneView Email Relay (PLUS) are in the 14-day free trial.

:::

You followed the advice, created your own Google Drive client ID for rclone, and everything worked. A week later the nightly copy fails, `rclone lsd` errors out, and the log says `Token has been expired or revoked`. You did not change anything, so why did the token die, and how do you stop it happening every Monday?

<!-- truncate -->

## What "Token has been expired or revoked" means

rclone signs in to Google Drive with OAuth. Google hands it a short-lived access token and a long-lived refresh token, and rclone quietly swaps the refresh token for new access tokens. This error is Google's answer when that refresh token is no longer valid. rclone can't fix it on its own: the remote has to sign in again in a browser.

The 7-day pattern has one well-documented cause. Google's OAuth documentation says a project "with an OAuth consent screen configured for an external user type and a publishing status of 'Testing' is issued a refresh token expiring in 7 days" ([Google Identity: refresh token expiration](https://developers.google.com/identity/protocols/oauth2#expiration), as of December 2026). rclone's Drive docs put it plainly: in Testing "any grants will expire after a week" ([rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id)).

In RcloneView you see it as a job that ends with the status **Errored** in Job History, and as the Google message in the **Log** tab. The same remote also stops loading in the Explorer.

## Causes and fixes

| Cause | How to check | Fix |
|---|---|---|
| Your own client ID's OAuth app is **External** and still in **Testing** | Google Cloud console → **Audience** shows **Publishing status** Testing; the failure comes about a week after the last sign-in | Publish the app (Step 3), then sign in again (Step 5) |
| You removed the app's access in your Google Account | The app is no longer in your Google Account's list of third-party apps with access | Sign in again (Step 5) |
| The remote was not used for six months | Job History shows no successful run for months | Sign in again (Step 5) |
| More than 100 sign-ins for one Google account on one client ID | You signed the same account in on many PCs or remotes; Google drops the oldest token without warning | Sign in again on the machine that failed, and reuse one remote instead of creating new ones |
| A Google Workspace admin restricted the access | The browser sign-in stops with `admin_policy_enforced` | Ask the admin to allow the app; nothing on your side can override it |

The six-month and 100-token rules come from the same [Google page](https://developers.google.com/identity/protocols/oauth2#expiration); the admin case is reported in the rclone forum thread [GDrive: Token has been expired or revoked](https://forum.rclone.org/t/gdrive-token-has-been-expired-or-revoked/26080).

## Fix it step by step

### Step 1 — Check which client ID the remote uses

1. On the **Remote** tab, click **Remote Manager**.
2. Click **Edit** on the Google Drive remote's card (or click the **gear icon** of the Explorer pane that shows the remote). See [Edit Remote Settings](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager#edit-remote-settings).
3. Click **Show advanced options** and look at **client_id**.

You should now see one of two things. A notice that rclone's shared client ID can be slow or return 403, with the link **How to create your own client ID**, means `client_id` is empty. In that case the 7-day Testing rule is not your cause: work through the other rows of the table, then go to Step 5. If `client_id` holds a value ending in `.apps.googleusercontent.com`, continue with Step 2.

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="RcloneView Add Google Drive dialog on Windows in dark mode with the notice about rclone's shared client ID, the How to create your own client ID link, and the remote name Team Drive" class="img-large img-center" />

The same notice appears in **Add Google Drive** (above) and in **Edit Remote** whenever `client_id` is empty.

### Step 2 — Check the publishing status in Google Cloud

1. Open the [Google Cloud console](https://console.cloud.google.com/) and select the project that holds your client ID.
2. Click **Audience** in the left panel.

You should now see **Publishing status**. **Testing** with your account under **Test users** confirms the 7-day expiry. If the user type is **Internal** (Google Workspace), there is no publishing status and this cause does not apply.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-audience-add-test-users.png" alt="Google Cloud Audience page with Publishing status Testing, a greyed-out Publish app button, and the Add users panel with one test user" class="img-large img-center" />

### Step 3 — Path A: publish the app

1. On the **Audience** page, click **Publish app** and confirm.
2. If **Publish app** is greyed out ("To publish your app, you must complete your configuration on the Branding page"), open **Branding**, fill in the application home page, the privacy policy link and an authorized domain, save, and return to **Audience**.

You should now see **Publishing status** In production. For personal use under 100 users, Google app verification is usually not required; you see an "unverified app" warning at sign-in, which you can accept ([rclone's Drive docs](https://rclone.org/drive/#making-your-own-client-id)). The token you already have was issued in Testing, so sign in again in Step 5 to get one without the 7-day limit.

### Step 4 — Path B: stay in Testing and sign in weekly

If you can't fill in the Branding page, leave the app in **Testing** and repeat Step 5 about once a week. On the rclone forum, when the Branding checks blocked publishing, a user advised staying in Testing with your own account under **Test users** ([forum thread](https://forum.rclone.org/t/token-creation-replacement-failing-google-drive/54279)).

You should now know your schedule: Path A once, or Path B every week.

### Step 5 — Sign the remote in again

1. Open **Edit Remote** for the Google Drive remote again (Step 1).
2. Click **Save**. Your browser opens Google's sign-in page.
3. Sign in with the Google account that owns the Drive. If you chose **External**, it must be listed under **Test users**.
4. If Google shows the "unverified app" warning, click **Advanced**, then **Go to rclone (unsafe)** (Google shows your own app name here).
5. When the browser shows rclone's success page, close the tab and return to RcloneView.

You should now see the remote's folders load in the Explorer again. If the remote still fails, add a new Google Drive remote with the same client ID and secret, then delete the old one in **Remote Manager**, as the [own client ID guide](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) describes.

Prefer the command line? The **Terminal** tab runs rclone directly, so `rclone config reconnect gdrive:` (with your remote name) does the same re-sign-in ([rclone config reconnect](https://rclone.org/commands/rclone_config_reconnect/)).

## Confirm it's fixed

1. Open the remote in an Explorer pane and browse two or three folders.
2. Run the job that failed. In Job History, the new run should show **Completed**.
3. If you published in Step 3, the real test is next week: the job keeps running past day 7 without another sign-in.

<RvCta title="Sign Google Drive in again from a form" subtitle="RcloneView flags Google Drive remotes without their own client ID and re-runs the Google sign-in from Edit Remote, no rclone config prompts." bullets={["Notice on remotes with empty client_id", "Job History marks failed runs Errored", "Scheduled runs with email alerts (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Prevent it next time

- **Publish the app** (Step 3). It removes the weekly expiry at its source.
- **Get told the same day.** Email Notifications with your own SMTP server are free and send an email when a job finishes, so a failed run shows up in your inbox instead of a week later. No SMTP server? The RcloneView Email Relay (PLUS — included in the 14-day free trial) sends the email without one.
- **Run it on a schedule.** Job Scheduling (PLUS) runs the backup every night; emails for scheduled runs need it. Remote Control (PLUS) can post job status to Slack, Discord or Telegram instead.

On the shared client ID? rclone's author reported on November 26, 2026 that Google will keep rclone's built-in client ID but rate-limit it heavily from April 1, 2027 ([rclone forum](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)). Creating your own client ID, and publishing it, covers both problems.

## Still stuck?

Collect a log and ask for help:

1. Open Settings → **Embedded Rclone** and turn on **Enable rclone Logging**.
2. Set **Log level** to DEBUG.
3. Click **Restart Embedded Rclone**.
4. Run the failing job again.
5. Click **Open log folder** to find the file, and send it to rcloneview@bdrive.com or post it (with secrets removed) on the [RcloneView forum](https://forum.rcloneview.com).

## FAQ

**Is my encrypted data lost if the token died under a Crypt remote?** No. The Crypt remote wraps the Google Drive remote; once the Drive remote signs in again, the Crypt view works with the same passwords.

**Does the fix work with a Google Advanced Protection account?** Maybe not. A user on the rclone forum reported that Advanced Protection blocked an unverified client ID with `Error 400: policy_enforced` in both Testing and production ([report](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005)).

## What's free and what needs PLUS

- Edit Remote, signing in again and the shared client ID notice: Free.
- Job History, the Log tab and the Terminal tab: Free.
- Email Notifications with your own SMTP server: Free. RcloneView Email Relay: PLUS.
- Job Scheduling and Remote Control (Slack, Discord, Telegram): PLUS.

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

If you have not created your own client ID yet, or want to redo it as a published app, follow [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) step by step.

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [Google Identity: Using OAuth 2.0 to Access Google APIs](https://developers.google.com/identity/protocols/oauth2#expiration) · [rclone: Google Drive](https://rclone.org/drive/#making-your-own-client-id) · [rclone forum: Google Drive and Google Photos users — action required](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**Related Guides:**

- [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Add and Manage Remote Storages in RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Create your own Google Drive client ID for rclone — step by step](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)
- [Email SMTP Job Notifications — Stay Informed of Sync Status](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
