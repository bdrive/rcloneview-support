---
slug: cloudflare-r2-gui-client-mac-windows-linux-rcloneview
title: "Cloudflare R2 GUI Client for Mac, Windows and Linux — Browse, Mount and Upload Buckets"
authors:
  - casey
description: "Use RcloneView as a Cloudflare R2 GUI client on Mac, Windows and Linux: connect with an API token, browse buckets, mount one as a drive and tune large uploads."
keywords:
  - Cloudflare R2 GUI client for Mac, Windows and Linux
  - Cloudflare R2 GUI client
  - Cloudflare R2 desktop app
  - browse Cloudflare R2 bucket
  - mount Cloudflare R2 as a drive
  - Cloudflare R2 file manager
  - rclone Cloudflare R2 GUI
  - Cloudflare R2 SignatureDoesNotMatch rclone
  - upload large files to Cloudflare R2
tags:
  - RcloneView
  - cloudflare-r2
  - object-storage
  - s3-compatible
  - mount
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Cloudflare R2 GUI Client for Mac, Windows and Linux — Browse, Mount and Upload Buckets

:::tip[Quick answer]

- RcloneView connects to Cloudflare R2 through rclone's S3 backend: enter an R2 API token's Access Key ID, Secret Access Key and your account endpoint in a form, and your buckets open in a file explorer.
- Five steps, about 10 minutes, on Windows, macOS or Linux. You need a Cloudflare account with R2, an API token and your Account ID. No terminal and no `rclone config` prompts.
- Browsing, uploading, mounting a bucket and per-job upload tuning are Free. Auto mount at startup (PLUS) and scheduled uploads with Job Scheduling (PLUS) are the paid extras.

:::

You ship static assets, model checkpoints or nightly database dumps to R2, and the Cloudflare dashboard is fine for one file but slow for a folder of 4,000. The CLI works, but you just want to see the bucket, drag files in and out, and open an object without writing flags.

<!-- truncate -->

## Before you start

- **A Cloudflare account with R2 enabled** and at least one bucket.
- **Your Account ID**, shown in the bucket's **Settings** tab under **S3 API** in the Cloudflare dashboard.
- **RcloneView 1.7 or later.** Windows: x64 installer. macOS: 12.7 or later, Intel and Apple Silicon. Linux: x86_64 or aarch64 with a desktop (X11 or Wayland) and GTK 3. Mounting on Linux needs FUSE (fuse3 recommended).
- **About 10 minutes.** Most of it is creating the token in Step 1.

## Step 1 — Create an R2 API token

