---
slug: onedrive-invalid-grant-aadsts-token-revoked-fix-rcloneview
title: "OneDrive \"invalid_grant\" (AADSTS50173 / Token Revoked) — Reconnect and Stop It Recurring"
authors:
  - alex
description: "Fix OneDrive \"invalid_grant\" AADSTS50173 in rclone and RcloneView: why Microsoft revokes the token, how to sign the remote in again and stop it recurring."
keywords:
  - 'OneDrive "invalid_grant" (AADSTS50173 / token revoked) - reconnect and stop it recurring'
  - AADSTS50173 rclone OneDrive
  - 'rclone OneDrive "invalid_grant: maybe token expired"'
  - OneDrive the provided grant has expired due to it being revoked
  - rclone config reconnect OneDrive
  - OneDrive refresh token revoked password change rclone
  - OneDrive token expires after 90 days rclone
  - OneDrive for Business token keeps getting revoked
  - reconnect OneDrive remote RcloneView
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - microsoft-365
  - rclone
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# OneDrive "invalid_grant" (AADSTS50173 / Token Revoked) — Reconnect and Stop It Recurring

:::tip[Quick answer]

- Microsoft has revoked the remote's refresh token, most often because your password changed or an admin revoked your sessions. Sign the OneDrive remote in again; rclone cannot renew a revoked token by itself.
- Four steps: confirm the error, find the cause, sign in again from **Edit Remote**, and run the job once more. No terminal needed.
- Signing in again, Job History and email alerts through your own SMTP server are Free. Scheduled runs (PLUS) and the RcloneView Email Relay (PLUS) are in the 14-day free trial.

:::

Your nightly OneDrive for Business backup worked for months. Then one morning the job has failed, the remote won't open, and the log says `invalid_grant` with `AADSTS50173`. You fix it, and two weeks later it happens again. Here is what Microsoft is telling you, and how to make the fix stick.

<!-- truncate -->

## What "invalid_grant" (AADSTS50173) means

rclone signs in to OneDrive with OAuth. Microsoft issues a short-lived access token and a longer-lived refresh token, and rclone swaps the refresh token for new access tokens in the background. `invalid_grant` is Microsoft's answer when that refresh token is no longer accepted. The full message reads:

```
AADSTS50173: The provided grant has expired due to it being revoked, a fresh auth token is needed. The user might have changed or reset their password.
```

Microsoft's error reference lists this text for AADSTS50173 ([Microsoft Entra error codes](https://learn.microsoft.com/en-us/entra/identity-platform/reference-error-codes), as of December 2026). Its refresh token page explains when tokens are revoked: a password change by the user, a self-service password reset, an admin password reset, or an admin or user revoking all refresh tokens ([Refresh tokens in the Microsoft identity platform](https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens), as of December 2026). rclone cannot work around that: the remote has to sign in again in a browser.

