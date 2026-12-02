---
slug: create-google-drive-client-id-for-rclone-step-by-step-rcloneview
title: "Create your own Google Drive client ID for rclone — step by step (2026)"
authors:
  - tayson
description: "Create your own Google Drive client ID for rclone step by step: Google Cloud setup, test users, the 7-day Testing limit, and entering it in RcloneView."
keywords:
  - create your own Google Drive client ID for rclone
  - rclone Google Drive client ID
  - rclone client_id client_secret
  - rclone shared client ID retired
  - Google Drive OAuth client Desktop app
  - Google OAuth Testing 7 days token expired
  - rclone access_denied test user
  - rclone redirect_uri_mismatch Google Drive
  - rclone Google Drive 403 userRateLimitExceeded
  - RcloneView Google Drive client ID
tags:
  - RcloneView
  - google-drive
  - rclone
  - guide
  - troubleshooting
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Create your own Google Drive client ID for rclone — step by step (2026)

:::tip[Quick answer]

- Create a **Desktop app** OAuth client in the Google Cloud console, paste its `client_id` and `client_secret` into your Google Drive remote, and sign in to Google again.
- 8 steps: 5 in the Google Cloud console, 3 in RcloneView, no terminal. Have a Google account and RcloneView 1.7 or later ready.
- RcloneView's part (the shared client ID notice, New Remote, Edit Remote) is Free. Job Scheduling (PLUS) helps later with copies larger than Google's daily upload limit.

:::

You run rclone from the terminal, and your Google Drive remote still has an empty `client_id`, so it uses rclone's shared client ID. Many users share its request limit, so listings can be slow or fail with 403 errors, and rclone now asks everyone to make their own. Below: the Google Cloud console first, then the same remote in RcloneView without `rclone config` prompts.

<!-- truncate -->

## Before you start

