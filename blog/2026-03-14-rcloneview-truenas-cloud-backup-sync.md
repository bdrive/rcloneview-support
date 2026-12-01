---
slug: rcloneview-truenas-cloud-backup-sync
title: "Pair RcloneView with TrueNAS for Cloud Backup and Multi-Cloud Sync"
authors:
  - tayson
description: "TrueNAS is built for local storage. Pair it with RcloneView to extend it into the cloud — back up datasets to S3, sync pools with Google Drive, and manage multi-cloud storage from one desktop app."
keywords:
  - truenas cloud backup
  - truenas rclone
  - truenas cloud sync
  - truenas s3 backup
  - truenas google drive
  - truenas offsite backup
  - truenas rcloneview
  - truenas cloud storage
  - freenas cloud sync
  - truenas multi cloud
tags:
  - RcloneView
  - nas
  - platform
  - backup
  - cloud-storage
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Pair RcloneView with TrueNAS for Cloud Backup and Multi-Cloud Sync

> TrueNAS gives you rock-solid local storage with ZFS. But local storage alone isn't a backup strategy. Add RcloneView to sync your NAS datasets to the cloud with a visual file manager.

TrueNAS (formerly FreeNAS) is one of the most popular NAS operating systems, trusted for its ZFS-powered data integrity. But ZFS protects against drive failures, not against fires, theft, ransomware, or site-wide disasters. For true data protection, you need offsite backups. RcloneView adds visual cloud management to your TrueNAS setup, making it easy to sync datasets to any of 70+ cloud providers.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Why TrueNAS + RcloneView?

TrueNAS includes a basic Cloud Sync Tasks feature, but it's limited in scope and difficult to troubleshoot. RcloneView provides:

- **Visual file browsing** — see your TrueNAS files next to your cloud storage
- **70+ cloud providers** — far more than TrueNAS Cloud Sync supports natively
- **Folder comparison** — verify backups are complete and accurate
- **Job scheduling** — flexible scheduling with monitoring
- **Encrypted backups** — crypt remotes for zero-knowledge encryption

## Deployment Options

RcloneView is a desktop GUI app for Windows, macOS, and Linux. It is not distributed as a Docker image or TrueNAS app and cannot run headless on the NAS, so you pair it with TrueNAS in one of two ways.

### RcloneView on your desktop, TrueNAS as a remote (simplest)

Install RcloneView on a Windows, macOS, or Linux computer and add your TrueNAS datasets as an SFTP or SMB remote. Nothing is installed on the NAS, and you browse its datasets next to your cloud storage.

### rclone on TrueNAS, RcloneView as the control panel

To let transfers run on the NAS itself, run plain rclone there — for example rclone's official `rclone/rclone` Docker image on TrueNAS SCALE — and start its remote-control daemon with `rclone rcd --rc-user=<user> --rc-pass=<pass> --rc-addr=0.0.0.0:5572`. Then in RcloneView open **Settings > Rclone Connections > New Connection**, enter `http://<truenas-ip>:5572` with the same username and password, press **Test Connection**, and save. Data then flows from TrueNAS to the cloud without passing through your desktop. Keep port 5572 reachable only from your local network.

Either way, RcloneView starts scheduled jobs itself, so keep the app running on a computer that stays on (it can sit in the system tray).

## Key Workflows

### Back up datasets to S3 or B2

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="TrueNAS to cloud backup" class="img-large img-center" />

Browse your TrueNAS datasets in one pane, cloud storage in the other. Create sync jobs that back up critical datasets to Backblaze B2, AWS S3, or Wasabi.

### Schedule nightly backups

Set up automated nightly backups so your cloud copy stays current:

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="Schedule TrueNAS backup" class="img-large img-center" />

### Verify backup integrity

ZFS checksums protect local data. Use Folder Comparison to verify that cloud backups match your NAS:

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Verify TrueNAS backup" class="img-large img-center" />

### Encrypt before uploading

Protect sensitive NAS data with crypt remotes. Your backup provider cannot read the files — only you hold the encryption keys.

### Multi-cloud redundancy

Back up to two or more providers simultaneously. If one provider has an outage, your data is safe on the other.

## Recommended Backup Strategy

| Data Type | Cloud Tier | Schedule |
|-----------|-----------|----------|
| Critical documents | S3 Standard | Every 6 hours |
| Media library | Backblaze B2 | Nightly |
| Archives | S3 Glacier | Weekly |

## Getting Started

1. **Install RcloneView** on your desktop, then add TrueNAS as an SFTP or SMB remote — or connect to `rclone rcd` on the NAS through Rclone Connections.
2. **Add your cloud accounts** in the remote manager.
3. **Create backup jobs** for critical datasets.
4. **Schedule and verify** with Folder Comparison.

ZFS protects your data locally. RcloneView protects it everywhere else.

---

**Related Guides:**

- [Run Rclone in Docker, Configured with RcloneView](https://rcloneview.com/support/blog/run-rcloneview-docker-container-cloud-sync)
- [Back Up NAS to Multiple Clouds](https://rcloneview.com/support/blog/backup-nas-to-multiple-clouds-rcloneview)
- [Encrypt Cloud Backups](https://rcloneview.com/support/blog/encrypt-cloud-backups-crypt-remote-guide-rcloneview)

<CloudSupportGrid />
