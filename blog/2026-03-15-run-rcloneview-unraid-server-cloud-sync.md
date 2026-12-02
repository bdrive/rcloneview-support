---
slug: run-rcloneview-unraid-server-cloud-sync
title: "Use RcloneView with Unraid — Cloud Backup and Multi-Cloud Sync for Your Server"
authors:
  - tayson
description: "Unraid makes home and small business servers easy. Connect RcloneView to your Unraid shares to sync them to cloud storage for offsite backup and multi-cloud management."
keywords:
  - unraid cloud backup
  - unraid rclone
  - unraid cloud sync
  - unraid rcloneview
  - unraid s3 backup
  - unraid google drive
  - unraid offsite backup
  - unraid docker cloud sync
  - unraid backup solution
  - unraid multi cloud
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

# Use RcloneView with Unraid — Cloud Backup and Multi-Cloud Sync for Your Server

> Unraid is brilliant for local storage. But parity drives don't protect against fires, theft, or ransomware. Add RcloneView to back up your shares to the cloud with a visual file manager.

Unraid is one of the most popular home and small business server platforms. Its parity-based storage protects against drive failures, but local protection isn't enough. For true data safety, you need offsite backups. RcloneView, a desktop app that connects to your Unraid server, adds visual cloud management and scheduled backups to it.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Why Unraid + RcloneView?

Unraid's Community Apps include basic rclone plugins, but they're often CLI-only or limited in scope. RcloneView provides:

- **Visual file browser** — see your Unraid shares alongside cloud storage
- **90+ cloud providers** — connect to any cloud from your Unraid server
- **Scheduled backups** — automate offsite protection
- **Folder Comparison** — verify backup integrity
- **Encrypted backups** — crypt remotes keep data private

## How RcloneView Connects to Unraid

RcloneView is a desktop app for Windows, macOS, and Linux. It is not distributed as a Docker image or Unraid app and cannot run headless on the server, so connect it to Unraid in one of two ways:

- **Shares as remotes (simplest)** — run RcloneView on your computer and add your Unraid shares as an SMB or SFTP remote. Nothing is installed on the server.
- **rclone on Unraid** — run plain rclone in a Docker container on Unraid (for example rclone's official `rclone/rclone` image) with your shares mapped as volumes, and start it as `rclone rcd --rc-user=<user> --rc-pass=<pass> --rc-addr=0.0.0.0:5572`. In RcloneView, open **Settings > Rclone Connections > New Connection**, enter `http://<unraid-ip>:5572` with the same username and password, press **Test Connection**, and save. Transfers then run on the server. Keep port 5572 reachable only from your local network.

RcloneView starts scheduled jobs itself, so keep it running on a computer that stays on (it can sit in the system tray).

## Key Workflows

### Back up shares to cloud

Open your Unraid shares in one pane, cloud storage in the other. Create backup jobs for critical data:

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="Unraid to cloud backup" class="img-large img-center" />

### Schedule nightly offsite backups

Set up automated backups that run every night while your server is idle:

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="Schedule Unraid backups" class="img-large img-center" />

### Verify backup integrity

Parity protects local data. Use Folder Comparison to verify cloud backups:

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Verify Unraid backup" class="img-large img-center" />

### Encrypt sensitive data

Use crypt remotes to encrypt backups before they are uploaded to the cloud. Your cloud provider never sees unencrypted data.

### Multi-cloud backup strategy

Back up to two providers for maximum protection:

| Share | Primary Backup | Secondary Backup |
|-------|---------------|-----------------|
| Documents | Google Drive | Backblaze B2 |
| Media | Backblaze B2 | Wasabi |
| Photos | Google Drive | S3 |
| Appdata | B2 | S3 Glacier |

## Monitor Your Backups

Check job history to ensure backups complete successfully:

<img src="/support/images/en/howto/rcloneview-basic/job-history.png" alt="Monitor backup jobs" class="img-large img-center" />

## Getting Started

1. **Install RcloneView** on your Windows, macOS, or Linux computer.
2. **Connect your shares** as SMB or SFTP remotes, or connect to `rclone rcd` on Unraid through Rclone Connections.
3. **Add cloud accounts** in the remote manager.
4. **Create backup jobs** for critical shares.
5. **Schedule and verify** with Folder Comparison.

Parity protects against drive failure. Cloud backups protect against everything else.

---

**Related Guides:**

- [Run Rclone in Docker, Configured with RcloneView](https://rcloneview.com/support/blog/run-rcloneview-docker-container-cloud-sync)
- [Pair RcloneView with TrueNAS](https://rcloneview.com/support/blog/rcloneview-truenas-cloud-backup-sync)
- [Back Up NAS to Multiple Clouds](https://rcloneview.com/support/blog/backup-nas-to-multiple-clouds-rcloneview)

<CloudSupportGrid />
