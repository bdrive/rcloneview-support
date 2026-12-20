---
slug: deliver-wedding-photos-to-client-google-drive-or-dropbox-folder-rcloneview
title: "Deliver Final Wedding Photos to a Client's Google Drive or Dropbox Folder (Only the JPEGs) — RAW Files Stay Home"
authors:
  - robin
description: "Deliver final wedding photos to a client's Google Drive or Dropbox folder with RcloneView: a Copy job with RAW filters sends only the JPEGs, checked by Dry Run first."
keywords:
  - deliver final wedding photos to a client's Google Drive or Dropbox folder
  - send wedding photos to client Google Drive
  - deliver photos to client Dropbox folder
  - copy only JPEG files exclude RAW
  - wedding photo delivery from Synology NAS
  - exclude CR3 NEF ARW files sync filter
  - Google Drive shared with me upload photos
  - dry run before delivering photos
  - photographer client delivery workflow
  - RcloneView copy job filters
tags:
  - RcloneView
  - photography
  - google-drive
  - dropbox
  - filters
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Deliver Final Wedding Photos to a Client's Google Drive or Dropbox Folder (Only the JPEGs) — RAW Files Stay Home

:::tip[Quick answer]

- Run a **Copy** job from your edited wedding folder to the client's shared Google Drive or Dropbox folder, with custom filters that exclude your RAW extensions (`.CR3`, `.NEF`, `.ARW`…) and `.xmp` sidecars. Only the JPEGs travel.
- Four steps, no terminal. Have ready: the client's shared folder (they share it with you in Google Drive or Dropbox), your NAS or local edit folder, and RcloneView 1.7 or later.
- The Copy job, Step 3 filters and Dry Run are Free. Saving the filter set as a reusable job is free too; running it on a timer uses Job Scheduling (PLUS).

:::

The wedding was three weeks ago, the edit is done, and the couple has sent you a link to a Google Drive or Dropbox folder called something like `Our Wedding Photos`. Your Synology NAS folder for that wedding holds 600 exported JPEGs sitting next to 2,400 RAW files and their sidecars. You want the 600 in the client's folder and nothing else, without dragging them through a browser upload one batch at a time.

<!-- truncate -->

## Before you start

