---
slug: archive-finished-video-projects-free-up-editing-drive-rcloneview
title: "Editing Drive Full? Archive Finished Video Projects to the Cloud and Check Nothing Is Missing"
authors:
  - jay
description: "Archive finished video projects to Backblaze B2 or Google Drive with RcloneView, compare both sides, then clear your editing drive without losing a clip."
keywords:
  - "Editing drive full? Archive finished video projects to the cloud and check nothing is missing"
  - archive video projects to cloud
  - editing drive full
  - what to do with raw footage after a project
  - archive finished Premiere Pro projects
  - Backblaze B2 video archive
  - Google Drive raw footage archive
  - verify backup before deleting footage
  - compare local folder with cloud
  - free up editing SSD
tags:
  - RcloneView
  - video-production
  - archive
  - backblaze-b2
  - google-drive
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Editing Drive Full? Archive Finished Video Projects to the Cloud and Check Nothing Is Missing

:::tip[Quick answer]

- Copy the finished project folder to Backblaze B2 or Google Drive, run Folder Compare until nothing is left-only or different, test one clip, and delete the local folder last.
- Six steps, no terminal. Have the project folder and your cloud login or B2 keys ready.
- Copy, Dry Run and Folder Compare are Free. Running uploads overnight on a timer is Job Scheduling (PLUS).

:::

The video is published, the client has signed off, and 400 GB of 4K footage is still sitting on the SSD you need for the next edit. You don't want to throw it away, because the clip you delete is the one someone asks for in March. You also don't want to find out then that half the folder never uploaded.

<!-- truncate -->

## Before you start

- **RcloneView 1.7 or later** on the editing computer (Windows, macOS, or Linux with a desktop).
- **A finished project.** Nothing should still be rendering or saving into the folder.
- **Room in one of these clouds** (third-party facts as of January 2027):

