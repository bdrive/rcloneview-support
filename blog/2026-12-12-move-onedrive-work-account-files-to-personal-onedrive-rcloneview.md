---
slug: move-onedrive-work-account-files-to-personal-onedrive-rcloneview
title: "Leaving a Job? Copy Your OneDrive Work Files to Personal OneDrive (Without Downloading) — Step by Step"
authors:
  - robin
description: "Leaving a job? Copy your OneDrive work files to personal OneDrive with RcloneView: two remotes side by side, a Dry run, then one Copy job. No sync client."
keywords:
  - 'Leaving a job? Copy your OneDrive work files to personal OneDrive (without downloading)'
  - copy OneDrive for Business to personal OneDrive
  - move files from work OneDrive to personal OneDrive
  - transfer OneDrive work account to personal account
  - OneDrive business to OneDrive personal without downloading
  - keep my files when leaving a job OneDrive
  - copy between two OneDrive accounts
  - rclone copy OneDrive business to personal
  - RcloneView OneDrive two accounts
tags:
  - RcloneView
  - onedrive
  - microsoft-365
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Leaving a Job? Copy Your OneDrive Work Files to Personal OneDrive (Without Downloading) — Step by Step

:::tip[Quick answer]

- Add your work OneDrive and your personal OneDrive as two remotes in RcloneView, preview with **Dry run**, then run one **Copy** from the work folder to a folder in your personal account.
- Five steps, about 15 minutes of setup plus the transfer time. You need both Microsoft sign-ins, and the work account must still be active. No terminal, and nothing is saved to your hard drive.
- Both remotes, the Copy job, Dry run, filters and Folder Compare are Free. A nightly re-run until your last day uses Job Scheduling (PLUS).

:::

Your notice period has started, and your work OneDrive holds years of your own material: a CV, training certificates, personal notes, maybe 300 GB of it. Microsoft's suggested route is to sync both accounts to your PC and copy folder to folder, which needs that much free disk space and a lot of patience. Here is how to copy cloud to cloud from one window instead.

<!-- truncate -->

## Before you start

