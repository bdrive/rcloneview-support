---
slug: back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview
title: "Back Up Research Data Offsite to S3 or Backblaze B2 and Verify Every File with Checksums — No Command Line"
authors:
  - alex
description: "Back up research data offsite to Amazon S3 or Backblaze B2 with RcloneView, then verify every file with checksums using Enable checksum and a hash-based Folder Compare."
keywords:
  - back up research data offsite to S3 or Backblaze B2 and verify every file with checksums
  - research data offsite backup
  - verify backup with checksums
  - lab data backup Amazon S3
  - Backblaze B2 research data backup
  - MD5 SHA1 checksum verify cloud backup
  - 3-2-1 rule research data
  - folder compare use hashes
  - rclone checksum GUI
  - RcloneView research data
tags:
  - RcloneView
  - backup
  - amazon-s3
  - backblaze-b2
  - university
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Back Up Research Data Offsite to S3 or Backblaze B2 and Verify Every File with Checksums — No Command Line

:::tip[Quick answer]

- Copy the data folder to an S3 or B2 bucket with a Copy job that has **Enable checksum** on, then run **Compare** with **Use hashes for comparison** to confirm every file matches by hash.
- Four steps, no terminal. Have ready: the bucket and its access keys, the data on a local disk or a lab server reachable over SFTP, and RcloneView 1.7 or later.
- Copy jobs, Enable checksum, Folder Compare with hashes, Dry Run and Job History are Free. Nightly runs use Job Scheduling (PLUS); keeping overwritten versions uses Keep old versions (PLUS).

:::