| | Backblaze B2 | Google Drive |
|---|---|---|
| What you need | A bucket, an Application Key ID and an Application Key ([Backblaze](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)) | A Google account with enough free storage |
| Worth knowing | You manage buckets and keys yourself | Each user can upload 750 GB within 24 hours, and a file can be up to 5 TB ([Google](https://support.google.com/a/answer/172541)) |
| Good fit | A long-term archive you rarely open | Projects you share with a client or co-editor |

A 3 TB backlog therefore uses up four daily upload allowances on Google Drive, whatever your connection.

## Step 1 — Put the whole project in one folder

A comparison can prove that a folder arrived. It can't tell you that the music track was in **Downloads** all along.

1. Open the project in your editor and look for media stored outside the project folder: music, logos, voice-over, stock clips, LUTs. Copy those files in and relink them.
2. Delete what the editor can rebuild, such as proxies, render previews and cache files. Keep the camera originals, the project file and the final export.
3. Close the editor and give the folder a name you can search for later:

```text
E:\Projects\2026-11_lisbon-travel-vlog\
  01_footage\
  02_audio\
  03_graphics\
  04_project-files\
  05_final-export\
```

You should now have one folder that opens without missing media. Cleaning it before the upload matters in Step 4: everything still in it must also be in the cloud.

## Step 2 — Connect the cloud

1. On the **Remote** tab, click **New Remote**.
2. **Backblaze B2:** choose **Backblaze B2**, enter a **Remote name** such as `ProjectArchive`, put the Key ID into **account** and the Application Key into **key**, and click **Add Remote**. The [Backblaze B2 guide](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) shows the form.
3. **Google Drive:** choose **Google Drive** and sign in when the browser opens. If the form warns about rclone's shared client ID, [create your own](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) before a multi-terabyte upload.

You should now be able to open the remote in an Explorer pane.

## Step 3 — Copy the project, with a preview first

Use **Copy**, not **Sync** and not a move. Sync mirrors deletions, so clearing the local folder later and syncing again would empty the archive too.

1. Open the project folder in the left pane. In the right pane, open the place it should go, for example `ProjectArchive:my-videos/2026-11_lisbon-travel-vlog`. Use **New Folder** in the right-click menu if it doesn't exist yet.
2. On the **Home** tab, click **Copy**. In **Configure Storage**, check that **Source** is the editing drive and **Destination** is the cloud folder.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="RcloneView Sync window at Configure Storage with Source, Destination, Add Destination and an orange warning that a sync may delete existing data in the destination folder" class="img-large img-center" />

*This is the **Sync** window between two clouds. If you see this orange warning while archiving, close the window and click **Copy** instead.*

3. Click **Next** to reach **Advanced Settings**, then click **Dry run**.
4. Read the result. The transfer size should be close to the size of your project folder, and the number of files to be deleted should be 0.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Dry run result in RcloneView with the amount to be transferred, 0 files and 0 dirs to be deleted, the number of files, a See details link and the buttons Cancel and Run" class="img-large img-center" />

5. Click **Run**.

You should now see the clips in the **Transfer** tab. If the upload is cut off, run the same copy again: finished files are skipped.

## Step 4 — Compare the two folders

"Completed" tells you the job ended. Folder Compare shows you both sides, file by file.

1. Keep the local project folder on the left and the cloud folder on the right, and click **Compare** on the **Home** tab.
2. Read the **Comparison Completed** summary.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Comparison Completed window in RcloneView reading Left Only 10 files, Right Only 0 files, Different Files 0 files, Identical Files 27 files" class="img-large img-center" />

**Left Only** and **Different Files** must both be 0. The example above fails: ten files exist on the left side and nowhere else.

3. To find the missing files, click the **Show left-only files** icon next to **Display**. Select them and click **Copy →**.

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="RcloneView Compare window with green arrows beside music and photo files that have no match on the right side, and the Use hashes for comparison checkbox at the top" class="img-large img-center" />

4. Click **Reload** and read the numbers again.

By default, Folder Compare checks names and **sizes**, not contents. For footage you can't shoot again, tick **Use hashes for comparison** as well. Your computer then has to read every local file, so leave it running over lunch. It works for both clouds here, because rclone supports SHA1 on B2 and MD5 on Google Drive ([rclone overview](https://rclone.org/overview/)).

You should now see 0 left-only and 0 different files. The [Compare guide](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents) explains the other icons.

## Step 5 — Bring one clip back

1. Create a folder outside the project, such as `E:\RestoreTest`, and open it in the left pane.
2. Drag one large camera file and the project file from the cloud pane into it. Dragging between different remotes copies, so the archive stays complete.
3. Play the clip, then check that the project file opens.

You should now know how a restore works, before you need one.

## Step 6 — Clear the editing drive

Go on only if Step 4 ended with 0 left-only and 0 different files.

1. In the local pane, right-click the project folder. Read the path once more: it must be the editing drive, not the cloud.
2. Click **Delete** and confirm.

You should now see the free space go up in the path bar. If you delete in File Explorer or Finder instead, empty the Recycle Bin or Trash to get the space back.

<RvCta title="Archive the project, then prove it arrived" subtitle="RcloneView copies a finished project to Backblaze B2 or Google Drive and lists any file that is missing before you delete the original." bullets={["Dry Run shows the copy first", "Folder Compare by size or hash, free", "Overnight uploads with Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Check that it worked

- The cloud folder opens in RcloneView and shows the same subfolders you had in Step 1.
- The copy is marked **Success** in the **Transfer** tab, and the **Failed/Canceled** filter there lists nothing from it.
- Your editing drive shows the space back, and the test clip plays.

Add a line to a spreadsheet or text file with the project name, date, client and cloud path. In two years that list will be quicker than browsing.

## Go further

- **Upload a backlog at night.** Use **Save to Jobs** in the Copy window, then set a time with Job Scheduling (PLUS — included in the 14-day free trial). For a multi-terabyte archive on Google Drive, each daily run continues where the limit stopped the last one. RcloneView must be running at that hour; see the [scheduling guide](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).
- **Keep proxies on the drive, but out of the comparison.** Folder Compare with Filter (PLUS) skips folders by rule. Add `Proxies/` and they no longer count as left-only.

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| **Left Only** isn't 0 after the copy | Some files failed, or were added later | Copy them from the Compare window, then click **Reload** |
| **Different Files** isn't 0 | The project was saved or exported again after the upload | Close the editor, run the copy again, compare again |
| **Google Drive daily upload limit reached** | You passed about 750 GB in a day | Run the copy again the next day. [How the limit works](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview) |
| `can't copy - source file is being updated` | A render or export is still writing the file ([rclone docs](https://rclone.org/local/)) | Wait for it to finish, then run the copy again |
| B2 answers with a 401 error | The account ID was entered instead of the Application Key ID ([rclone docs](https://rclone.org/b2/)) | Edit the remote and put the Key ID into **account** |

## FAQ

**Can I reopen a project straight from the cloud?** Plan on copying it back to a local drive first. Editing large footage over the internet depends on your connection, and this workflow doesn't rely on it.

**Should I delete old footage instead?** Sort it by who might ask for it. Client work and reusable B-roll go to the archive. Failed takes from a project nobody will reopen can go before the upload.

**Is one cloud copy enough?** Once you delete the local folder, it is your single copy. For work you can't repeat, click **Add Destination** in **Configure Storage** and send it to a second cloud or an external drive in the same run. Compare each destination before you delete.

## What's free and what needs PLUS

- Backblaze B2 and Google Drive remotes: Free.
- Copy, several destinations and Dry Run: Free.
- Folder Compare by size or hash: Free.
- Job Scheduling: PLUS.
- Folder Compare with Filter: PLUS.

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

Archive your largest finished project today, then protect the one you are editing now: [back up new footage every night](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview).

To look up an archived clip from your phone, use RcloneView Mobile: Free lets you browse & transfer across 68 clouds; PLUS adds streaming, sync, photo backup & free up space. See [what the app does](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud), or get it from [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753).

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [Google: storage and upload limits](https://support.google.com/a/answer/172541) · [Backblaze: app keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) · [rclone: overview of cloud storage systems](https://rclone.org/overview/) · [rclone: Backblaze B2](https://rclone.org/b2/)

---

**Related Guides:**

- [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Synchronize Remote Storages Instantly](https://rcloneview.com/support/howto/rcloneview-basic/synchronize-remote-storages)
- [Back Up Your YouTube Channel's Raw Footage Every Night](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [Send Raw Footage to Your Video Editor's Google Drive](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)
- [Google Drive's 750 GB Daily Upload Limit Explained](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)

<CloudSupportGrid />
