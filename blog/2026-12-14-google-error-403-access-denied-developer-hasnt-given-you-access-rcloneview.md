---
slug: google-error-403-access-denied-developer-hasnt-given-you-access-rcloneview
title: "Google \"Error 403: access_denied\" (App Not Verified / No Developer Access) with Your Own Client ID — Fix for Google Drive"
authors:
  - tayson
description: "Fix Google \"Error 403: access_denied\" when RcloneView signs in to Google Drive with your own client ID: add the account as a test user or publish the app."
keywords:
  - 'Google "Error 403: access_denied" (app not verified / no developer access) with your own client ID'
  - The developer hasn't given you access to this app rclone
  - Error 403 access_denied rclone Google Drive
  - rclone Google Drive test user OAuth consent screen
  - Google Drive own client ID access denied fix
  - app is currently being tested and hasn't been verified by Google
  - RcloneView Google Drive client_id sign-in error
  - publish Google OAuth app for rclone
  - Google Cloud console Audience test users
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - guide
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Google "Error 403: access_denied" (App Not Verified / No Developer Access) with Your Own Client ID — Fix for Google Drive

:::tip[Quick answer]

- Google blocks the sign-in because the Google account you picked is not on the **Test users** list of the OAuth app you created, and that app is still in **Testing**.
- Fix: in the Google Cloud console open **Audience**, click **+ Add users**, add the exact Gmail or Workspace address that owns the Drive, then sign the remote in again from RcloneView. Four steps, no terminal.
- Editing the remote and signing in are Free. Running the Drive backup on a timetable uses Job Scheduling (PLUS).

:::

You are new to cloud backups, you followed the advice to stop using rclone's shared client ID, and you created your own in the Google Cloud console. Then RcloneView opened the browser, you chose your Google account, and Google answered with a red page instead of the consent screen. The good news: your Drive and your remote are fine. Google is only checking a list you have not filled in yet.

<!-- truncate -->

## What "Error 403: access_denied" means

The full message reads:

```
Error 403: access_denied
The developer hasn't given you access to this app. It's currently being tested and it hasn't been verified by Google. If you think you should have access, contact the developer.
```

"The developer" is you. When you made the client ID, you also created a small OAuth app on the consent screen, and its publishing status starts as **Testing**. As of December 2026, Google's help page [Manage App Audience](https://support.google.com/cloud/answer/15549945) says an External app in Testing can be used only by the test users listed for it, up to 100 of them. Any other account is turned away with this 403.

