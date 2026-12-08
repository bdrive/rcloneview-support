---
slug: cancelling-dropbox-copy-everything-out-and-verify-rcloneview
title: "Cancelling Dropbox? Copy Everything Out First and Verify Nothing's Missing"
authors:
  - robin
description: "Cancelling Dropbox? Copy every folder to Google Drive or OneDrive with RcloneView, then use free Folder Compare to prove nothing is missing before you close the account."
keywords:
  - Cancelling Dropbox? Copy everything out first and verify nothing's missing
  - copy all Dropbox files before cancelling
  - move Dropbox to Google Drive before cancelling
  - Dropbox to OneDrive small business
  - verify Dropbox migration nothing missing
  - compare Dropbox and Google Drive folders
  - rclone copy Dropbox GUI
  - leave Dropbox without losing files
  - Dropbox export checklist
tags:
  - RcloneView
  - dropbox
  - google-drive
  - onedrive
  - migration
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Cancelling Dropbox? Copy Everything Out First and Verify Nothing's Missing

:::tip[Quick answer]

- Copy your whole Dropbox to Google Drive or OneDrive with one Copy job, then run Folder Compare on the two folders. When the summary shows **Left Only 0** and **Different 0**, everything arrived.
- 6 steps, no terminal: connect both clouds, build the Copy job, preview it, run it, compare, fix the gaps.
- Remotes, the Copy job, Dry Run, Folder Compare and Job History are Free. Excluding folders from the check needs Compare & Filter (PLUS); a nightly re-run until cutover needs Job Scheduling (PLUS).

:::

You run a small office, the Dropbox renewal is coming up, and the team already works in Google Workspace or Microsoft 365. Nobody on staff does IT, and the real fear is not the copy itself: it is finding out three months later that a client folder never made it across.

<!-- truncate -->

## Before you start

- **RcloneView 1.7 or later** on one Windows, macOS or Linux computer. Files travel Dropbox → this computer → the new cloud, so keep it awake and online during the copy.
- **The Dropbox login** of the account that owns the files, and the login for the destination (Google Drive or OneDrive).
- **A target folder** in the new cloud, for example `Dropbox-Archive` at the top of Google Drive. Keeping the copy in its own folder makes the check in Step 5 clean.
- **Time.** The first copy of a large account can take hours or days. Start it at least a week before the renewal date so you have room to re-run and check.

## Step 1 — Connect Dropbox and the new cloud

1. On the **Remote** tab, click **+ New Remote**.
2. In the **Provider** tab, select **Dropbox**. Enter a remote name such as `OfficeDropbox`. No options are needed for a personal or standard account.
3. Go to the **Save** step and click **Save**. A browser window opens: sign in to Dropbox and allow access.
4. Repeat for the destination: **Google Drive** (name it `OfficeGDrive`) or **Microsoft OneDrive**.

You should now see both remotes in **Remote Manager**, and each one opens in an Explorer pane. If you use Dropbox for Business, set `dropbox_business` to `true` under **Advanced Options** in the **Options** tab, as the [Auto Login guide](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) shows.

## Step 2 — Build one Copy job from Dropbox to the archive folder

Use **Copy**, not **Sync**. Copy only adds and updates files on the destination. That matters during a transition: if someone tidies up Dropbox the night before cutover, a Sync would mirror those deletions into your archive.

1. Open `OfficeDropbox` in the left pane and `OfficeGDrive:Dropbox-Archive` in the right pane.
2. On the **Home** tab, click **Copy**. The job dialog opens at **Configure Storage** with both folders filled in.
3. Check the source (the Dropbox root, or the team folder you are leaving) and the destination.
4. Enter a **Job Name** with letters, numbers, `-` or `_` only, for example `dropbox-exit`.
5. Click **Next**. In **Advanced Settings**, leave the defaults for the first run. Click **Next** past **Filtering Settings**, then **Save to Jobs**.

You should now see `dropbox-exit` in **Job Manager**. The [Create Sync jobs guide](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) explains every field on these pages.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="RcloneView job dialog on Windows at the Configure Storage step, with Google Drive as the source, an alias remote as the destination, and the direction setting with its warning" class="img-large img-center" />

*Demo remotes shown. Your Copy job uses the same Configure Storage page with Dropbox on the left and your archive folder on the right.*

## Step 3 — Preview with Dry run, then run it

1. In **Job Manager**, select `dropbox-exit` and click **Dry run**.
2. Read the preview: the list of files that would be copied. A Copy job lists nothing to delete. Click **See details** if you want the full file list.
3. If it looks right, click **Run** in the preview. It runs exactly the job you previewed.

You should now see the job in the **Transfer** tab at the bottom, with progress, file count and size. If you are copying to Google Drive and the job stops with **Google Drive daily upload limit reached**, that is Google's daily upload cap (about 750 GB). Run the job again the next day: files already copied are skipped.

## Step 4 — Read the result in Job History

1. In **Job Manager**, click the **History** icon next to the job.
2. Check the latest run: **Status** should be **Completed**, with **Files** and **Total Size** filled in.
3. Open the run's details. **Changed Items** lists each file with its action. Look for any row marked **Failed**.

A **Completed** status tells you the job finished. It does not yet prove that every folder you care about is in the archive. That is what the next step is for.

## Step 5 — Compare Dropbox with the archive

Folder Compare is free, and it checks the result from the outside instead of trusting the job's own report.

