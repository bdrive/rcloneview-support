---
slug: rcloneview-asustor-nas-cloud-backup
title: "Use RcloneView with ASUSTOR NAS for Automated Cloud Backup"
authors:
  - tayson
description: "ASUSTOR NAS devices can run rclone in Docker. Connect RcloneView on your computer to it to set up scheduled cloud backups and monitor transfers that run on the NAS."
keywords:
  - rcloneview asustor nas
  - asustor nas cloud backup
  - asustor docker rclone
  - asustor cloud sync alternative
  - asustor nas rclone gui
  - asustor automated backup cloud
  - asustor mount cloud storage
  - asustor nas s3 backup
  - asustor cloud file manager
  - rcloneview nas setup
tags:
  - RcloneView
  - nas
  - platform
  - backup
  - cloud-backup
  - guide
  - automation
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Use RcloneView with ASUSTOR NAS for Automated Cloud Backup

> Your ASUSTOR NAS runs 24/7 — let it do the heavy lifting for cloud backup. Run rclone on the NAS and manage it from RcloneView on your computer, with scheduled backups and real-time transfer monitoring.

ASUSTOR NAS devices ship with Intel or ARM processors, run ADM (ASUSTOR Data Master) OS, and support Docker through the Portainer app or command line. RcloneView itself is a desktop app for Windows, macOS, and Linux, not a Docker image, so it does not run on the NAS. What runs on the NAS is plain rclone: start rclone's remote-control daemon in a container, connect RcloneView to it, and your backups to Backblaze B2, Google Drive, or S3 run on the NAS while you manage them from a familiar two-pane GUI.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Why Run Cloud Backup on Your NAS

Running cloud backup directly on your NAS has several advantages over running it on a workstation:

- **Transfers run on the NAS** — once a job starts, rclone on the NAS reads and uploads the data; your computer sends the commands and shows progress.
- **LAN-speed access to NAS data** — no need to pull files over the network to a PC before uploading. The NAS reads directly from its own disks.
- **Remotes stored on the NAS** — cloud remotes you add while connected are saved in the rclone config on the NAS.
- **No workstation resource drain** — offload the CPU and bandwidth cost of large transfers to the NAS.

One thing stays on your computer: RcloneView itself. It is the GUI you manage jobs from, and it starts scheduled jobs, so keep it running on a computer that stays on.

## ASUSTOR NAS Compatibility

Running rclone in Docker needs an ASUSTOR model with:

- **Intel-based** (x86_64) processors: AS31, AS32, AS33, AS52, AS54, AS61, AS62, AS63, AS64, AS65, AS67, Lockerstor, Lockerstor Pro, and Flashstor series.
- **ARM-based** processors: Drivestor and Drivestor Pro series (AS11, AS33 ARM variants) — verify Docker support for your specific model.
- **ADM 4.0 or later** with Docker (Portainer) installed from App Central.
- **At least 2 GB RAM** recommended (4 GB+ for concurrent large transfers).
- **A Windows, macOS, or Linux computer** running RcloneView to manage the NAS.

## Running rclone on ASUSTOR via Docker

RcloneView is a desktop app for Windows, macOS, and Linux. It is not distributed as a Docker image, so the container you run on the NAS is plain rclone, and RcloneView on your computer connects to it.

### Step 1 — Install Docker from App Central

1. Open **App Central** in your ADM web interface.
2. Search for **Portainer** (or Docker-CE if available).
3. Install and launch the Portainer app.

### Step 2 — Deploy the rclone container

Create a new container in Portainer, or use SSH to deploy it from the command line with rclone's official `rclone/rclone` image, started in remote-control mode:

```bash
docker run -d \
  --name rclone-rcd \
  -p 5572:5572 \
  -v /volume1/Docker/rclone/config:/config/rclone \
  -v /volume1:/data/volume1 \
  --restart unless-stopped \
  rclone/rclone:latest \
  rcd --rc-user=<user> --rc-pass=<pass> --rc-addr=0.0.0.0:5572
```

Key volume mappings:

- `/volume1/Docker/rclone/config` — stores your rclone remote configurations persistently.
- `/volume1` — exposes your main NAS volume to rclone at `/data/volume1` for backup operations.

Use a strong password and keep port 5572 reachable only from your local network.

### Step 3 — Connect RcloneView to the NAS

On your computer, open RcloneView and go to **Settings > Rclone Connections > New Connection**. Enter a display name, `http://your-nas-ip:5572` as the remote address, and the username and password from the command above. Press **Test Connection**, save, and connect.

<img src="/support/images/en/blog/new-remote.png" alt="RcloneView new remote setup while connected to an ASUSTOR NAS" class="img-large img-center" />

## Connecting Cloud Remotes

