---
slug: need-admin-approval-onedrive-business-rclone-fix-rcloneview
title: "\"Need admin approval\" when connecting OneDrive for Business — Fix with Admin Consent or Your Own App"
authors:
  - morgan
description: "Fix \"Need admin approval\" when connecting OneDrive for Business to rclone or RcloneView: tenant admin consent, or your own Entra app registration."
keywords:
  - '"Need admin approval" when connecting OneDrive for Business'
  - rclone OneDrive Need admin approval
  - OneDrive for Business rclone admin consent
  - Microsoft Entra grant admin consent rclone
  - rclone OneDrive own client ID tenant
  - rclone onedrive auth_url token_url tenant ID
  - OneDrive Business app registration single tenant
  - admin consent workflow Approval required
  - RcloneView OneDrive for Business
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - microsoft-365
  - enterprise
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# "Need admin approval" when connecting OneDrive for Business — Fix with Admin Consent or Your Own App

:::tip[Quick answer]

- The message comes from your Microsoft 365 tenant, not from rclone: users may not consent to the app on their own. A tenant admin must either grant consent to the app, or register the organization's own app and hand you its IDs.
- Path A is one admin action plus one retry. Path B is a short app registration in Microsoft Entra, then four fields in RcloneView's **Show advanced options**, no terminal.
- Adding the remote, browsing and manual Copy or Sync jobs are Free. Scheduling the backup afterwards is Job Scheduling (PLUS).

:::

You are the IT admin, or the person who has to ask one. A colleague adds a OneDrive for Business remote, the browser opens Microsoft's sign-in, and instead of a consent screen they get "Need admin approval". Other apps on the same account still work, so it looks like rclone is broken. It isn't: the tenant's consent policy is doing its job, and the fix sits in the Microsoft Entra admin center.

<!-- truncate -->

## What "Need admin approval" means