1. Open `OfficeDropbox` on the left and `OfficeGDrive:Dropbox-Archive` on the right, at the same level you copied.
2. On the **Home** tab, click **Compare**.
3. Wait for the **Comparison Completed** summary. It counts **Left Only**, **Right Only**, **Different** and **Identical** files.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="RcloneView Comparison Completed summary: Left Only 10, Right Only 0, Different 0, Identical 27" class="img-large img-center" />

Read it like this:

- **Left Only** = files still only in Dropbox. This is the number that must reach 0.
- **Different** = the file exists on both sides but the size differs.
- **Right Only** = files only in the archive. That is normal if you added files there yourself.

The comparison checks names and sizes. Dropbox and Google Drive (or OneDrive) store different hash types, according to rclone's [overview table](https://rclone.org/overview/) (as of December 2026), so a hash comparison between them has nothing to match.

You should now see a summary with numbers for each group. In the example above, 10 files are still missing on the right.

## Step 6 — Close the gaps and compare again

1. In the Compare view, click **Show left-only files** and **Show different files** to hide everything that already matches.
2. Select the files (Ctrl+Click or Shift+Click), then click **Copy →** to copy them to the archive. Copied files are marked equal.
3. Run **Compare** again.

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="RcloneView Compare view with three Music files and the files summer_010 to summer_012 marked Left Only with green arrows, and the rest identical" class="img-large img-center" />

You should now see **Left Only 0** and **Different 0**. For many missing files, running the `dropbox-exit` job again is quicker than selecting them by hand. See [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents) for every button in this view.

<RvCta title="Leave Dropbox with proof, not hope" subtitle="RcloneView copies your Dropbox to Google Drive or OneDrive in one job and then compares both sides, so you see a zero before you cancel." bullets={["Copy job with Dry Run preview, free", "Folder Compare counts missing files, free", "Exclude folders from the check (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Check that it worked

Before you cancel, you want three things on screen:

1. **Job History**: the last run of `dropbox-exit` is **Completed** with no **Failed** rows in **Changed Items**.
2. **Compare summary**: **Left Only 0** and **Different 0** for the folders you moved.
3. **Spot check**: open a few files in the archive from an Explorer pane, especially recent ones and large ones.

Run the job and the compare one last time on the day you switch, after the team has stopped saving to Dropbox. Later runs copy only new and changed files, so this final pass is short.

## Go further

Some folders you leave behind on purpose: an old personal folder, a scratch area. They will show up as **Left Only** in every compare. Compare & Filter (PLUS — included in the 14-day free trial) lets you exclude them so the summary only counts what you meant to move:

1. In the Compare screen, click the **Filter** icon.
2. Type the folder rule, for example `Old-Scratch/`, and click **Add**. It appears in the **Others** category.
3. Tick it, click **OK**, and run the comparison again.

If the transition takes a few weeks, Job Scheduling (PLUS) can re-run `dropbox-exit` every night so the archive stays current until cutover: edit the job, go to the **Scheduling** step, choose **Simple** and **Every day**, and click **Simulate** to check the times. RcloneView must be running for a scheduled job to start.

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| `too_many_requests` notices in the log and a slow job | Dropbox refuses too many requests or write operations at once, and rclone waits 15 or sometimes 300 seconds before it continues ([rclone Dropbox docs](https://rclone.org/dropbox/)) | Lower **Number of file transfers** in **Advanced Settings** and re-run. See [Fix Dropbox rate limit errors](https://rcloneview.com/support/blog/fix-dropbox-rate-limit-api-errors-rcloneview) |
| Dropbox Paper documents show as **Different** or arrive as `.html` / `.md` | Paper docs are exported by rclone in another format (`--dropbox-export-formats`, default `html,md`) | Expected. Open the exported files to confirm the content is there |
| Files someone shared with you are missing | Files shared with you one by one are not in your own folders; rclone reaches them only in its read-only `shared_files` mode | Ask the owner for the files, or add the shared folder to your Dropbox before copying |
| **Google Drive daily upload limit reached** | Google's daily upload cap on the destination | Re-run the job the next day; copied files are skipped |
| The job is **Errored** | Some files failed (network, renamed during copy) | Open **Changed Items**, then re-run the job and compare again |

## FAQ

**Do I need the Dropbox desktop app installed?** No. RcloneView signs in to Dropbox through the browser and reads the files from the cloud, so nothing has to be synced to your hard drive first.

**Can I also keep a copy on an external drive?** Yes. **Add Destination** on the **Configure Storage** page gives the Copy job a second destination (free). Compare each one with Dropbox separately.

## What's free and what needs PLUS

- Dropbox, Google Drive and OneDrive remotes: Free.
- Copy job, Dry Run and Job History: Free.
- Folder Compare and copying the missing files from it: Free.
- Compare & Filter (exclude folders from the check): PLUS.
- Job Scheduling (nightly re-runs until cutover): PLUS.

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

Once the compare shows zero, point the team at the new folder and keep the archive read-only for a while. If you also want a second, independent copy, [check and verify cloud file integrity](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview) shows how to compare it the same way.

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [rclone: Dropbox backend](https://rclone.org/dropbox/) · [rclone: Overview of cloud storage systems](https://rclone.org/overview/)

---

**Related Guides:**

- [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Fix Dropbox rate limit and API errors](https://rcloneview.com/support/blog/fix-dropbox-rate-limit-api-errors-rcloneview)
- [Check and verify cloud file integrity](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)
- [Migrate Dropbox Business to Google Workspace](https://rcloneview.com/support/blog/migrate-dropbox-business-to-google-workspace-rcloneview)

<CloudSupportGrid />
