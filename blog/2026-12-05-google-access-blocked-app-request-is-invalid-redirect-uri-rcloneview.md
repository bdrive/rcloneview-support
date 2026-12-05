---
slug: google-access-blocked-app-request-is-invalid-redirect-uri-rcloneview
title: "\"Access blocked: This app's request is invalid\" (Error 400: redirect_uri_mismatch) with your own client ID — Fix for Google Drive"
authors:
  - steve
description: "Fix \"Access blocked: This app's request is invalid\" (Error 400: redirect_uri_mismatch) when RcloneView signs in to Google Drive with your own client ID."
keywords:
  - '"Access blocked: This app''s request is invalid" (Error 400: redirect_uri_mismatch) with your own client ID'
  - rclone redirect_uri_mismatch Google Drive
  - Error 400 redirect_uri_mismatch rclone
  - rclone http://127.0.0.1:53682/ redirect URI
  - Google Drive own client ID Desktop app
  - Access blocked This app's request is invalid rclone
  - RcloneView Google Drive client_id client_secret
  - Google Cloud console OAuth client type rclone
  - fix Google Drive sign-in error RcloneView
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - guide
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# "Access blocked: This app's request is invalid" (Error 400: redirect_uri_mismatch) with your own client ID — Fix for Google Drive

:::tip[Quick answer]