That is exactly what happened to a user on the rclone forum who signed in with a personal Google One account: the helper explained that personal accounts are always External, and that a Testing app needs the account added as a test user ([forum thread](https://forum.rclone.org/t/after-completing-the-setup-wizard-and-launching-the-rclone-on-windows-10-the-message-error-403-access-denied-appears/24814)).

The error appears at Google's sign-in step, after you click **Save** or **Add Remote** in RcloneView. RcloneView itself has no verified Google app; the sign-in always uses the client ID in the remote, or rclone's shared one when that field is empty.

## Causes and fixes

| Cause | How to check | Fix |
|---|---|---|
| The account was never added as a test user | **Audience** shows **Publishing status** **Testing** and your address is missing under **Test users** | Add it (Step 2) |
| A different Google account was chosen in the browser | The account picker showed several accounts; the one you clicked is not the Drive owner | Sign in again and pick the test user (Step 3) |
| The test user was added to another project | The project selected at the top of the console is not the one whose **Clients** list contains your client ID | Switch projects, then add the user there (Steps 1–2) |
| The client ID belongs to someone else's project | You copied an ID from a friend or a tutorial | Create your own client (see the guide in Step 1) |

## Fix it step by step

### Step 1 — Find the project behind the client ID

1. In RcloneView, open the **Remote** tab, click **Remote Manager**, then click **Edit** on the Google Drive remote.
2. Click **Show advanced options** and copy the value in **client_id** (it ends in `.apps.googleusercontent.com`).
3. Sign in to the [Google Cloud console](https://console.cloud.google.com/), select your project at the top, and open **Clients** in the left panel.

You should now see a client with the same ID. If none matches, switch projects until it does. If you never created a client, follow [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) first; it walks through every console screen.

### Step 2 — Path A: add the Drive owner as a test user

1. In the same project, click **Audience** in the left panel.
2. Under **Test users**, click **+ Add users**.
3. Type the email address of the Google account that owns the Drive, exactly as it appears in Gmail, and click **Save**.

You should now see the address listed under **Test users**, while **Publishing status** still reads **Testing**. Our [client ID guide](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) shows this page in its Step 4.

### Step 3 — Sign the remote in again from RcloneView

1. Back in RcloneView, open **Edit Remote** for the Google Drive remote again and click **Save**. Your browser opens Google's sign-in page.
2. Choose the account you just added. If the browser is signed in to several Google accounts, check the address before you click.
3. Google now shows an "unverified app" warning instead of the 403. That is expected for your own Testing app: click **Advanced**, then **Go to rclone (unsafe)** (Google shows the app name you chose), and allow access.
4. When rclone's success page appears, close the tab.

Adding a new remote instead of editing? Use **New Remote** on the **Remote** tab, choose **Google Drive**, enter a **Remote name**, open **Show advanced options**, paste **client_id** and **client_secret**, and click **Add Remote**. While **client_id** is still empty, the form warns that rclone's shared client ID can be slow or return 403:

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="RcloneView Add Google Drive form in dark mode with the remote name Team Drive, a notice about rclone's shared client ID and the How to create your own client ID link" class="img-large img-center" />

### Step 4 — Path B: publish the app instead (optional)

Path A is enough for one person. Publishing is worth it if you are tired of signing in again every week, because Google's [Manage App Audience](https://support.google.com/cloud/answer/15549945) page says a test user's authorization expires seven days after consent, as of December 2026.

1. Open **Branding** and fill in what the **Publish app** button asks for: an application home page, a privacy policy link and an authorized domain.
2. Open **Audience** and click **Publish app**.
3. Sign the remote in again as in Step 3.

You should now see a production publishing status on **Audience**. Google still shows the "unverified app" warning at sign-in, which you can accept for your own app; rclone's guide, [Making your own client_id](https://rclone.org/drive/#making-your-own-client-id), covers the details.

## Confirm it's fixed

1. The remote opens in an Explorer pane and lists your Drive's top folders.
2. Open **Edit Remote** once more: with **client_id** filled in, the shared client ID notice is gone.
3. Copy one small folder to your computer and watch it in the **Transfer** tab at the bottom of the window: it should finish with a time in the **Completed at** column.

<RvCta title="Paste your own Google client ID, no prompts" subtitle="RcloneView flags Google Drive remotes that still use the shared client ID and lets you enter client_id and client_secret in a form instead of rclone config prompts." bullets={["Notice on remotes with an empty client_id", "Edit Remote reopens the Google sign-in", "Free on Windows, macOS and Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Prevent it next time

- **Add every account up front.** If a partner's or a second Gmail's Drive will use the same client ID, put each address under **Test users** before the first sign-in. rclone's announcement, quoted on the [rclone forum](https://forum.rclone.org/t/clientid-automation-winter-is-coming-deadline-closing-in/54145), says you only need one client ID and secret and can add it to all your Google Drive remotes.
- **Plan for the 7-day expiry.** In Testing, the sign-in lapses after a week and the remote stops refreshing. The follow-up post [Google Drive "Token has been expired or revoked"](https://rcloneview.com/support/blog/google-drive-token-has-been-expired-or-revoked-rcloneview) explains both ways out.
- **Hear about a failed backup.** Once the Drive copy runs every night with Job Scheduling (PLUS — included in the 14-day free trial), an expired sign-in makes the job fail quietly. Email Notifications through your own SMTP server are free; the RcloneView Email Relay (PLUS) sends them with no SMTP setup.
- **Preview first.** Before a large first copy, run **Dry Run** (free) and read the file list.

## FAQ

**Do I have to get my app verified by Google?** Not for your own use. In the [rclone forum thread on this error](https://forum.rclone.org/t/after-completing-the-setup-wizard-and-launching-the-rclone-on-windows-10-the-message-error-403-access-denied-appears/24814), the helper explains that a Testing app works once your account is a test user, and that the long app verification process comes with switching the app to production. Our [client ID guide](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) adds that for personal use, under 100 users, verification is usually not required: you accept the "unverified app" warning at sign-in.

**I use Google Workspace. Can I skip test users?** If everyone who signs in belongs to your organization, you can set the audience to **Internal** when you configure the consent screen; Internal apps need no test users and have no Testing status.

**Will the warning page say "rclone"?** It shows the **App name** you typed on the consent screen, so if you named the app `rclone`, the link reads **Go to rclone (unsafe)**.

## Still stuck?

Turn on logging: **Settings** > **Embedded Rclone** > **Enable rclone Logging**, set **Log level** to DEBUG, click **Restart Embedded Rclone**, sign in again, then click **Open log folder**. Remove the client secret and token from the file and post it on the [RcloneView forum](https://forum.rcloneview.com).

## What's free and what needs PLUS

- New Remote, Edit Remote, **Show advanced options** and the shared client ID notice: Free
- Manual Copy jobs, Dry Run and Job History: Free
- Email Notifications with your own SMTP server: Free
- Job Scheduling: PLUS
- RcloneView Email Relay: PLUS

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

With the sign-in working, set up your first real backup of the Drive: [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) shows the four job steps from source to schedule.

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [Google Cloud: Manage App Audience](https://support.google.com/cloud/answer/15549945) · [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) · [rclone forum: Error 403 access_denied thread](https://forum.rclone.org/t/after-completing-the-setup-wizard-and-launching-the-rclone-on-windows-10-the-message-error-403-access-denied-appears/24814)

---

**Related Guides:**

- [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Google Drive "Token has been expired or revoked" — Why Tokens Die After 7 Days and the Fix](https://rcloneview.com/support/blog/google-drive-token-has-been-expired-or-revoked-rcloneview)
- [Google Drive Slow or 403 with rclone? Your Client ID Is Probably Why](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview)
- [Google Drive "User rate limit exceeded" After 750 GB: The Daily Upload Limit Explained](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)

<CloudSupportGrid />
