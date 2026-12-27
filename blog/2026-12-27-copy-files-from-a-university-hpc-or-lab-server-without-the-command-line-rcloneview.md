---
slug: copy-files-from-a-university-hpc-or-lab-server-without-the-command-line-rcloneview
title: "Copy Files from Your University HPC Cluster or Lab Server Without the Command Line — with RcloneView"
authors:
  - morgan
description: "Copy files from a university HPC cluster or lab server to your laptop or OneDrive with RcloneView: SFTP or SMB setup, SSH key login, and drag and drop."
keywords:
  - copy files from your university HPC cluster or lab server without the command line
  - download files from HPC cluster to laptop
  - HPC file transfer GUI
  - SFTP client for researchers
  - copy lab server files to OneDrive
  - SSH key SFTP login GUI
  - cluster data transfer node SFTP
  - SMB lab share file copy
  - RcloneView SFTP
tags:
  - RcloneView
  - sftp
  - smb
  - onedrive
  - university
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Copy Files from Your University HPC Cluster or Lab Server Without the Command Line — with RcloneView

:::tip[Quick answer]

- Add the cluster's file transfer node to RcloneView as an SFTP remote (or a lab file share as SMB), open it beside your own disk or OneDrive, and drag the results across.
- Four steps. Have ready: the transfer host name, the port, your username and an SSH key registered with the cluster. The copying itself needs no terminal.
- Connecting, browsing, previewing, and drag and drop are all Free. Repeating the copy on a schedule needs Job Scheduling (PLUS).

:::

Your job finished overnight, and 40 GB of results are sitting in a folder on the cluster. You need the plots on your laptop before group meeting and the raw output in your university OneDrive. The cluster's guide answers with `scp` and `rsync`, and you'd rather see both folders and drag.

<!-- truncate -->

## Before you start

- **The transfer host, not the login node.** Many clusters have separate machines for moving files. USC's research computing center, for example, tells its users to connect to `hpc-transfer1.usc.edu` or `hpc-transfer2.usc.edu` ([CARC guide](https://www.carc.usc.edu/user-guides/research-data-management/transferring-data/transferring-data-gui), as of December 2026). Look for "transferring data" in your own cluster's guide, and note the host and port.
- **An SSH key the cluster accepts.** Your cluster's guide explains how to create and register one. That is usually a one-time job, and it may involve a command.
- **VPN access,** if the server can't be reached from off campus.
- **Permission to move the data.** USC's guide asks users to leave out confidential information where possible. Check your own data rules before anything goes to a laptop or a cloud.
- **RcloneView 1.7 or later** on your Windows, macOS or Linux computer. It is a desktop app that connects to the cluster from outside, so nothing gets installed on the cluster.

### Password, key or Duo?

Use a key if you can. Some clusters ask for a second factor such as Duo at every connection. A transfer tool can open several connections, and an interactive prompt may never reach you. USC's guide says Duo is required there, so check whether your cluster offers key-based login for SFTP and whether it still prompts afterwards.

## Step 1 — Add the server as a remote

**For a cluster or a Linux lab server (SFTP):**

1. On the **Remote** tab, click **+ New Remote** and choose **SFTP**.
2. **Remote name:** something you'll recognize, such as `Cluster`.
3. **host:** the transfer node, for example `transfer.hpc.example.edu`. **port:** `22`, unless your guide gives another.
4. **user:** your cluster username. This may differ from your email address.
5. Leave **pass** empty. Click **Show advanced options** and enter the path of your private key in `key_file`, for example `C:\Users\you\.ssh\id_ed25519` or `~/.ssh/id_ed25519`. Pick the private key, not the `.pub` file.
6. Click **Add Remote**.

