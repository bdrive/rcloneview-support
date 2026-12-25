---
slug: rcloneview-wizard-first-cloud-backup-in-minutes
title: "rclone for Beginners: Your First Cloud Backup in Minutes with the Wizard — Step by Step in RcloneView"
authors:
  - jay
description: "rclone for beginners: use the RcloneView Wizard to connect Google Drive or OneDrive, preview the copy and run your first cloud backup without a terminal."
keywords:
  - "rclone for beginners: your first cloud backup in minutes with the Wizard"
  - rclone for beginners
  - first cloud backup
  - rclone GUI for beginners
  - rclone without command line
  - back up Documents folder to Google Drive
  - back up PC to OneDrive
  - rclone setup wizard
  - RcloneView Wizard
  - rclone dry run preview
tags:
  - RcloneView
  - backup
  - rclone
  - guide
  - google-drive
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# rclone for Beginners: Your First Cloud Backup in Minutes with the Wizard — Step by Step in RcloneView

:::tip[Quick answer]

- Open **Wizard** on the **Home** tab, pick **Backup**, sign in to Google Drive or OneDrive in your browser, choose a folder and a destination, read the preview, and run it.
- Six steps, no terminal. Have your cloud account's password ready and one folder in mind. rclone comes with RcloneView, so there is nothing else to install.
- The Wizard, the preview and repeat runs are Free. Running the backup on a schedule is Job Scheduling (PLUS).

:::