- Google rejects the sign-in because the OAuth client you created does not accept the address rclone sends back to, `http://127.0.0.1:53682/`. Usually the client was created as a "Web application" instead of a **Desktop app**.
- Fix: create a new **Desktop app** client (or add `http://127.0.0.1:53682/` to the Web client's authorized redirect URIs), paste the new **client_id** and **client_secret** into RcloneView, and sign in again. About six steps, no terminal.
- Adding and editing the remote is Free. A scheduled backup on top of it uses Job Scheduling (PLUS).

:::

You did the right thing: RcloneView warned that your Google Drive remote used rclone's shared client ID, so you made your own in the Google Cloud console. You pasted the ID and secret, clicked **Save**, and instead of Google's consent screen the browser says "Access blocked: This app's request is invalid" with "Error 400: redirect_uri_mismatch". Nothing is wrong with your Drive or with RcloneView; one setting on the Google side needs changing.

<!-- truncate -->

## What "Access blocked: This app's request is invalid" means

When you save a Google Drive remote, RcloneView's built-in rclone starts a sign-in. It opens Google's page in your browser and asks Google to send the result back to a small listener on your own computer. rclone prints that address in its log: `Make sure your Redirect URL is set to "http://127.0.0.1:53682/" in your custom config` ([rclone forum](https://forum.rclone.org/t/notice-make-sure-your-redirect-url-is-set-to-http-127-0-0-1-53682-in-your-custom-config/34852)).

Google checks that address against the OAuth client whose ID you entered. As of December 2026, Google's [OAuth guide for desktop apps](https://developers.google.com/identity/protocols/oauth2/native-app) says the redirect URI must exactly match one of the client's authorized redirect URIs, and that `redirect_uri_mismatch` also appears when the redirect URI is not valid for the client type. A loopback address like `http://127.0.0.1:port` is the method Google describes for desktop clients.

So the error is about the client you created, never about your Drive files. With an empty `client_id`, rclone uses rclone's shared client ID, which is why the remote signed in before you changed it. RcloneView does not ship a Google client ID of its own.

## Causes and fixes

| Cause | How to check | Fix |
|---|---|---|
| The client was created with the application type "Web application" and no redirect URI | Google Cloud console > **Clients**: the client's type is Web application | Create a **Desktop app** client (Step 3), or add the redirect URI (Step 4) |
| The redirect URI on a Web client is not exact: `https`, `localhost`, a missing port or trailing slash | The listed URI differs from `http://127.0.0.1:53682/` | Change it to exactly `http://127.0.0.1:53682/` (Step 4) |
| The client ID in RcloneView belongs to another client or project | The `client_id` in **Show advanced options** doesn't match the client you edited | Copy **Client ID** and **Client secret** from the same client again (Step 5) |
| The sign-in runs on another machine (rclone on a server) | You use an external rclone, not the built-in one | See the FAQ below; the redirect needs a browser on the machine running rclone |

## Fix it step by step

### Step 1 — Find the client ID the remote uses

1. On the **Remote** tab, click **Remote Manager**, then click **Edit** on the Google Drive remote's card.
2. Click **Show advanced options**.
3. Note the value in **client_id**. It ends in `.apps.googleusercontent.com`.

You should now see the ID you will look for in the Google Cloud console.

### Step 2 — Check the client's type in the Google Cloud console

1. Sign in to the [Google Cloud console](https://console.cloud.google.com/) and select the project you created the client in.
2. Open **Clients** in the left panel, the page where you created the client.
3. Find the client with that ID and open it.

You should now see whether it is a Desktop client or a Web application client. A Web client is the usual cause; the user in the [original forum thread](https://forum.rclone.org/t/rclone-configuration-access-blocked-this-apps-request-is-invalid/36637) was told to set the redirect URI to `http://127.0.0.1:53682/`.

### Step 3 — Path A: create a Desktop app client (recommended)

This is what [rclone's guide](https://rclone.org/drive/#making-your-own-client-id) and our [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) guide use.

1. In **Clients**, create a new client. On the **Create OAuth client ID** page, set **Application type** to **Desktop app**. The default **Name** is fine.
2. Click **Create**.
3. In the **OAuth client created** dialog, copy the **Client ID** and **Client secret**, or click **Download JSON**, then click **OK**. The secret can't be viewed again after you close the dialog.

You should now see the new Desktop client in the list. Delete the old Web client later, once the remote works.

### Step 4 — Path B: add the redirect URI to the Web client

Use this if you want to keep the existing Web application client.

1. Open the client and find its authorized redirect URIs.
2. Add this value exactly, with `http`, the IP address, the port and the trailing slash:

```
http://127.0.0.1:53682/
```

3. Save the client.

You should now see the URI listed on the client. Its ID and secret stay the same, so skip to Step 6.

### Step 5 — Paste the new ID and secret into RcloneView

1. Open the remote's **Edit Remote** dialog again (Step 1) and click **Show advanced options**.
2. Replace **client_id** and **client_secret** with the values from Step 3. Copy both from the same client.
3. Click **Save**.

Setting up a new remote instead? Click **New Remote** on the **Remote** tab, choose **Google Drive**, enter a **Remote name**, then fill in the same two fields under **Show advanced options** before you click **Add Remote**. While `client_id` is empty, the form shows the shared client ID notice:

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="Add Google Drive form with the remote name Team Drive, the notice about rclone's shared client ID and the How to create your own client ID link" class="img-large img-center" />

You should now see your browser open Google's sign-in page.

### Step 6 — Sign in again

1. Sign in with the Google account that owns the Drive. If your consent screen's audience is External and the app is in Testing, the account must be on the app's test user list.
2. If Google shows an "unverified app" warning, click **Advanced**, then **Go to rclone (unsafe)**; Google shows the app name you chose.
3. Allow access.

You should now see rclone's success page in the browser. Close the tab and return to RcloneView.

## Confirm it's fixed

- The remote opens in an Explorer pane and lists your Drive folders.
- Open **Edit Remote** again: with `client_id` filled in, the shared client ID notice no longer appears.
- Run a small test, for example a **Copy** of one folder with **Dry run** first, and check the result in **Job History**.

<RvCta title="Sign in with your own Google client ID" subtitle="RcloneView shows when a Google Drive remote still uses the shared client ID and takes your client_id and client_secret in a form, not rclone config prompts." bullets={["Notice on remotes with an empty client_id", "client_id and client_secret in advanced options", "Free on Windows, macOS and Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Prevent it next time

- **Pick Desktop app** for rclone clients. Google's desktop-app guide describes the loopback address as the redirect method for that client type, so there is no redirect URI to type wrong.
- **Watch the Testing expiry.** rclone's docs note that while the app stays in Testing, Google's grant expires after about a week. A remote that worked last week and now fails to refresh needs a new sign-in, not a new client; see [Fix Expired OAuth Tokens](https://rcloneview.com/support/blog/fix-cloud-oauth-token-expired-refresh-rcloneview).
- **Know when a backup stops.** If a Job Scheduling (PLUS — included in the 14-day free trial) job backs up this Drive every night, an expired sign-in makes it fail. Email Notifications through your own SMTP server are free; the RcloneView Email Relay (PLUS) sends them without SMTP setup.

## FAQ

**Can I go back to the shared client ID for now?** Yes: clear **client_id** and **client_secret** and sign in again. On November 26, 2026 rclone's author [announced](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) that Google will keep the shared client ID but rate-limit it heavily from April 1, 2027, so treat this as temporary.

**My browser says it can't connect to 127.0.0.1:53682.** That is a different problem: the browser runs on another machine than rclone. A user on the rclone forum was told to run the browser on the machine where rclone runs, or use [rclone's remote setup](https://rclone.org/remote_setup/). With RcloneView's built-in rclone, the browser opens on your own computer.

**Does the Google account in the console have to own the Drive?** No. rclone's guide says any Google account can create the client; the Drive's owner signs in at Step 6.

## Still stuck?

Collect a log: **Settings** > **Embedded Rclone** > turn on **Enable rclone Logging**, set **Log level** to `DEBUG`, click **Restart Embedded Rclone**, try the sign-in again, then use **Open log folder** to find the file. Post it with the client ID and secret removed on the [RcloneView forum](https://forum.rcloneview.com).

## What's free and what needs PLUS

- New Remote, Edit Remote, **Show advanced options** and the shared client ID notice: Free.
- Copy jobs run by hand, Dry Run and Job History: Free.
- Email Notifications with your own SMTP: Free.
- Job Scheduling: PLUS.
- RcloneView Email Relay: PLUS.

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

If you have not finished the consent screen and scopes yet, follow [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) from Step 2; it covers every screen in order.

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) · [Google: OAuth 2.0 for iOS & Desktop Apps](https://developers.google.com/identity/protocols/oauth2/native-app) · [rclone forum: redirect URL notice](https://forum.rclone.org/t/notice-make-sure-your-redirect-url-is-set-to-http-127-0-0-1-53682-in-your-custom-config/34852) · [rclone forum: Access blocked thread](https://forum.rclone.org/t/rclone-configuration-access-blocked-this-apps-request-is-invalid/36637)

---

**Related Guides:**

- [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Add and Manage Remote Storages in RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Fix Google Drive 403 Errors and Rate Limits: A Practical Guide with RcloneView](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview)
- [Manage Google Drive Files and Cloud Sync with RcloneView](https://rcloneview.com/support/blog/manage-google-drive-cloud-sync-backup-rcloneview)
- [Fix Expired OAuth Tokens for Cloud Storage — Reconnect with RcloneView](https://rcloneview.com/support/blog/fix-cloud-oauth-token-expired-refresh-rcloneview)

<CloudSupportGrid />