Your lab's instrument output, analysis scripts and the dataset behind next year's paper live on one workstation or a lab server. Two university data-management guides give the same advice: keep three copies on two kinds of storage, one of them offsite ([Indiana University](https://rdc.iu.edu/faqs/storage-compute-analysis/best-practices-for-backing-up-research-data/), [University of Cambridge](https://data.cam.ac.uk/data-management-guide/looking-after-your-data)). Indiana University adds: regularly test that the data can be restored. This post builds the offsite copy and the "is it really all there" check.

<!-- truncate -->

## Before you start

- **Approval for the storage.** The offsite location has to match your data's security classification and be a service your institution approves. Ask your research data office or IT security before uploading anything sensitive. This post doesn't make any compliance claim for S3 or B2.
- **A bucket and keys.** Amazon S3: an Access Key ID, Secret Access Key and the bucket's region ([AWS key guide](https://rcloneview.com/support/howto/cloud-storage-setting/aws-account-info)). Backblaze B2: an Application Key ID and Application Key ([B2 guide](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)).
- **The source.** A folder on your workstation, an external drive, or a lab server you connect to over **SFTP** ([SFTP guide](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)).
- **RcloneView 1.7 or later** on Windows, macOS or Linux. Job retries and Run-from-Dry-Run work from 1.7.
- **Time.** About 15 minutes of setup. The first upload of a large dataset can take hours or days; the hash check afterwards reads every file again.

## Why checksums need a matching hash on both sides

A checksum check only works if both ends can report the **same type** of hash. rclone says it directly: to verify checksums between two storage systems "they must support a common hash type" ([rclone overview](https://rclone.org/overview/)). As of December 2026, that table lists:

| Storage | Hash rclone can read |
|---|---|
| Local disk | All types |
| SFTP server | MD5, SHA-1 (when the server allows it) |
| Amazon S3 | MD5 |
| Backblaze B2 | SHA-1 |
| SMB share | None |

Local disk or SFTP to S3 shares MD5; local disk or SFTP to B2 shares SHA-1. An SMB share has no hash, so a hash comparison from SMB can't prove anything; copy from the lab server over SFTP instead, or from a local disk. For large files, rclone stores the hash as extra metadata on upload: `X-Amz-Meta-Md5chksum` on S3 ([rclone S3](https://rclone.org/s3/)) and `large_file_sha1` on B2 ([rclone B2](https://rclone.org/b2/)). Objects someone uploaded with another tool may lack it, so back up with the same tool you verify with.

## Step 1 — Add the bucket as a remote

1. Click **+ New Remote**.
2. Pick **Amazon S3** (or **Backblaze B2**) on the **Provider** tab.
3. Enter the keys (and the region for S3) on the **Options** tab, name the remote, e.g. `lab-offsite`, and click **Save**.
4. If the data sits on a lab server, add it the same way as an **SFTP** remote.

You should now see `lab-offsite` in an Explorer pane, with your bucket listed. Create a folder such as `lab-backup/2026` inside it.

## Step 2 — Create a Copy job with Enable checksum

1. Open the data folder in the left pane and `lab-backup/2026` in the right pane.
2. Click **Copy** on the **Home** tab. A Copy never deletes anything in the bucket.
3. **Configure Storage:** name the job `lab-offsite-copy` (letters, digits, `-` and `_` only).
4. **Advanced Settings:** tick **Enable checksum**. rclone then compares files by hash and size instead of modification time and size. Keep **Retry the entire operation if it fails this many times** at its default of 3.

<img src="/support/images/en/howto/rcloneview-basic/sync-advanced-settings-details.png" alt="Advanced Settings step of an RcloneView job with transfer counts, the Enable checksum option and the retry count" class="img-large img-center" />

5. **Filtering Settings:** exclude scratch data you don't need offsite, e.g. a `tmp/` folder. Leave it empty to back up everything ([Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)).
6. Click **Save to Jobs**.

You should now see `lab-offsite-copy` in **Job Manager**.

## Step 3 — Dry run, then run

1. In **Job Manager**, select the job and click **Dry run**. Check that the file count and size match the data folder.
2. Click **Run** in the preview to start the real copy.

You should now see progress, speed and file count in the **Transfer** tab. Leave the computer awake until it completes.

## Step 4 — Verify every file with a hash comparison

When the copy has finished, check it independently of the job:

1. Keep the data folder on the left and `lab-backup/2026` on the right.
2. Click **Compare** on the **Home** tab with **Use hashes for comparison** turned on, so files are compared by hash instead of size ([Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)).
3. Read the **Comparison Completed** summary.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="RcloneView Comparison Completed summary on Windows: Left Only 10, Right Only 0, Different 0, Identical 27" class="img-large img-center" />

The result you want: **Left Only 0** and **Different 0**, with every file counted as identical. In the example above, 10 files exist only on the left, so they haven't reached the destination yet.

4. If anything is left-only or different, click **Show left-only files** and **Show different files** to list them, then re-run the job.

## Check that it worked

1. Open **Job Manager** and click the **History** icon next to `lab-offsite-copy`.
2. The latest run should read **Completed**. Open its details: **Changed Items** lists each file as Transferred, and any Failed rows are the ones to investigate ([Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)).
3. Run the job once more. With nothing changed, the run transfers 0 files.

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-02.png" alt="Job history window in RcloneView for a backup job with one Manual run marked completed, 0 B and 0 files, and date filter buttons" class="img-large img-center" />

4. Do a restore test: copy one subfolder from the bucket to an empty local folder and open a few files.

<RvCta title="Offsite research backup, checked by hash" subtitle="Copy lab data to S3 or Backblaze B2 and confirm every file with a hash-based Folder Compare, without writing rclone commands." bullets={["Enable checksum is free on every job", "Compare by hash, not just size", "Nightly runs with Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Go further

A backup that depends on you remembering to click Run will slip during a busy term. **Job Scheduling** (PLUS — included in the 14-day free trial) runs `lab-offsite-copy` every night from Step 4 of the job dialog, with **Simulate** showing the next run times. If you switch to a one-way Sync so the bucket mirrors renames and clean-ups, turn on **Keep old versions** (PLUS): files that would be overwritten or deleted move to a time-stamped backup folder, and **Versions to keep** prunes old ones. For an unattended hash check after each run, a **Batch Jobs** (PLUS, 7-day trial) workflow can chain a Copy Folder step with a **Check** step, which fails when files differ.

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| Compare shows files as different after the copy | The source changed during the copy, or the two sides share no hash type | Re-run the job, then compare again; copy from SFTP or a local disk, not SMB |
| Hash comparison runs but proves nothing | The source is an SMB share (no hash) | Add the lab server as SFTP, or copy from a local disk |
| Access denied when listing or writing the bucket | The key lacks permission for that bucket, or the region is wrong | Fix the key's permissions or the region and edit the remote ([S3 access errors](https://rcloneview.com/support/blog/fix-s3-access-denied-permission-errors-rcloneview)) |
| Job History shows **Errored** | Network drops on a long upload | The job retries the whole run up to 3 times; run it again and only missing files are sent |
| Some files show as **Failed** in Changed Items | Permissions or unreadable files on the source | Check that your account can read those files on the source, then run the job again ([B2 errors](https://rcloneview.com/support/blog/fix-backblaze-b2-sync-errors-rcloneview)) |

## FAQ

**Does Enable checksum slow the backup?** It reads and compares hashes for every file, so expect the check phase to take longer than a size-only run on large datasets.

**Is a hash match an integrity guarantee?** It confirms the bucket copy matches the source by that hash at the time of the check, where both sides share a hash type. It does not replace a restore test or your institution's retention rules.

**Can I use OneDrive instead?** If your institution approves OneDrive, the same steps apply. Check rclone's overview table for a hash type both sides share before relying on the comparison.

## What's free and what needs PLUS

- Copy and Sync jobs run by hand, with Enable checksum: Free
- Folder Compare with Use hashes for comparison: Free
- Dry Run and Job History with Changed Items: Free
- Job Scheduling and Keep old versions: PLUS
- Batch Jobs (with the Check step): PLUS, with a 7-day trial

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

Once the first hash comparison comes back clean, schedule the job so the offsite copy stays current; [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution) walks through the scheduler.

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [rclone overview (hash types)](https://rclone.org/overview/) · [rclone Amazon S3 backend](https://rclone.org/s3/) · [rclone Backblaze B2 backend](https://rclone.org/b2/)

---

**Related Guides:**

- [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [AWS S3 and S3-Compatible](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3)
- [3-2-1 Backup at Home: A NAS Plus One Cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Fix Cloud Sync Checksum Mismatch Errors in RcloneView](https://rcloneview.com/support/blog/fix-cloud-sync-checksum-mismatch-rcloneview)
- [Verify Cloud File Integrity with RcloneView's Check and Compare Features](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)

<CloudSupportGrid />