1. In the Cloudflare dashboard, open **R2 Object Storage** → **Overview** and click **Manage** next to **API Tokens**.
2. Click **Create API Token** and give it a name such as `rcloneview-laptop`.
3. Pick a permission. **Admin Read & Write** lets you list and create buckets. **Object Read & Write** limits the token to reading, writing and listing objects in the buckets you choose ([Cloudflare R2 docs](https://developers.cloudflare.com/r2/api/tokens/), as of December 2026).
4. Click **Create API Token** and copy the **Access Key ID** and **Secret Access Key**. The secret is shown only once.

You should now have three values: Access Key ID, Secret Access Key, and the endpoint `https://<ACCOUNT_ID>.r2.cloudflarestorage.com`. Buckets created in the EU jurisdiction use `https://<ACCOUNT_ID>.eu.r2.cloudflarestorage.com` instead ([Cloudflare R2 data location](https://developers.cloudflare.com/r2/reference/data-location/), as of December 2026). The [Cloudflare R2 credentials guide](https://rcloneview.com/support/howto/cloud-storage-setting/cloudflare-r2-credential) shows each dashboard screen.

## Step 2 — Add the R2 remote in RcloneView

1. On the **Remote** tab, click **New Remote** and choose **Cloudflare R2**. The **Add Cloudflare R2** form opens with **provider** already set to **Cloudflare**.
2. Enter a **Remote name**, for example `R2`.
3. Paste the key into **access_key_id** and the secret into **secret_access_key**.
4. Enter your account endpoint in **endpoint**.

<img src="/support/images/en/captures/macos/new-remote-s3-r2-mac-dark-01.png" alt="Add Cloudflare R2 form in RcloneView on macOS with Remote name Cloudflare R2, provider Cloudflare, empty access_key_id and secret_access_key fields, the endpoint dropdown, Show advanced options, and the Cancel and Add Remote buttons" class="img-large img-center" />

5. If your token uses **Object Read & Write**, click **Show advanced options** and set rclone's `no_check_bucket` option to `true`. rclone's docs say object-level tokens may need it for uploads to work ([rclone S3 docs](https://rclone.org/s3/)). The advanced list holds rclone's other S3 backend options too, such as `upload_concurrency` (default 4) and `force_path_style`:

<img src="/support/images/en/captures/macos/new-remote-s3-r2-mac-dark-02.png" alt="Add Cloudflare R2 form with advanced options shown, scrolled to upload_concurrency with its default of 4, between role_external_id and force_path_style set to true" class="img-large img-center" />

6. Click **Add Remote**.

You should now see the new remote open in an Explorer pane, listing your buckets. RcloneView writes the remote to the same `rclone.conf` the rclone CLI reads, so `rclone lsf R2:` in a terminal sees it as well. For the general S3 form, see [AWS S3 and S3-Compatible](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3).

## Step 3 — Browse buckets and move files

1. Open `R2` in the left pane and a local folder (or another cloud) in the right pane.
2. Double-click a bucket to open it. With an **Object Read & Write** token, the bucket list may stay empty because the token cannot list buckets; type `R2:your-bucket` into the path bar and press Enter.
3. Drag files from the right pane into the bucket. Between different remotes, drag and drop copies, so the source files stay where they are.
4. Right-click any object for **Download**, **Rename**, **Delete** or **Get Size**. Right-click the path bar and choose **Copy Full Path (with Remote)** to copy `R2:bucket/path` for use with the CLI.

The two-pane layout looks like this; here Google Drive is on the left and a MEGA alias remote on the right, with R2 and your local disk it is the same:

<img src="/support/images/en/captures/macos/explorer-two-pane-mac-dark-02.png" alt="RcloneView on macOS in dark mode with two Explorer panes: Google Drive Clients folder on the left and MEGA Clients folder on the right, each with three client folders" class="img-large img-center" />

You should now see uploaded objects in the bucket list with their size and modified date. Selecting a single image or PDF opens a preview panel. The [File Management guide](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage) covers every right-click action.

## Step 4 — Mount a bucket as a drive

1. Open the bucket in the Explorer and click the **Mount** icon in the pane toolbar.
2. Choose **Standard** ("For opening and saving files, such as documents and photos").
3. Set **Mount location**: **Auto** or a drive letter on Windows; a folder path on macOS and Linux (use **Browse**).
4. Click **Save and mount**.

You should now see the bucket in File Explorer, Finder or your Linux file manager, and **Mount Manager** lists it as **Mounted**. The default cache mode, **writes**, lets editors save files normally. Mounting by hand is Free; the [mount guide](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) explains every option.

<RvCta title="Your R2 buckets in a file explorer" subtitle="Connect Cloudflare R2 with a token form, drag files in and out, and mount a bucket as a drive on Windows, macOS or Linux." bullets={["Same rclone.conf as the rclone CLI", "Manual mount is free", "Auto mount at startup (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Step 5 — Upload large folders with a Copy job

Dragging is fine for a few files. For a release folder or a 40 GB backup, use a job so you get a preview, retries and a record.

1. On the **Home** tab, click **Copy**.
2. In **Configure Storage**, pick the local folder as the source and `R2:your-bucket/backups` as the destination.
3. In **Advanced Settings**, set **Upload concurrency** if you need to. It sets rclone's `upload_concurrency` for this job only, so you can lower it for a flaky connection without changing the remote. **Retry the entire operation if it fails this many times** defaults to 3.
4. Click **Dry run**, check the list, then click **Run**.

You should now see the job in the **Transfer** tab with progress, speed and file count, and a **Completed at** time when it ends.

## Check that it worked

1. Put the local source folder in the left pane and the R2 destination in the right pane.
2. On the **Home** tab, click **Compare**, then turn on **Show left-only files** and **Show different files**.
3. An empty list means every file arrived with the same size. In **Job Manager**, the job's history shows **Completed** with total size and file count.

## Go further

Make the upload nightly with Job Scheduling (PLUS — included in the 14-day free trial): save the job with **Save to Jobs**, then choose **Simple** mode → **Every day** in step 4 of the job dialog ([Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)). Turn on Auto mount (PLUS) in the mount settings so the bucket is mounted every time RcloneView starts.

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| `SignatureDoesNotMatch ... status code: 403` on large files while small files upload fine | Multipart uploads failing on the way | Lower **Upload concurrency** in the job and re-run. On the rclone forum, [one user reported](https://forum.rclone.org/t/still-getting-the-signaturedoesnotmatch-problem-with-cloudflare-r2/41778) that switching from Wi-Fi to a wired connection fixed it. More in [Fix Cloudflare R2 upload errors](https://rcloneview.com/support/blog/fix-cloudflare-r2-upload-errors-rcloneview) |
| The remote opens but shows no buckets, or an access error | The token is **Object Read & Write** and cannot list buckets | Type `R2:your-bucket` into the path bar (Step 3) |
| Browsing works but uploads fail with an access error | Object-level token without `no_check_bucket` | Edit the remote, **Show advanced options**, set `no_check_bucket` to `true` |
| A bucket you can see in the dashboard is not found | The bucket is in the EU jurisdiction | Change **endpoint** to the `.eu.r2.cloudflarestorage.com` address |
| Mount fails on Linux | FUSE is missing | Install fuse3 from your distribution, then mount again |

## FAQ

**Can I run this on a headless server?** No. RcloneView is a desktop GUI. On a server, run rclone itself and connect RcloneView to it from your desktop through **Rclone Connections**.

**Does it work with Amazon S3 or Backblaze B2 too?** Yes. Add each as its own remote and copy between them pane to pane, as in [Centralize S3, Wasabi and Cloudflare R2](https://rcloneview.com/support/blog/centralize-s3-wasabi-cloudflare-r2-with-rcloneview).

## What's free and what needs PLUS

- R2 remote, Explorer, drag and drop, preview: Free.
- Manual mount and Mount Manager: Free.
- Copy jobs with Dry run, **Upload concurrency** and Folder Compare: Free.
- Auto mount at startup: PLUS.
- Job Scheduling: PLUS.

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

Moving off another object store? [Migrate Amazon S3 to Cloudflare R2](https://rcloneview.com/support/blog/migrate-amazon-s3-to-cloudflare-r2-rcloneview) uses the remote you just added as the destination.

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [Cloudflare R2: API tokens](https://developers.cloudflare.com/r2/api/tokens/) · [Cloudflare R2: Data location](https://developers.cloudflare.com/r2/reference/data-location/) · [Cloudflare R2: rclone](https://developers.cloudflare.com/r2/examples/rclone/) · [rclone: Amazon S3 (Cloudflare R2 section)](https://rclone.org/s3/)

---

**Related Guides:**

- [How to Obtain Cloudflare R2 Credentials and Endpoint](https://rcloneview.com/support/howto/cloud-storage-setting/cloudflare-r2-credential)
- [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Fix Cloudflare R2 Upload Errors](https://rcloneview.com/support/blog/fix-cloudflare-r2-upload-errors-rcloneview)
- [Migrate Amazon S3 to Cloudflare R2](https://rcloneview.com/support/blog/migrate-amazon-s3-to-cloudflare-r2-rcloneview)
- [Centralize S3, Wasabi and Cloudflare R2](https://rcloneview.com/support/blog/centralize-s3-wasabi-cloudflare-r2-with-rcloneview)

<CloudSupportGrid />