- **The client's folder.** Sharing is set in Google Drive or Dropbox, not in RcloneView: the client shares the folder with the account you'll sign in with and gives you edit access ([Google Drive sharing](https://support.google.com/drive/answer/2494822), [Dropbox sharing](https://help.dropbox.com/share/share-with-others)). Link expiry and who else can see the folder are also set there.
- **Your edit folder.** On a Synology NAS (connected over WebDAV, SMB or SFTP) or on your local disk, e.g. `Weddings/2026-11-29-Kim-Lee`.
- **Your RAW extensions.** Open the folder in RcloneView's Explorer and note exactly how the extensions are written. Canon `.CR3`, Nikon `.NEF`, Sony `.ARW`, Fujifilm `.RAF`, DNG exports and Lightroom `.xmp` sidecars are the usual set. Case matters (see Step 3).
- **RcloneView 1.7 or later** on Windows, macOS or Linux. Running a job straight from the Dry Run preview arrived in 1.7.
- **Time.** About ten minutes of setup; the upload then takes as long as your connection needs for the JPEGs alone.

## Step 1 — Connect the NAS and the client's folder

1. Click **+ New Remote**. For the NAS, let auto-detection find it and pick **WebDAV**, SMB or SFTP; the [Synology NAS tutorial](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer) lists each field. Skip this if your edits are on a local disk.
2. **Google Drive client:** click **+ New Remote** again, choose **Google Drive** on the **Provider** tab, name it `client-shared`, and on the **Options** tab click **Show advanced options** and set `shared_with_me` to **true**. A folder someone shares with you lives under "Shared with me", not in your My Drive, and this option is what makes it visible ([Auto Login guide](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login), [rclone Google Drive docs](https://rclone.org/drive/)).
3. **Dropbox client:** accept the client's invitation in Dropbox first. A shared folder you've joined appears in your own Dropbox, so your normal **Dropbox** remote lists it.
4. Click **Save** and sign in on the browser page that opens.

You should now see the client's folder at the top of `client-shared`, or among your Dropbox folders.

## Step 2 — Look at both folders side by side

1. In the left pane, open the NAS remote and the wedding folder.
2. In the right pane, open `client-shared` (or Dropbox) and the client's folder.
3. Use the **Type** column to see which files are JPEGs and which are RAW, and note the JPEG count from a folder of exports (the footer shows the file count and total size). You'll check it at the end.

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-01.png" alt="RcloneView on Windows with two Explorer panes: a Google Drive Photos/2025 Summer folder with 12 photos on the left and a Home NAS Family Photos/2025 Summer folder with 6 photos on the right" class="img-large img-center" />

You should now see the mixed wedding folder on one side and the client's empty (or partly filled) folder on the other.

## Step 3 — Create a Copy job that leaves RAW files out

1. With the wedding folder selected on the left and the client's folder on the right, click **Copy** on the **Home** tab.
2. **Configure Storage:** check the source and destination, and give the job a name using only letters, digits, `-` and `_`, such as `Kim-Lee-delivery`. A **Copy** adds files to the client's folder and never deletes anything already there, which is what you want in a folder the client also uses.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Configure Storage step of the RcloneView job dialog on Windows, with a Google Drive source, an alias remote named MEGA as destination, and the direction notice" class="img-large img-center" />

3. **Advanced Settings:** leave the defaults.
4. **Filtering Settings:** under the custom filters, add one rule per RAW extension:

```
.CR3
.cr3
.NEF
.ARW
.RAF
.DNG
.xmp
```

Each rule excludes files with that extension, the same way the guide's `.iso` example excludes every `.iso` file ([Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)). rclone filter patterns are case sensitive by default, so `.CR3` does not catch `.cr3`; add both spellings if your folder mixes them ([rclone filtering](https://rclone.org/filtering/)). Save the rule set as a filter preset so the next wedding takes one click.

<img src="/support/images/en/howto/rcloneview-basic/jobs-filtering-setttings-details.png" alt="Filtering Settings step of a job in RcloneView with file size, file age and folder depth fields, predefined filters and custom filter rules" class="img-large img-center" />

You should now see your RAW rules listed under the custom filters. Skip the last step of the dialog for a one-off delivery.

## Step 4 — Dry run, then run from the preview

1. Click **Dry run**. Nothing is uploaded; RcloneView lists what the job would copy.
2. Read the summary line: the file count should match the JPEG count from Step 2, and the size should be the size of the JPEGs, not of the whole shoot. Click **See details** and scroll: no `.CR3` or `.xmp` should appear.
3. If the numbers look right, click **Run** in the preview. It runs exactly the job you just previewed.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="RcloneView Dry run result reading On the MEGA: 7 MB will be transferred, 0 files deleted, 10/10 files, with Run and Cancel buttons" class="img-large img-center" />

You should now see the copy running in the **Transfer** tab, with a file count close to the JPEG count.

If the dry run shows RAW files, a rule is missing or uses the wrong case. Click **Cancel**, fix Step 3 and dry run again.

## Check that it worked

1. Wait for the job to finish in the **Transfer** tab.
2. Reload the client's folder in the right pane (F5, or Cmd+R on a Mac) and compare the item count and total size with your JPEG count. Right-click and **Get Size** gives the total.
3. Open the job's history in **Job Manager** (the **History** icon next to the job). The run's **Changed Items** list shows each file as Transferred, and a Failed row if anything didn't make it ([Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)).

<RvCta title="Send the JPEGs, keep the RAWs" subtitle="Copy only the delivery files from your NAS into a client's shared Google Drive or Dropbox folder, with a Dry Run first." bullets={["Exclude rules per file extension", "Dry Run then Run from the preview", "Free on Windows, macOS and Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

Then tell the couple their photos are in. They open the folder in Google Drive or Dropbox as usual and don't need RcloneView. Keep your own archive copy of the RAWs and the JPEGs on the NAS; the client's folder is theirs to reorganize or delete.

## Go further

If you deliver in rounds (a sneak peek first, the full set later), click **Save to Jobs** instead of a one-time run, then re-run `Kim-Lee-delivery` from **Job Manager** whenever you export more. A Copy only sends what the client's folder doesn't have yet. For a long edit where you export a few dozen images every evening, **Job Scheduling** (PLUS — included in the 14-day free trial) can run the job every night, and **Email Notifications** can mail you when it finishes: free with your own SMTP server, or through the RcloneView Email Relay (PLUS) with no mail setup. To reuse the delivery job on a new PC, **Job Import & Export** (PLUS, 7-day trial) moves it as a file.

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| The client's folder doesn't appear in `client-shared` | `shared_with_me` isn't set, or you signed in with a different Google account than the one the client shared with | Edit the remote, set `shared_with_me` to **true**, sign in again with the right account |
| Dry run lists `.CR3` or `.xmp` files | A rule is missing or has the wrong case | Add the exact spelling shown in the Explorer, then dry run again ([filters not excluding files](https://rcloneview.com/support/blog/fix-sync-filters-not-excluding-files-rcloneview)) |
| Files fail in the Transfer tab with permission errors | The client gave you view-only access | Ask the client to change your access to edit in Google Drive or Dropbox |
| Dropbox doesn't show the client's folder | The invitation hasn't been accepted | Accept it in Dropbox, then reload the remote |
| "Google Drive daily upload limit reached" | Google stops uploads per account at about 750 GB a day | Run the job again later; files already copied are skipped ([details](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)) |

## FAQ

**Will the job delete anything in the client's folder?** No. A Copy job only adds and updates files. A one-way Sync would remove files the client added, which is why this post uses Copy.

**Where do I set who can see the photos, or a link expiry?** In Google Drive or Dropbox. RcloneView copies the files; sharing settings and link expiry for the client's folder stay with the cloud service.

**Do I need to download the edits to my computer first?** No. The job reads from the NAS and writes to the cloud folder in one pass.

## What's free and what needs PLUS

- Remotes, dual-pane Explorer and the Copy job run by hand: Free
- Step 3 filters and filter presets: Free
- Dry Run and Run from the preview, Job History with Changed Items: Free
- Job Scheduling and Job Import & Export: PLUS
- Email Notifications: Free with your own SMTP; RcloneView Email Relay is PLUS

PLUS features are included in the 14-day free trial (Job Import & Export also has its own 7-day trial). See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

Save the filter preset and the delivery job now, so the next wedding only needs a new source and destination. The [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) guide covers saving and editing jobs. Clients sending you phone photos from the day? RcloneView Mobile lets you browse & transfer across 68 clouds for free, and adds streaming, sync, photo backup & free up space with PLUS: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) — see [RcloneView Mobile for your phone](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [Share files from Google Drive](https://support.google.com/drive/answer/2494822) · [Dropbox: share files and folders](https://help.dropbox.com/share/share-with-others) · [rclone filtering (case sensitivity)](https://rclone.org/filtering/) · [rclone Google Drive backend (`shared_with_me`)](https://rclone.org/drive/)

---

**Related Guides:**

- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Effortless Synology NAS Integration with RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [Move Last Season's Weddings Off Your NAS to Cold Storage](https://rcloneview.com/support/blog/cold-archive-last-seasons-weddings-off-your-nas-batch-template-rcloneview)
- [3-2-1 Backup at Home: A NAS Plus One Cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Fix Sync Filters Not Excluding Files](https://rcloneview.com/support/blog/fix-sync-filters-not-excluding-files-rcloneview)

<CloudSupportGrid />