If your key has a passphrase: as of December 2026, [rclone's SFTP page](https://rclone.org/sftp/) says a passphrase-protected key in the newer OpenSSH format can only be loaded through an ssh-agent. In that case, load the key into your computer's agent and leave both `key_file` and **pass** empty.

**For a Windows-style lab share (SMB):**

1. Click **+ New Remote** and choose **SMB / CIFS**.
2. Enter **host**, **user** and **pass**. Keep **port** at `445`.
3. Replace `WORKGROUP` in **domain** with your university's domain if IT gave you one.
4. Click **Add Remote**.

You should now see the server open in an Explorer pane. An SFTP remote starts in your home directory; an SMB remote starts with its list of shares. The [SFTP guide](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp) covers the basic fields.

## Step 2 — Open the place the files should go

1. Keep the server in the right pane and go to your results folder.
2. **To your computer:** in the left pane, open the **Local Disk** tab and pick a folder.
3. **To OneDrive:** in the left pane, click **+**, then **New Remote**, and choose **Microsoft OneDrive**. Enter a name and click **Add Remote**. A browser window opens; sign in with your university account.
4. Make a folder for this run: right-click and choose **New Folder**.

You should now see both locations next to each other, with free space at the top of a pane where the storage reports it.

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-01.png" alt="RcloneView on Windows with two Explorer panes: a Google Drive folder with 12 photos on the left and an SFTP server folder with 6 photos on the right, each with a folder tree and free space" class="img-large img-center" />

The screenshot uses a demo SFTP server and Google Drive. A cluster and OneDrive sit in the same two panes.

If OneDrive shows an approval message instead of signing you in, your university restricts outside apps: see ["Need admin approval" when connecting OneDrive for Business](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview).

## Step 3 — Preview and select what you need

1. Click an image or a PDF in the server pane. A preview opens beside the list, for files up to 50 MB.
2. Select the files to copy. **Ctrl + Click** picks single files and **Shift + Click** picks a range.
3. For a whole folder, right-click it and choose **Get Size** before you commit your laptop's disk to it.

You should now see your selection ticked in the list.

<img src="/support/images/en/captures/windows/file-preview-win-dark-01.png" alt="RcloneView with one image selected on an SFTP server and its preview open at the right edge of the window" class="img-large img-center" />

## Step 4 — Drag the files across

1. Drag the selection from the server pane into the destination pane.
2. Confirm the copy if a popup asks.
3. Follow it in the **Transfer** tab at the bottom.

Between two different remotes, a drag **copies**, and the originals stay on the server. Inside the same remote, a drag **moves** the files, so be careful when both panes show the cluster.

You should now see a **Copy** entry in the **Transfer** tab with a row per file.

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-02.png" alt="RcloneView after a drag-and-drop copy: both panes show 12 files, and the Transfer tab lists a Copy job marked Success at 100% with a row for each file" class="img-large img-center" />

The screenshot shows the other direction, from Google Drive to the demo server. That works the same way: drag input files or scripts from your computer into the server pane.

When you copy from the cluster to OneDrive, your computer does the work. Keep it awake, and connected to the VPN if you need one, until the copy ends.

## Check that it worked

1. The **Transfer** tab should read **Success** and 100%. The **Failed/Canceled** filter should be empty.
2. Compare the file count and total size in the footer of both panes.
3. For a big folder, open the same folder on both sides and click **Compare** on the **Home** tab. **Show left-only files** and **Show right-only files** list anything missing on one side ([Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)).
4. Do this before you clean up scratch space on the cluster.

<RvCta title="Your cluster and your laptop, side by side" subtitle="Connect a transfer node over SFTP, preview the results and drag them to your own disk or OneDrive." bullets={["SSH key login from a form", "Drag and drop between servers and clouds", "Free on Windows, macOS and Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Go further

If new results land in the same folder every day, save the copy as a job. Open both folders, click **Copy** on the **Home** tab, name the job and click **Save to Jobs**. You can run it by hand for free, and files that are already there unchanged are skipped.

To run it without you, add **Job Scheduling** (PLUS — included in the 14-day free trial) in the job's scheduling step. RcloneView has to be running at that time, and the login has to work without a prompt, which is another reason to use a key. If your scripts overwrite files under the same name, **Keep old versions** (PLUS) moves the previous copy to a dated folder instead of replacing it.

Check that your cluster allows unattended transfers before you schedule anything.

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| **Sign-in failed**, with "ssh: unable to authenticate" and "no supported methods remain" | Wrong username or password, a key that isn't registered, or a server that insists on a second factor | Click **Edit Remote** and check `user` and `key_file`. If the cluster needs Duo, ask its support team about key-based SFTP ([more key fixes](https://rcloneview.com/support/blog/fix-sftp-public-key-authentication-errors-rcloneview)) |
| Connection times out | You're off campus without the VPN, or using the wrong host or port | Connect the VPN and use the documented transfer node ([timeout fixes](https://rcloneview.com/support/blog/fix-sftp-connection-refused-timeout-rcloneview)) |
| The key works elsewhere but not here | It has a passphrase and uses the newer OpenSSH format | Load it into an ssh-agent and leave `key_file` empty |
| You see your home folder but not the project folder | Project and scratch storage often live outside your home directory | Ask for the full path and enter it in the Path Bar; if it doesn't open, ask support for a link to it in your home folder |
| A few files fail, the rest arrive | Your account can't read them on the server | Ask the owner for read access, then copy those files again |

RcloneView 1.6 and later checks a password once and stops when the server rejects it. It doesn't keep retrying, so one typo won't use up your attempts and lock the account. Fix the entry before you click **Retry**.

## FAQ

**Can I install RcloneView on the cluster instead?** No. It is a desktop app that needs a screen. Run it on your own computer and connect.

**Does it check that I'm talking to the real server?** Not by default. rclone doesn't validate the server's host key unless you set its `known_hosts_file` option, as [its documentation](https://rclone.org/sftp/) explains. Set it if your security policy asks for it.

**Can I copy straight from one server to another?** Yes. Open each as a remote and drag between the panes. The data passes through your computer.

## What's free and what needs PLUS

- SFTP, SMB and OneDrive remotes: Free
- Explorer, file preview, and drag and drop: Free
- Folder Compare, and Copy jobs you run by hand: Free
- Job Scheduling: PLUS
- Keep old versions: PLUS

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

With the results off the cluster, give them a second home: [back up research data offsite and verify it with checksums](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview).

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [USC CARC: Transferring data using a graphical user interface](https://www.carc.usc.edu/user-guides/research-data-management/transferring-data/transferring-data-gui) · [rclone SFTP backend](https://rclone.org/sftp/) · [rclone SMB backend](https://rclone.org/smb/)

---

**Related Guides:**

- [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [File Management with RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage)
- [Back Up Research Data Offsite to S3 or Backblaze B2 and Verify Every File with Checksums](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview)
- [Copy vs Sync vs Move: Which One Deletes Files?](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)

<CloudSupportGrid />