In RcloneView you see it as a job with the status **Errored** in Job History, the Microsoft message in the **Log** tab, and a remote that no longer lists its folders in the Explorer. In rclone's own output it often appears as `couldn't fetch token: invalid_grant: maybe token expired? - try refreshing with "rclone config reconnect remote:"`.

## Causes and fixes

| Cause | How to check | Fix |
|---|---|---|
| You changed or reset your Microsoft password | The failures started right after the change; the message mentions "changed or reset their password" | Sign in again (Step 3) after every password change |
| An admin revoked your sessions or reset your password | Ask IT; in the Microsoft Entra admin center this is **Revoke sessions** on your user | Sign in again (Step 3); ask IT whether it was a one-off |
| The remote was not used for 90 days | Job History shows no successful run for about three months | Sign in again (Step 3); run the remote at least monthly |
| MFA was newly required by your organization | The message says `AADSTS50076` and mentions multi-factor authentication | Sign in again (Step 3) and complete MFA in the browser |
| Your own app registration lacks `offline_access` | You set **client_id**; the remote fails about an hour after every sign-in | Add `offline_access` to the app's API permissions, then sign in again |

The 90-day rule comes from [rclone's OneDrive docs](https://rclone.org/onedrive/) ("If you don't use rclone for 90 days the refresh token will expire"), which also describe the `AADSTS50076` MFA case. The permission list for your own app, including `offline_access`, is on the same page. Microsoft explains why it matters: an app must request the `offline_access` scope to receive refresh tokens, and an access token alone is valid for around one hour ([Scopes and permissions in the Microsoft identity platform](https://learn.microsoft.com/en-us/entra/identity-platform/scopes-oidc), as of December 2026). On the rclone forum, a university OneDrive user saw the token revoked almost daily; rclone's author pointed to the AADSTS50173 text and suggested asking the university about its token policy ([forum thread](https://forum.rclone.org/t/onedrive-token-keeps-getting-revoked/15479)). Another user reported the one-hour failure pattern with a self-registered app ([forum thread](https://forum.rclone.org/t/onedrive-token-expires-in-an-hour-and-cannot-sync/52582)).

## Fix it step by step

### Step 1 — Confirm it is the token, not the network

1. In **Job Manager**, click the **History** icon next to the failed job ([Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)).
2. Check that the run shows **Errored**.
3. Open the **Log** tab at the bottom and look for `invalid_grant` and an `AADSTS` code.

You should now know the code: `AADSTS50173` (revoked) or `AADSTS50076` (MFA). Both are fixed by signing in again. A timeout or DNS error instead means a network problem, not this one.

### Step 2 — Find the cause before you fix it

1. Think back: did you change your Microsoft password, or did IT reset it, shortly before the first failure?
2. If you set your own **client_id**, check whether the failures start about an hour after each sign-in. If so, open your app registration in Microsoft Entra, go to **API permissions**, and add `offline_access` (Microsoft Graph, delegated).
3. If neither applies and it keeps happening, ask IT whether a policy revokes sessions for your account.

You should now know whether signing in again is enough, or whether the app registration or IT needs to change something first.

### Step 3 — Sign the remote in again

1. On the **Remote** tab, click **Remote Manager**, then **Edit** on the OneDrive remote's card. You can also click the **gear icon** of an Explorer pane that shows the remote ([Edit Remote Settings](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager#edit-remote-settings)).
2. If you use your own app, click **Show advanced options** and check that **client_id** and **client_secret** still hold your values.
3. Click **Save**. Your browser opens Microsoft's sign-in page.
4. Sign in with the account that owns this OneDrive, with your new password, and complete MFA if asked.
5. When the browser shows rclone's success page, close the tab and return to RcloneView.

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-02.png" alt="RcloneView Add Microsoft OneDrive dialog on macOS with advanced options open: the client_id field with the hint Leave blank normally, client_secret, token, auth_url, token_url, client_credentials set to false, region global, and Hide advanced options" class="img-large img-center" />

The OneDrive form, shown above while adding a remote, has the same advanced fields in **Edit Remote**. With rclone's default app, leave **client_id** empty.

You should now see the remote's folders in the Explorer again. If the remote still fails, delete it in **Remote Manager** and add it again with the same name (**+ New Remote** → **Microsoft OneDrive** → **Add Remote**), so saved jobs that use that remote name keep working.

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-01.png" alt="RcloneView Add Microsoft OneDrive form on macOS with the Remote name field set to Work OneDrive, Launch CLI Terminal, Show advanced options, and the Cancel and Add Remote buttons" class="img-large img-center" />

Prefer the command line? The **Terminal** tab runs rclone directly, so `rclone config reconnect WorkOneDrive:` (with your remote name) does the same ([rclone config reconnect](https://rclone.org/commands/rclone_config_reconnect/)).

### Step 4 — Run the failed job again

1. In **Job Manager**, select the job and click **Run**.
2. Watch the **Transfer** tab until it finishes.

You should now see a new run with the status **Completed** in the job's history. Files copied before the failure are skipped, so the re-run only moves what was missing.

## Confirm it's fixed

1. Browse two or three folders of the remote in the Explorer.
2. Check that the latest run in Job History shows **Completed**.
3. If you added `offline_access` in Step 2, wait more than an hour and browse the remote again. It should still load without a new sign-in.

<RvCta title="Reconnect OneDrive from a form" subtitle="RcloneView re-runs the Microsoft sign-in from Edit Remote and shows failed runs in Job History, so a revoked token is spotted and fixed without rclone config prompts." bullets={["Sign in again from Edit Remote", "Errored runs listed in Job History", "Email alerts with your own SMTP"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Prevent it next time

- **Make password changes a reminder.** Every password change or reset revokes the token. Sign the remote in again the same day.
- **Use the remote at least monthly.** A remote left idle for 90 days loses its refresh token. Job Scheduling (PLUS — included in the 14-day free trial) runs the backup every night, which also keeps the token in use. Scheduled jobs run from RcloneView's main window, so keep the app running (it can sit in the system tray).
- **Get told when a run fails.** In Settings → **Interfaces & Notifications** → **Email notifications**, switch on **Send email when job completes**, keep **Email Service Type** on **Own SMTP Server** (Free), and add your address under **Notification recipients**. No SMTP server? The RcloneView Email Relay (PLUS) sends the email without one. Emails for scheduled runs need Job Scheduling.
- **Own app? Keep `offline_access`.** Without it there is no refresh token, and the remote fails every hour.

## Still stuck?

Collect a log and ask for help:

1. Open Settings → **Embedded Rclone** and turn on **Enable rclone Logging**.
2. Set **Log level** to DEBUG.
3. Click **Restart Embedded Rclone**.
4. Run the failing job again.
5. Click **Open log folder** to find the file, and send it to rcloneview@bdrive.com or post it, with tokens and passwords removed, on the [RcloneView forum](https://forum.rcloneview.com).

## FAQ

**Does copying my rclone.conf to a second computer cause this?** Not by itself. Microsoft says refresh tokens replace themselves on every use and old ones are not revoked when used ([Microsoft](https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens)). Revocations come from the password and admin events listed above.

**Will I lose files or job settings?** No. Signing in again only replaces the token. Your files stay in OneDrive and your jobs keep pointing at the same remote name.

## What's free and what needs PLUS

- Edit Remote, Remote Manager and signing in again: Free.
- Job History, the Log tab and the Terminal tab: Free.
- Email notifications with your own SMTP server: Free. RcloneView Email Relay: PLUS.
- Job Scheduling: PLUS.

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

Set up the email alert now, so the next revoked token reaches your inbox the same morning: [Email SMTP Job Notifications](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview).

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [Microsoft Entra authentication and authorization error codes](https://learn.microsoft.com/en-us/entra/identity-platform/reference-error-codes) · [Refresh tokens in the Microsoft identity platform](https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens) · [Scopes and permissions in the Microsoft identity platform](https://learn.microsoft.com/en-us/entra/identity-platform/scopes-oidc) · [rclone: Microsoft OneDrive](https://rclone.org/onedrive/)

---

**Related Guides:**

- [Add and Manage Remote Storages in RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [Email SMTP Job Notifications](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [Fix OneDrive 429 Throttling Errors](https://rcloneview.com/support/blog/fix-onedrive-throttling-429-errors-rcloneview)

<CloudSupportGrid />
