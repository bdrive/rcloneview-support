---
slug: rcloneview-openmediavault-nas-cloud-backup
title: "Use RcloneView with OpenMediaVault — Cloud Backup for Your DIY NAS"
authors:
  - tayson
description: "OpenMediaVault turns any PC into a NAS. Connect RcloneView to your OMV shares to sync them to cloud storage for offsite backup and multi-cloud management."
keywords:
  - openmediavault cloud backup
  - openmediavault rclone
  - omv cloud sync
  - openmediavault s3 backup
  - omv rcloneview
  - openmediavault offsite backup
  - omv google drive
  - openmediavault docker rclone
  - diy nas cloud backup
  - omv backup solution
tags:
  - RcloneView
  - nas
  - docker
  - platform
  - backup
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Use RcloneView with OpenMediaVault — Cloud Backup for Your DIY NAS

> OpenMediaVault (OMV) gives you a powerful NAS on budget hardware. But local storage alone isn't safe. Add RcloneView to push your NAS data to the cloud for disaster recovery.

OpenMediaVault is the go-to NAS OS for DIY builders — run it on an old PC, a Raspberry Pi, or purpose-built hardware. It provides RAID, SMB/NFS sharing, and a web interface. What it doesn't provide is cloud backup. RcloneView fills that gap from your desktop, connecting to your OMV shares and syncing them to any of 70+ cloud providers.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Why OMV + RcloneView?

OMV's built-in features handle local storage well, but cloud integration is limited. RcloneView adds:

- **70+ cloud providers** — Google Drive, S3, B2, Wasabi, and more
- **Visual file management** — browse NAS alongside cloud storage
- **Scheduled backups** — automated offsite protection
- **Verification** — Folder Comparison confirms backup integrity
- **Encryption** — crypt remotes for private backups

## How to Connect RcloneView to OMV

RcloneView is a desktop app for Windows, macOS, and Linux, not a Docker image, so it does not run inside OMV itself. Pick one of two setups:

- **Shares as remotes (simplest)** — run RcloneView on your computer and add your OMV shared folders as an SMB or SFTP remote.
- **rclone on OMV** — OMV supports Docker through the omv-extras plugin. Run rclone's official `rclone/rclone` image with your shared folders mounted as volumes and start it as `rclone rcd --rc-user=<user> --rc-pass=<pass> --rc-addr=0.0.0.0:5572`. Then add it in RcloneView under **Settings > Rclone Connections > New Connection** with `http://<omv-ip>:5572` and the same username and password, press **Test Connection**, and save. Transfers then run on the NAS. Keep port 5572 reachable only from your local network.

RcloneView starts scheduled jobs itself, so keep it running on a computer that stays on.

## Key Workflows

### Back up shares to cloud

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="OMV to cloud backup" class="img-large img-center" />

### Schedule nightly offsite backups

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="Schedule OMV backup" class="img-large img-center" />

### Verify backup integrity

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Verify OMV backup" class="img-large img-center" />

### Encrypt sensitive data

Use crypt remotes to encrypt backups before they leave your network.

## Recommended Setup

| OMV Share | Backup Destination | Schedule |
|-----------|-------------------|----------|
| Documents | Google Drive | Every 6 hours |
| Photos | Backblaze B2 | Nightly |
| Media | Wasabi | Nightly |
| System config | B2 | Weekly |

## Getting Started

1. **Install RcloneView** on your Windows, macOS, or Linux computer.
2. **Connect your OMV shares** as SMB or SFTP remotes — or run `rclone rcd` in rclone's Docker image on OMV (Docker via omv-extras) and add it in Rclone Connections.
3. **Add cloud accounts** and create backup jobs.
4. **Schedule and verify**.

DIY NAS, professional-grade cloud backup.

---

**Related Guides:**

- [Run Rclone in Docker, Configured with RcloneView](https://rcloneview.com/support/blog/run-rcloneview-docker-container-cloud-sync)
- [Pair RcloneView with TrueNAS](https://rcloneview.com/support/blog/rcloneview-truenas-cloud-backup-sync)
- [Use RcloneView with Unraid](https://rcloneview.com/support/blog/run-rcloneview-unraid-server-cloud-sync)

<CloudSupportGrid />