When you click **Add Remote** for a OneDrive remote, rclone opens Microsoft's OAuth sign-in and asks for delegated Microsoft Graph permissions. rclone's default request, per its [OneDrive documentation](https://rclone.org/onedrive/), is `Files.Read Files.ReadWrite Files.Read.All Files.ReadWrite.All Sites.Read.All offline_access`. With no `client_id` set, rclone uses a client ID that is shared by all rclone users.

As of December 2026, Microsoft's [consent overview](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview) describes tenant settings that let users consent only to apps from verified publishers or apps registered in the tenant, and only for permissions the admin classified as low impact, or not at all. If the app or the permissions fall outside that policy, the user sees "Need admin approval". When the admin consent workflow is on, the page shows "Approval required" with a **Request approval** button instead.

A user on the rclone forum [reported](https://forum.rclone.org/t/need-admin-approval-when-setting-up-onedrive-business/53092) that their university's admins said a Microsoft-side change made new setups need approval, while remotes approved earlier kept working. That matches what many admins see: existing remotes are fine, new ones fail.

RcloneView cannot bypass a tenant policy, and it does not ship its own Microsoft app registration. The fix is always an admin decision.

## Causes and fixes

| Cause | How to check | Fix |
|---|---|---|
| User consent is turned off for the tenant | Admin: **Entra ID** > **Enterprise apps** > **Consent and permissions** shows that users can't consent | Path A: admin grants tenant-wide consent, or Path B |
| Users may consent only to verified publishers or apps registered in the tenant | Same page shows the "verified publishers, for selected permissions" option | Path B: an app registered in your own tenant |
| The requested permissions are not classified as low impact | The consent policy allows user consent, but only for selected permissions | Path A (admin consents to the permissions) or Path B with admin consent granted |
| Your own app lacks `Sites.Read.All` | **API permissions** of the app does not list it | Add it, or set rclone's `disable_site_permission` to `true` in **Show advanced options** ([rclone docs](https://rclone.org/onedrive/)) |

## Fix it step by step

### Step 1 — Reproduce the error and note what the page says

1. In RcloneView, open the **Remote** tab and click **+ New Remote**, then choose **Microsoft OneDrive**.
2. Enter a **Remote name**, for example `Work OneDrive`.
3. Click **Add Remote**. Your browser opens Microsoft's sign-in page.

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-01.png" alt="Add Microsoft OneDrive form with the remote name Work OneDrive, Show advanced options, and the Cancel and Add Remote buttons" class="img-large img-center" />

4. Sign in with the work account. You should now see either "Need admin approval" or, if your tenant runs the admin consent workflow, "Approval required". In the second case, type a justification and click **Request approval**; the reviewers get an email.

Send the admin a screenshot of the page. They need the app name it shows.

### Step 2 — Path A: the admin grants tenant-wide consent

These steps follow Microsoft's [grant admin consent](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent) guide as of December 2026. The admin needs at least the Cloud Application Administrator role.

1. Sign in to the Microsoft Entra admin center.
2. Go to **Entra ID** > **Enterprise apps** > **All applications** and search for the app name from Step 1. It is listed only if it has already been provisioned in the tenant, for example after a user consented.
3. Open the app, select **Permissions** under **Security**, review the list, and click **Grant admin consent**.
4. If a request came in through the workflow, the admin can approve it from the pending requests instead ([review admin consent requests](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/review-admin-consent-requests)).

Many organizations will not consent to an app whose client ID is shared with every rclone user. If yours says no, use Path B.

### Step 3 — Path B: register your organization's own app

The admin creates an app in your own tenant, following rclone's [Creating Client ID for OneDrive Business](https://rclone.org/onedrive/) steps:

1. In the Azure portal, open **App registration** and create an app. For account type, choose **Accounts in this organizational directory only** (Single tenant).
2. Under **Redirect URI**, select **Web** and type `http://localhost:53682/`. Click **Register** and copy the **Application (client) ID**.
3. Under **Certificates & secrets**, click **New client secret**, set an expiry, and copy the secret **Value** right away. You cannot see it again later.
4. Under **API permissions**, click **Add a permission** > **Microsoft Graph** > delegated permissions, and add `Files.Read`, `Files.ReadWrite`, `Files.Read.All`, `Files.ReadWrite.All`, `offline_access`, `User.Read` and `Sites.Read.All`.
5. Still under **API permissions**, click **Grant admin consent**, so users are not asked again.
6. Note your tenant ID (the directory ID of your organization).

You should now have four values: client ID, client secret, tenant ID and the consent granted on the app.

### Step 4 — Path B: enter the app in RcloneView

1. For a new remote: **Remote** tab > **+ New Remote** > **Microsoft OneDrive**, enter the **Remote name**, and click **Show advanced options**. For a remote that exists already: **Remote** tab > **Remote Manager**, click **Edit** on its card, then **Show advanced options** (see [Edit Remote Settings](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)).
2. Fill in the fields:

```
client_id     = <Application (client) ID>
client_secret = <client secret Value>
auth_url      = https://login.microsoftonline.com/<TENANT_ID>/oauth2/v2.0/authorize
token_url     = https://login.microsoftonline.com/<TENANT_ID>/oauth2/v2.0/token
```

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-02.png" alt="Add Microsoft OneDrive with advanced options shown: client_id, client_secret, token, auth_url, token_url, client_credentials and region fields" class="img-large img-center" />

3. Click **Add Remote** (for an existing remote, save the **Edit Remote** dialog) and sign in with the work account in the browser.

You should now see the consent screen of your own app, or no prompt at all if the admin granted consent in Step 3, and the new remote opens in an Explorer pane.

The form is the same one `rclone config` fills in, so it writes the same `rclone.conf`. The difference is that you enter the values in labeled fields instead of answering prompts in order.

## Confirm it's fixed

1. In the Explorer pane, open the OneDrive remote and browse a few folders. The breadcrumb path bar shows the free space of the drive.
2. Run a small test: on the **Home** tab, click **Copy**, pick a local folder as source and a test folder on OneDrive as destination, and click **Dry run**. The preview lists what would be transferred. Click **Run** to copy for real.
3. Watch the **Transferring** tab at the bottom of the window. When the copy finishes, it shows a **Completed at** time.

<RvCta title="Fix the consent once, then automate" subtitle="RcloneView turns the tenant ID, client ID and secret into four form fields and runs your OneDrive backup jobs from the same window." bullets={["Advanced fields for client_id, auth_url, token_url", "Dry run preview before every copy", "Nightly runs with Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Prevent it next time

- **Track the client secret's expiry.** When the secret expires, sign-in fails again. Put the expiry date in the team calendar and rotate it in **Edit** > **Show advanced options**.
- **Preview before you mirror.** Dry run is free; use it each time you change a job's source or destination.
- **Schedule the backup.** Job Scheduling (PLUS — included in the 14-day free trial) runs the job every day from the **Scheduling** step of the job dialog. See [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).
- **Get told when it fails.** Email Notifications through your own SMTP server are free. The RcloneView Email Relay (PLUS) sends them without SMTP setup.

## FAQ

**Can I get around the prompt without my admin?** Not with a normal sign-in. The tenant decides who may consent, and RcloneView cannot change that.

**Why do other apps on my account still work?** They were consented earlier, by you or an admin, or they ask for fewer permissions. Consent is per app.

**Can an admin back up every user's OneDrive without each person signing in?** rclone supports an OAuth client credentials flow with Graph application permissions: set `client_credentials` to `true` and enter the `tenant` in the advanced options, and supply each user's `drive_id`. rclone's docs describe the setup and warn that anyone with the client ID and secret can then reach those files.

## Still stuck?

Collect a log: **Settings** > **Embedded Rclone** > turn on **Enable rclone Logging**, set **Log level** to `DEBUG`, restart the embedded rclone, add the remote again, then use **Open log folder** to find the file. Post it, with secrets removed, on the [RcloneView forum](https://forum.rcloneview.com).

## What's free and what needs PLUS

- New Remote, Edit Remote and the advanced options: Free.
- Copy and Sync jobs run by hand, and Dry run: Free.
- Email Notifications with your own SMTP: Free.
- Job Scheduling: PLUS.
- RcloneView Email Relay: PLUS.

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

With the remote connected, set up the backup itself: [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) walks through the job dialog step by step.

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [rclone: OneDrive](https://rclone.org/onedrive/) · [Microsoft: User and admin consent overview](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview) · [Microsoft: Grant tenant-wide admin consent](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent) · [Microsoft: Configure the admin consent workflow](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-admin-consent-workflow)

---

**Related Guides:**

- [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [Add and Manage Remote Storages in RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [SharePoint for Microsoft 365 Business Users](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-sharepoint-for-business)
- [Manage OneDrive Files and Cloud Sync with RcloneView](https://rcloneview.com/support/blog/manage-onedrive-cloud-sync-backup-rcloneview)
- [Sync OneDrive to AWS S3 — Enterprise Cloud-to-Cloud Backup with RcloneView](https://rcloneview.com/support/blog/sync-onedrive-to-s3-enterprise-backup-rcloneview)
- [Fix OneDrive Shared Folder Sync Errors — Resolve with RcloneView](https://rcloneview.com/support/blog/fix-onedrive-shared-folder-sync-errors-rcloneview)

<CloudSupportGrid />