Your documents live on one computer, and you have read that rclone can copy them to dozens of clouds. Then you opened the manual. One Linux user [wrote on the rclone forum](https://forum.rclone.org/t/make-rclone-more-user-friendly-with-a-little-effort/53911) in June 2026 that they got rclone working only after two unsuccessful attempts. This guide gets one real folder backed up first, and leaves the options for later.

<!-- truncate -->

## What's new

The Wizard is a guided setup that takes you from an empty app to a finished task. It is in RcloneView 1.5 and later on Windows, macOS and Linux, and it opens by itself the first time you start the app. The interactive demos arrived in 1.6. With 1.7 or later, you can also start a saved job straight from its Dry run preview.

There are six tasks to choose from: **Mount**, **Secure Your Cloud (Crypt)**, **Backup**, **Sync**, **Compare** and **Browse**. This guide uses **Backup**, a one-way copy. Your originals stay where they are, and nothing at the destination is deleted.

## Before you start

- RcloneView 1.7 or later, from the [download page](https://rcloneview.com/src/download.html).
- A Google Drive or OneDrive account with enough free space.
- One folder to back up. Start small, for example with `Documents/Taxes`.
- A different place for the copy. If your Documents folder already syncs to OneDrive, send this backup to Google Drive.

The Wizard's first screen says it "takes about 3 minutes". That is the setup; the upload itself depends on your folder and connection.

## Step 1 — Open the Wizard and choose Backup

1. Start RcloneView. If the Wizard isn't already open, click **Wizard** on the **Home** tab.
2. Under "What would you like to do?", click **Backup**.
3. Click **Next**.

<img src="/support/images/en/captures/windows/wizard-win-dark-01.png" alt="Welcome to RcloneView screen of the Wizard with six tasks: Mount, Secure Your Cloud (Crypt), Backup, Sync, Compare and Browse, with Demo chips and an All demos button" class="img-large img-center" />

You should now see **Select Cloud Provider**. The **Demo** chip on the Backup card opens a [walkthrough of this task](https://rcloneview.com/demo/backup-demo) in your browser.

## Step 2 — Pick the cloud that will hold the backup

1. Click **Google Drive** or **Microsoft OneDrive**, or type a name in **Search Provider**.
2. Click **Next**.
3. Give the connection a short name, such as `my-google-drive`. This is how the cloud appears everywhere in RcloneView. rclone calls such a connection a "remote".

<img src="/support/images/en/captures/windows/wizard-win-dark-02.png" alt="Select Cloud Provider step of the Wizard with a search box, category tabs and provider cards including Google Drive, Microsoft OneDrive and Dropbox, plus a Skip remote setup link" class="img-large img-center" />

If you connected your cloud earlier, click **Skip remote setup** instead and go to Step 4.

## Step 3 — Sign in and let the Wizard verify it

1. Continue. Your browser opens the sign-in page of Google or Microsoft.
2. Sign in with the account that should hold the backup, and allow access.
3. Go back to RcloneView. The Wizard tests the connection.

You should now see the checks pass: connect, authenticate, and list the top folder. You type your password on the provider's own page, not into RcloneView. More: [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login).

## Step 4 — Choose the source and the destination

1. **Source:** pick your local disk, then open the folder you want to back up, for example `Documents/Taxes`.
2. Click **Next**.
3. **Destination:** pick the cloud you just connected.
4. Open the folder that will hold the copy, or create one there, for example `Backup/Taxes`.
5. Click **Next**.

You should now have your computer as the source and the cloud as the destination. Check this twice: if the two are swapped, the copy runs in the wrong direction.

Use a separate destination folder for each source. rclone copies [the contents of the source folder](https://rclone.org/commands/rclone_copy/), not the folder itself, so two backups aimed at the same place would mix.

The next screen offers filters for file size, age and folder depth. Leave the defaults and click **Next**.

## Step 5 — Read the preview

The Wizard now does a real dry run. It lists what it would copy, and nothing has left your computer yet. Look at three things:

- **The files to copy.** Is this roughly how many you expected?
- **The files to delete.** For a Backup this should be 0.
- **The names.** Do you recognize them, or is this the wrong folder?

If something is off, go **Back** and correct the folder. You can also cancel the preview while it runs.

## Step 6 — Run the backup

1. Click **Execute**.
2. Follow the progress in the **Transfer** tab at the bottom of the main window.

You should now see your files counted off as they arrive. The Wizard has also saved your answers as a job in **Job Manager**, so you won't have to go through these screens again for this folder.

## Check that it worked

1. In an Explorer pane, open a new tab with **+** and choose your cloud.
2. Go to `Backup/Taxes`. Open the source folder in the other pane.
3. Compare the footers: the file count and total size should match. They cover one folder level, so check subfolders with right-click > **Get Size** in both panes.
4. Right-click one file in the cloud folder, choose **Download**, and open it.

If the destination already held other files, its count will be higher. Backup leaves those alone.

<RvCta title="Finish your first backup today" subtitle="The RcloneView Wizard connects your cloud, shows what will be copied, and saves the backup as a job you can run again." bullets={["Browser sign-in for Google Drive and OneDrive", "Preview before anything is copied", "Free on Windows, macOS and Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Go further

### Run it again next week

1. On the **Home** tab, click **Job Manager** and select the job.
2. Click **Dry run** and read the summary.
3. Click **Run** in the preview to start exactly that job.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Dry run summary in the Sync dialog reading 7 MB will be transferred, 0 files, 0 dirs will be deleted, 10/10 files will be transferred, with See details, Cancel and Run" class="img-large img-center" />

The screenshot shows this summary in the Sync dialog with another cloud. Files that haven't changed are skipped, so a repeat run copies only what is new or edited. More in [Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job).

### Let it run by itself

Job Scheduling (PLUS — included in the 14-day free trial) runs the job for you:

1. In **Job Manager**, select the job and click **Edit Job**.
2. Go to **Step 4: Scheduling** and use the **Simple** mode to run it every day or every week.
3. Click **Simulate** to see the next run times, then **Save**.

You should now see the next run under **Upcoming Schedule**. RcloneView has to be running at that time: see [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).

**Edit Job** also has **Keep old versions** (PLUS), under **Advanced Settings**. If you edit a file, the next backup replaces the older copy in the cloud. With this on, the older copy moves to a dated folder first.

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| The sign-in finishes, but the connection check fails | You signed in with another account or didn't allow access | Go **Back** and sign in again with the right account |
| The Wizard won't accept the connection name | A remote with that name already exists | Type a new name, or use **Skip remote setup** to work with the existing one |
| Documents, Desktop or Downloads looks empty on a Mac | macOS hasn't given RcloneView access to those folders | Follow [Can't See Local Folders on Mac](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac), then restart RcloneView |
| Google Drive is slow or fails with a 403 error | The remote uses rclone's shared client ID, which many people share | Add your own later in **Edit Remote**: [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) |
| The preview lists far more than you expected | The source is one folder too high | Go **Back** and open the exact folder |

The client ID row matters if you plan to stay with Google Drive. rclone's author [posted in November 2026](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) that Google will rate-limit the shared one heavily from April 1, 2027.

## FAQ

**Doesn't rclone have its own GUI?** Yes. The command [`rclone gui`](https://rclone.org/gui/) opens a web page in your browser, and you keep the terminal window open while you use it. RcloneView is an independent desktop app built on rclone, with this Wizard and saved jobs in its own window.

**Should I pick Backup or Sync?** Backup. Sync makes the destination match the source, which includes deleting files there. See [Copy vs Sync vs Move](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview).

**Can the Wizard also give me a cloud drive that opens at startup?** Yes. Choose **Mount** instead. Mounting is Free, and the **Auto mount** (PLUS) switch in that step reconnects the drive when RcloneView starts.

## What's free and what needs PLUS

- The Wizard, with all six tasks and the demos: Free.
- Dry run, and **Run** from its preview: Free.
- Saved jobs you start by hand, and Job History: Free.
- Job Scheduling, Keep old versions and Auto mount: PLUS.

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

You have one folder in the cloud and a job that can repeat it. Add the next folder with the Wizard, or set it up in the job window: [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [rclone copy](https://rclone.org/commands/rclone_copy/) · [rclone gui](https://rclone.org/gui/) · [rclone forum: Make Rclone more user friendly](https://forum.rclone.org/t/make-rclone-more-user-friendly-with-a-little-effort/53911) · [rclone forum: Google Drive users, action required](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**Related Guides:**

- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [Copy vs Sync vs Move: Which One Deletes Files? (Cloud Backup Basics)](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)
- [3-2-1 Backup at Home: A NAS Plus One Cloud, Set Up from Your Desktop](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Create your own Google Drive client ID for rclone — step by step (2026)](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)

<CloudSupportGrid />