While RcloneView is connected to the NAS, add your cloud storage providers:

### Common setups for NAS backup

- **Backblaze B2** — cost-effective for large NAS backups at $6/TB/month.
- **Wasabi** — flat-rate S3-compatible storage with no egress fees.
- **Google Drive** — sync important folders between NAS and Drive.
- **Amazon S3** — enterprise-grade durability with flexible storage classes.
- **SFTP** — back up to a remote server or second NAS.

Each remote is saved in the rclone config on the NAS. S3-compatible services only need API keys. For OAuth providers such as Google Drive and OneDrive, the NAS has no browser for the login step, so follow [Add Google Drive to External Rclone Without a Browser](https://rcloneview.com/support/howto/remote-storage-connection-settings/ec2-google-drive-connection) and add a token instead.

## Scheduling Automated Backups

Running rclone on your NAS means the backups themselves run there, close to the data. Here is how to set them up:

### Creating a backup job

1. Open the two-pane explorer in RcloneView.
2. Set the left pane to the NAS folder as the rclone container sees it (e.g., `/data/volume1/Photos`).
3. Set the right pane to your cloud remote (e.g., `backblaze-b2:nas-backup/photos/`).
4. Choose **Sync** to mirror the NAS folder to the cloud, or **Copy** to add new files without removing deletions.
5. Save the operation as a named job.

<img src="/support/images/en/howto/rcloneview-basic/job-run-click.png" alt="Run a backup job on ASUSTOR NAS with RcloneView" class="img-large img-center" />

### Scheduling the job

Set the job to run automatically (Job Scheduling is a PLUS feature, and RcloneView starts scheduled jobs itself, so keep it running — for example in the system tray):

- **Daily at 2:00 AM** — back up during low-usage hours to avoid impacting NAS performance.
- **Weekly full sync** — a comprehensive sync on weekends when bandwidth demand is lowest.
- **On-demand** — trigger a backup manually before making major changes.

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="Schedule automated cloud backups on ASUSTOR NAS" class="img-large img-center" />

## Mounting Cloud Storage

Mounting works on the computer where RcloneView runs: with the embedded rclone, Mount Manager mounts a remote as a local drive or folder on that computer. This is useful for:

- **Accessing archived files** without downloading them manually.
- **Streaming media** from cloud storage with the Media streaming mount type.
- **Opening cloud files** directly in your desktop apps.

This guide does not cover mounting cloud storage into the NAS file system for NAS apps.

## Monitoring Transfers

When backup jobs are running, RcloneView's transfer monitoring shows real-time progress:

- Files currently being transferred
- Transfer speed and ETA
- Errors and retries
- Completed file counts

<img src="/support/images/en/tutorials/wasabi-real-time-monitoring-transferring.png" alt="Monitor NAS cloud backup progress in RcloneView" class="img-large img-center" />

Check job history to confirm that scheduled backups completed successfully. If a job fails (network outage, credential expiry), RcloneView logs the error for troubleshooting.

## Best Practices for ASUSTOR NAS Backups

- **Start with your most critical data** — photos, documents, and databases first. Media libraries can follow.
- **Use bandwidth limits** during business hours to avoid saturating your internet connection: set `--bwlimit 10M` in job options.
- **Enable versioning** on your cloud storage to protect against ransomware or accidental overwrites.
- **Back up your rclone config** — the `/volume1/Docker/rclone/config` folder on the NAS contains your cloud credentials. Copy it to a second location.
- **Monitor disk health** — cloud backup does not help if the NAS disk fails before the backup runs. Use ADM's Storage Manager alerts.

## Getting Started

1. **Install Portainer** from ASUSTOR App Central.
2. **Deploy the rclone container** (`rclone/rclone` running `rclone rcd`) with the volume mappings shown above.
3. **Connect RcloneView** on your computer through Settings > Rclone Connections.
4. **Add your cloud remotes** — Backblaze B2, S3, Google Drive, or any supported provider.
5. **Create and schedule backup jobs** for your most important NAS shares.
6. **Check job history weekly** to confirm everything is running smoothly.

Your ASUSTOR NAS is already protecting your data locally with RAID. Running rclone on the NAS with RcloneView as the control panel adds true off-site protection, with the transfers running on the NAS itself.

---

**Related Guides:**

- [Cloud-to-NAS Bridge: Back Up to Synology](https://rcloneview.com/support/blog/cloud-to-synology-nas-with-rcloneview)
- [Use RcloneView with TrueNAS](https://rcloneview.com/support/blog/rcloneview-truenas-cloud-backup)
- [Automate Daily Cloud Backups](https://rcloneview.com/support/blog/automate-daily-cloud-backups-with-rcloneview)

<CloudSupportGrid />