- **Check your employer's data policy first.** Copy only what is yours. Microsoft's own page says documents with confidential information or intellectual property remain the property of your employer and must not be copied unless their policies or the law permit it ([Microsoft Support](https://support.microsoft.com/office/7dbda93c-71e6-483f-8914-ad445554cd31), as of December 2026). If in doubt, ask IT or HR.
- **Do it before your last day.** Once the work account is disabled, RcloneView can no longer sign in to it.
- **RcloneView 1.7 or later** on Windows, macOS or Linux, on a computer that can stay on during the transfer.
- **A personal Microsoft account** with enough free OneDrive space for what you copy.
- **Know how the copy travels.** This is not a server-side copy between Microsoft accounts. RcloneView reads each file from the work account and uploads it to the personal one through your computer's internet connection. The files are not stored on your disk, but your connection carries the data twice (down and up).

## Step 1 — Add your work OneDrive as a remote

1. On the **Remote** tab, click **+ New Remote** and choose **Microsoft OneDrive**.
2. Enter a **Remote name** such as `WorkOneDrive` (no spaces keeps it tidy in job names).
3. Click **Add Remote**. Your browser opens Microsoft's sign-in page.
4. Sign in with your work account and accept the permissions.

You should now see the remote open in an Explorer pane with your work files. If Microsoft shows "Need admin approval" instead, your tenant blocks user consent; see [the fix for "Need admin approval"](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview). The [Auto Login guide](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) covers the OAuth flow in detail.

## Step 2 — Add your personal OneDrive as a second remote

1. Click **+ New Remote** again and choose **Microsoft OneDrive**.
2. Name it `PersonalOneDrive` and click **Add Remote**.
3. On Microsoft's sign-in page, pick your personal account. If the browser signs you straight in as the work account, choose to use another account, or copy the sign-in link into a private browser window.

You should now have two remotes. Open the work remote in the left pane and the personal remote in the right pane, the same two-pane view shown here with other clouds:

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="RcloneView on Windows in dark mode with two Explorer panes side by side, a Google Drive root folder list on the left and a MEGA root folder list on the right" class="img-large img-center" />

The breadcrumb path bar of the right pane shows the free space of your personal OneDrive ("`{size} free`"). In the left pane, right-click the folders you plan to copy and choose **Get Size** to compare.

## Step 3 — Create a destination folder in your personal OneDrive

1. In the right pane, right-click and choose **New Folder**.
2. Name it after where the files came from, for example `From-Contoso-Work`.

You should now see the empty folder in your personal OneDrive. Keeping the copy in its own folder means nothing in your personal files gets overwritten.

For a handful of files, you can stop here: drag them from the left pane onto this folder. Between different remotes, drag and drop is a copy, so the work originals stay where they are ([File Management guide](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage)). For whole folders, use a Copy job (Step 4): it shows a preview first and keeps a record.

## Step 4 — Set up the Copy and preview it with Dry run

1. On the **Home** tab, click **Copy**.
2. In **Configure Storage**, pick the work folder as the source (for example `WorkOneDrive:Documents/Personal`) and `PersonalOneDrive:From-Contoso-Work` as the destination.
3. Click **Next** to **Advanced Settings** and keep the defaults.
4. Click **Next** to **Filtering Settings**. Under the custom filters, exclude anything that belongs to your employer, for example a folder rule such as `Clients/` (all `Clients` folders) or a file type such as `.pst`.
5. Click **Dry run**.

The **Configure Storage** step looks like this. The screenshot was taken in the **Sync** dialog with Google Drive and MEGA; the **Copy** dialog has the same step, with your two OneDrive remotes in their place.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="RcloneView Configure Storage step on Windows with Google Drive as Source, MEGA as Destination, and the sync direction and warning text below them" class="img-large img-center" />

You should now see the preview: the list of files that would be copied and the number of files to be deleted, which must be zero for a Copy. Scan the list for anything confidential before you go on. Use **Copy**, not **Sync**, for this task: Sync makes the destination identical to the source and deletes files from it that are not in the source.

## Step 5 — Run the copy

1. In the Dry run preview, click **Run**. It runs exactly the job you previewed.
2. Watch the **Transfer** tab at the bottom: progress, speed and the number of files.
3. To re-run the same copy later (for example after a last tidy-up), save the setup as a job with **Save to Jobs** and run it again from **Job Manager**. A re-run skips files that are already there and unchanged.

You should now see the transfer finish in the **Transfer** tab, with the completion time in **Completed at**.

<RvCta title="Copy between two OneDrive accounts" subtitle="Open your work and personal OneDrive side by side in RcloneView and copy whole folders with a Dry run preview first, no sync client and no local disk space needed." bullets={["Two OneDrive remotes in one window", "Dry run shows every file first", "Nightly re-runs with Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Check that it worked

1. On the **Home** tab, click **Compare** and compare the work source folder with `PersonalOneDrive:From-Contoso-Work`.
2. Turn on **Show left-only files** and **Show different files**. An empty result means everything arrived; any files listed can be copied across with **Copy right**.
3. In **Job Manager**, click the **History** icon next to the job: the run shows **Completed** with the total size and number of files.

Microsoft treats the copies as new files, so details such as "Date created" and "Modified By" are not kept, and anything you had shared from the work account has to be shared again from your personal account ([Microsoft Support](https://support.microsoft.com/office/7dbda93c-71e6-483f-8914-ad445554cd31)).

## Go further

If you are still working for a few weeks, schedule the saved job with Job Scheduling (PLUS — included in the 14-day free trial) so new personal files are picked up every night until your last day. Step 4 of the job dialog sets **Simple** mode, for example **Every day**; see [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution). Turn on email alerts in Settings → **Interfaces & Notifications** with **Own SMTP Server** (Free), or the RcloneView Email Relay (PLUS) if you have no SMTP server, so you hear about a failed night.

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| "Need admin approval" in the browser when adding the work remote | Your tenant does not let users consent to apps | An admin has to approve; see [the admin approval fix](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview) |
| The browser signs in to the wrong account | The browser is already signed in to the work account | Pick the other account on Microsoft's page, or use a private window, then add the remote again |
| Some files fail and Job History shows **Errored** with path length errors | The full path in the personal OneDrive is longer than OneDrive allows | Use a shorter destination folder name; see [OneDrive path too long errors](https://rcloneview.com/support/blog/fix-onedrive-path-too-long-errors-rcloneview) |
| The run slows down or reports 429 errors | Microsoft throttles heavy traffic | Lower **Number of file transfers** in **Advanced Settings**; see [OneDrive throttling 429 errors](https://rcloneview.com/support/blog/fix-onedrive-throttling-429-errors-rcloneview) |
| The work remote stops loading after your last day | The work account was disabled | Nothing to fix from your side; copy before you leave |

## FAQ

**Can I move instead of copy, so nothing stays at work?** Copy first and check it with Folder Compare. Removing files from a work account is a decision for your employer, so ask IT before you delete anything there.

**Can I copy the files to Google Drive or a USB drive instead?** Yes. Add that remote (or pick a local folder) as the destination in Step 4; the steps stay the same.

## What's free and what needs PLUS

- Two OneDrive remotes, the Explorer and drag and drop: Free.
- Copy job with Dry run, filters and Job History: Free.
- Folder Compare: Free.
- Email notifications with your own SMTP server: Free. RcloneView Email Relay: PLUS.
- Job Scheduling: PLUS.

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

Save the copy as a job and learn the rest of the job dialog in [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [Microsoft Support: Copy, transfer or import files to your personal OneDrive](https://support.microsoft.com/office/7dbda93c-71e6-483f-8914-ad445554cd31)

---

**Related Guides:**

- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [Fix OneDrive Path Too Long Errors](https://rcloneview.com/support/blog/fix-onedrive-path-too-long-errors-rcloneview)
- [Email SMTP Job Notifications](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