- A Google account for the Google Cloud project (it need not own the Drive), and the email of each account whose Drive you will connect.
- RcloneView 1.7 or later on Windows, macOS or Linux. No notice in Step 1? Update from the [download page](https://rcloneview.com/src/download.html).
- Remotes on another machine: **Import remotes from a file…** in Remote Manager (PLUS — included in the 14-day free trial; Remote Import & Export also has its own 7-day trial) reads a copied `rclone.conf`.

Why now: as of December 2026, rclone's [documentation](https://rclone.org/drive/#making-your-own-client-id) says the shared client ID "is being retired"; on 26 November 2026 rclone's author [posted](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) that Google will instead rate-limit it heavily from 1 April 2027.

Prefer to watch? This 3-minute video follows the same steps.

<div style={{position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', marginBottom: '1.5rem'}}>
  <iframe src="https://www.youtube-nocookie.com/embed/Oi2yuvnki4s" title="Google Drive Client ID for rclone: Step-by-Step Setup in RcloneView" style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0}} allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen loading="lazy"></iframe>
</div>

## Step 1 — Find the remotes on the shared client ID

1. Open the **Remote** tab, click **Remote Manager**, and click **Edit** on a Google Drive remote card.
2. Look for the notice that the remote has no `client_id` and uses rclone's shared client ID, with the link **How to create your own client ID**. **Add Google Drive** shows the same notice for a new remote.
3. Repeat for each Google Drive remote. In a terminal, `rclone config show gdrive:` without a `client_id` line means the same.

You should now have your list. One client ID can serve every remote, but each one must sign in again ([rclone's announcement](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005)).

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="RcloneView Add Google Drive dialog showing the notice that the remote uses rclone's shared client ID, the How to create your own client ID link, and the remote name Team Drive" class="img-large img-center" />

## Step 2 — Create a project and enable the Google Drive API

Steps 2–6 follow our guide [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

1. In the [Google Cloud console](https://console.cloud.google.com/), open the project picker and create a project: enter a **Project name** such as `rcloneview-client-id` and click **Create**.
2. With that project selected, search for **Google Drive API**, open it, and click **Enable**.

You should now see the API enabled for the project.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-enable-google-drive-api.png" alt="Google Drive API product details page with the Enable button" class="img-large img-center" />

## Step 3 — Configure the OAuth consent screen

1. Go to **APIs & Services** › **Credentials** (not **Create credentials**). Click **Configure consent screen**, then **Get started**.
2. Under **App Information**, enter an **App name** such as `rclone`, pick a **User support email**, and click **Next**.
3. Under **Audience**, select **External** and click **Next**. A Google Workspace account used only inside its organization can pick **Internal** and skip Step 5.
4. Under **Contact Information**, enter your email and click **Next**. Under **Finish**, check **I agree to the Google API Services User Data Policy**, click **Continue**, then **Create**.

You should now see your app name at the top left of the console.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-consent-audience-external.png" alt="Project configuration wizard, Audience step with Internal and External options and External selected" class="img-large img-center" />

## Step 4 — Add the three Google Drive scopes

1. Click **Data Access**, then **Add or remove scopes**.
2. Under **Manually add scopes**, paste the three scopes below, click **Add to table**, then **Update**.
3. Click **Save** at the bottom of **Data Access**. Without it, the scopes are not stored.

```
https://www.googleapis.com/auth/docs
https://www.googleapis.com/auth/drive
https://www.googleapis.com/auth/drive.metadata.readonly
```

You should now see them under **Your sensitive scopes** and **Your restricted scopes**.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-data-access-manually-add-scopes.png" alt="Update selected scopes panel with the three Google Drive scopes pasted into Manually add scopes" class="img-large img-center" />

## Step 5 — Add yourself as a test user and pick a publishing status

1. Click **Audience**. Under **Test users**, click **+ Add users**.
2. Enter the email of every account whose Drive you will connect, and click **Save**.

You should now see **Publishing status** **Testing** and your address listed.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-audience-add-test-users.png" alt="Audience page with Publishing status Testing, a greyed-out Publish app button, and the Add users panel with one test user and the Save button" class="img-large img-center" />

As of December 2026, Google's [Manage App Audience](https://support.google.com/cloud/answer/15549945) page describes the two statuses like this:

| | Testing | In production |
|---|---|---|
| Who can sign in | Listed test users only (up to 100) | Any Google account |
| Sign-in lasts | 7 days from consent, refresh token included | No 7-day expiry |
| Warning at sign-in | Yes | Yes, until Google verifies the app |
| Needs | A test user | **Publish app**, after the **Branding** page is complete |

**Publish app** stays greyed out until **Branding** has an application home page, a privacy policy link and an authorized domain. Start in **Testing**, which works right away, and publish later if weekly sign-ins get in the way.

## Step 6 — Create the Desktop app client and save the secret

1. Click **Clients** and create a client. On **Create OAuth client ID**, set **Application type** to **Desktop app**, keep the default **Name**, and click **Create**.
2. In **OAuth client created**, copy the **Client ID** and **Client secret**, or click **Download JSON**. Then click **OK**.

You should now have both values saved outside the browser.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-oauth-client-created.png" alt="OAuth client created dialog with the Client ID, the masked Client secret, the warning that the secret cannot be viewed again, and the Download JSON and OK buttons" class="img-large img-center" />

Copy before you click **OK**: as of December 2026, Google's [Manage OAuth Clients](https://support.google.com/cloud/answer/15549257) page says the secret "will not be visible or accessible again". If it is lost, add a new secret to the client, or create a new client. The same page says Google deletes clients left unused for six months.

## Step 7 — Enter the client ID in RcloneView

For an existing remote ([Edit Remote Settings](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager#edit-remote-settings)):

1. Click **Edit** on the remote card in **Remote Manager**.
2. Click **Show advanced options**.
3. Paste the values into **client_id** and **client_secret**, and click **Save**.

For a new remote: **+ New Remote** › **Google Drive**, enter a **Remote name**, click **Show advanced options**, paste both values, and click **Add Remote**.

You should now see the notice disappear once **client_id** has a value.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-client-id-entered.png" alt="Edit Google Drive dialog with client_id and client_secret filled in and the shared client ID notice gone" class="img-large img-center" />

## Step 8 — Sign in to Google again

A token made with the shared client ID does not carry over.

1. After **Save** (or **Add Remote**), your browser opens Google's sign-in page.
2. Choose the test user account from Step 5.
3. Google warns that it hasn't verified the app. That is the app you created in Step 3 ([Unverified apps](https://support.google.com/cloud/answer/7454865), as of December 2026). Click **Advanced**, then **Go to rclone (unsafe)** (your **App name** appears there), and allow access.
4. When rclone's success page appears, close the tab.

You should now see the remote working in RcloneView. In a terminal, `rclone config reconnect gdrive:` does the same ([rclone docs](https://rclone.org/commands/rclone_config_reconnect/)). Still failing? Add a new Google Drive remote with the same values (Step 7) and delete the old one. If the sign-in page fails in one browser, a forum user [reported](https://forum.rclone.org/t/token-creation-replacement-failing-google-drive/54279) success in another.

## Check that it worked

1. Open **Edit** on the remote again: the notice is gone.
2. Open the remote in an Explorer pane: your Drive folders list.
3. Terminal rclone on another config file? **Where are my remotes saved?** in Remote Manager shows RcloneView's `rclone.conf` path. With `--config` set to it, `rclone config show gdrive:` lists your `client_id`.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-no-notice.png" alt="Edit Google Drive dialog reopened after saving, without the shared client ID notice" class="img-large img-center" />

<RvCta title="Enter your client ID in a form" subtitle="RcloneView flags Google Drive remotes that still use rclone's shared client ID and takes your client_id and client_secret without rclone config prompts." bullets={["Notice on remotes with no client_id", "Stored in a standard rclone.conf file", "Free on Windows, macOS and Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Go further

A large first copy can stop at Google's 750 GB per day upload limit. It counts per user, so your own client ID does not raise it (Google's [usage limits](https://developers.google.com/workspace/drive/api/guides/limits) page states it for Google Workspace users, as of December 2026). RcloneView stops the job with "Google Drive daily upload limit reached", and a later run skips files already copied. Job Scheduling (PLUS) can rerun it daily: choose **Every day** in the **Simple** schedule.

To play media, mount the remote with the **Media streaming** kind (mounting is free); its window also flags remotes still on the shared client ID. **Auto mount** (PLUS) remounts it at startup.

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-01.png" alt="RcloneView Mount window on Windows with the Media streaming kind selected for Google Drive /Music, mount location M:, and a banner saying the remote uses rclone's shared client ID" class="img-large img-center" />

*Windows, before the client ID was set: the mount gets drive letter M:. On macOS and Linux the mount location is a folder, not a drive letter.*

## When it fails

Sources: Google's documentation as of December 2026, and the linked forum reports.

| Symptom | Cause | Fix |
|---|---|---|
| `redirect_uri_mismatch` in the browser | The client is not a **Desktop app** client, so rclone's local redirect address is not allowed ([Google](https://developers.google.com/identity/protocols/oauth2/native-app)) | Create a **Desktop app** client (Step 6) |
| `Error 403: access_denied`, "can only be accessed by developer-approved testers" ([report](https://forum.rclone.org/t/google-api-client-will-not-authorize/33664)) | App in **Testing**, account not a test user | Add the account under **Test users** (Step 5) |
| Worked for a week, now `invalid_grant` | **Testing** sign-ins expire after 7 days | Sign in again (`rclone config reconnect`, or re-add the remote as in Step 8), or publish the app (Step 5). See [Fix OAuth Token Expired Errors](https://rcloneview.com/support/blog/fix-oauth-token-expired-cloud-sync-rcloneview) |
| `admin_policy_enforced`, or "app is not approved by Advanced Protection" ([report](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005)) | A Workspace admin policy, or Advanced Protection, which may block most non-Google apps ([Google](https://support.google.com/cloud/answer/15549945)) | Ask the admin to allow the app, or use another account |
| `403 User Rate Limit Exceeded`, or "Google Drive daily upload limit reached" | Two separate limits: per-user requests ([Google](https://developers.google.com/workspace/drive/api/guides/handle-errors)), or 750 GB/day uploads | Lower **Number of file transfers**; for uploads, rerun after 24 hours. See [Fix Google Drive 403 Errors](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview) |

## What's free and what needs PLUS

- New Remote, Edit Remote and the shared client ID notice: Free.
- **Where are my remotes saved?**: Free.
- Mount, including **Media streaming**: Free.
- Job Scheduling and Auto mount: PLUS.
- Import remotes from a file: PLUS, with a 7-day trial.

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

Set up the copy or sync this remote is for: [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) walks through the job dialog, Dry Run included.

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) · [Google: Manage App Audience](https://support.google.com/cloud/answer/15549945) · [Google: Manage OAuth Clients](https://support.google.com/cloud/answer/15549257) · [Google Drive API: Usage limits](https://developers.google.com/workspace/drive/api/guides/limits)

---

**Related Guides:**

- [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Add and Manage Remote Storages in RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Fix Google Drive 403 Errors and Rate Limits: A Practical Guide with RcloneView](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview)
- [Mount Google Drive as a Local Drive on Windows & macOS with RcloneView](https://rcloneview.com/support/blog/mount-google-drive-local-drive-rcloneview)
- [How to Backup, Migrate, and Manage Your Rclone Config with RcloneView](https://rcloneview.com/support/blog/backup-migrate-rclone-config-rcloneview)

<CloudSupportGrid />
