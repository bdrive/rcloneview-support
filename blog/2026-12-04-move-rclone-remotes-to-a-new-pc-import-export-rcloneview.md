---
slug: move-rclone-remotes-to-a-new-pc-import-export-rcloneview
title: "Move Your rclone Remotes to a New PC: Import / Export Remotes — Step by Step"
authors:
  - robin
description: "Move your rclone remotes to a new PC with RcloneView's Import / Export remotes: read an rclone.conf, settle name clashes, and sign in again only where needed."
keywords:
  - move your rclone remotes to a new PC
  - rclone import export remotes
  - move rclone config to another machine
  - copy rclone.conf to new computer
  - RcloneView Import remotes from a file
  - rclone remotes new laptop Google Drive OneDrive S3
  - export rclone remotes without passwords and tokens
  - rclone config file location
  - empty token found rclone config reconnect
  - RcloneView Remote Manager import
tags:
  - RcloneView
  - rclone
  - migration
  - feature
  - guide
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Move Your rclone Remotes to a New PC: Import / Export Remotes — Step by Step

:::tip[Quick answer]

- Get the `rclone.conf` from the old machine (export it from RcloneView, or copy the file the rclone CLI uses), then on the new PC open **Remote Manager** and choose **Import remotes from a file…**.
- Four steps, no terminal on the new PC. You need RcloneView 1.7 or later and access to the old machine's files.
- Import and export are Remote Import & Export (PLUS, with its own 7-day trial). **Undo a recent import** and **Where are my remotes saved?** are Free.

:::

You have run rclone from the command line for years: a Google Drive remote with your own client ID, a OneDrive remote for work, an Amazon S3 bucket for archives. Now there is a new PC on your desk, and you would rather not walk through `rclone config` three times, or find out later that a copied file left you with "empty token found". This guide moves every remote across in one pass and shows exactly where a sign-in is still needed.

<!-- truncate -->

## What's new

RcloneView 1.7 or later, on Windows, macOS and Linux, adds a menu to **Remote Manager** with the tooltip "Back up or restore remotes". It reads any rclone config file, compares it with the remotes you already have, and lets you decide per remote what happens. It also writes your remotes out to a file, optionally without passwords and tokens. Because RcloneView uses the same `rclone.conf` format as the rclone CLI, a file from a CLI-only machine imports just as well as one exported from RcloneView.

## Before you start

- RcloneView 1.7 or later installed on the new PC ([download page](https://rcloneview.com/src/download.html)).
- Access to the old machine, or a copy of its `rclone.conf` on a USB stick or in a folder you can reach.
- The new PC connected to the **Embedded Rclone** (the default). Import is not available while RcloneView is connected to an external rclone.
- If the old config is encrypted with a config password, a plan to remove that password first (see Step 1).
- About ten minutes, plus one browser sign-in for each OAuth remote you choose to re-authorize.

## Step 1 — Get the rclone.conf from the old machine

Pick the path that matches the old machine.

**Path A — the old machine runs RcloneView 1.7 or later**

1. Open the **Remote** tab and click **Remote Manager**.
2. Click the menu button with the tooltip "Back up or restore remotes" and choose **Export remotes to a file…**. Export and import are Remote Import & Export (PLUS — included in the 14-day free trial, and it has its own 7-day trial on FREE).
3. Decide on **Leave out passwords and tokens**. Turned on, the dialog labels the file "Safe to share", but every OAuth remote will need a new sign-in on the new PC. Turned off, the file carries working tokens, so treat it like a password and delete it once the move is done.
4. Save the file somewhere the new PC can read.

You should now see the exported file in the folder you chose.

<img src="/support/images/en/captures/windows/remote-import-export-win-dark-01.png" alt="RcloneView on Windows: the Export remotes window over Remote Manager, with Leave out passwords and tokens turned on and marked Safe to share" class="img-large img-center" />

**Path B — the old machine only has the rclone CLI**

1. On the old machine, run `rclone config file`. As [rclone's documentation](https://rclone.org/docs/#config-string) explains, it prints where your config file lives.
2. Copy that `rclone.conf` to a USB stick or a shared folder.
3. If the config has a config password (rclone asks for it before every command), remove it first in `rclone config` with `s) Set configuration password`, then copy again. RcloneView refuses encrypted config files for import.

You should now have a plain-text `rclone.conf` that starts with lines such as `[gdrive]` and `type = drive`.

## Step 2 — Open the import on the new PC

1. In RcloneView on the new PC, open the **Remote** tab and click **Remote Manager**.
2. Click the menu button with the tooltip "Back up or restore remotes".
3. Choose **Import remotes from a file…** and select the `rclone.conf` from Step 1.

You should now see a list that sorts every remote in the file as new, identical, or "Same name, different settings".

## Step 3 — Settle name clashes

A clean new PC shows every remote as new, so there is nothing to decide. If you already added a remote or two by hand, some names will clash.

1. For each remote marked "Same name, different settings", click **See what's different**. The diff hides secrets, so it is safe to view on a shared screen.
2. Choose one of three answers:
   - **Keep mine** — leave the remote on this PC as it is.
   - **Use imported** — replace it with the version from the file.
   - **Keep both** — keep yours and add the imported one beside it.
3. Confirm the import.

You should now see the imported remotes as cards in **Remote Manager**, ready to open in an Explorer pane.

## Step 4 — Sign in again where tokens were left out

Remotes whose credentials came across in the file open straight away. For the rest:

1. In **Remote Manager**, click **Edit** on the Google Drive or OneDrive card.
2. Re-authenticate the remote and complete the browser sign-in for that account. For Google Drive, keep the `client_id` and `client_secret` the file brought along, so you stay on your own client ID. If the remote has none, RcloneView shows a notice with the link **How to create your own client ID**.
3. For Amazon S3, check the **Access Key ID** and **Secret Access Key** fields and enter anything that is empty.

You should now be able to open each remote and list its folders.

## Check that it worked

- Open each remote in an Explorer pane. A folder listing means the credentials work.
- Not sure which file RcloneView is using? In the same menu, **Where are my remotes saved?** (Free) shows the `rclone.conf` path and copies it.
- Imported the wrong file? **Undo a recent import** (Free) restores the snapshot RcloneView kept in secure storage before the import.

<RvCta title="Move every remote in one import" subtitle="RcloneView reads the rclone.conf you already have, shows what differs, and lets you keep, replace or duplicate each remote without rclone config prompts." bullets={["Import remotes from a file (PLUS)", "Undo a recent import is free", "Same rclone.conf as the rclone CLI"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Go further

Remotes are only half of a setup. Saved jobs are stored separately, so move them next. In **Job Manager**, **Export** on the old machine saves your jobs as an `rclone_jobs_~.json` file and **Import** on the new PC loads them. This is Job Import & Export (PLUS, also with a 7-day trial; it was free before 1.7). If the remote names came over unchanged, the imported jobs point at the right remotes.

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| Import refuses the file | The config is encrypted with a config password | Remove the password on the old machine, copy again. See [Fix rclone config password errors](https://rcloneview.com/support/blog/fix-rclone-config-password-errors-rcloneview) |
| Import is missing from the menu | RcloneView is connected to an external rclone | Switch back to the Embedded Rclone under **Settings** > **Rclone Connections** |
| `empty token found - please run "rclone config reconnect gdrive:"` | The token was left out of the file, or never written | Click **Edit** on the remote and sign in again (Step 4) |
| Google sign-in fails on an old remote | The remote uses an old or deleted client ID | Create a new client ID: [step-by-step guide](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview) |
| An imported remote replaced one you wanted | **Use imported** was chosen on a clash | **Undo a recent import**, then import again and choose **Keep both** |

## FAQ

**Can I just copy rclone.conf into place instead?** Yes. The rclone forum answer is exactly that: install rclone, run `rclone config file`, and put the old file at that path ([thread](https://forum.rclone.org/t/how-to-move-rclone-to-a-new-pc-the-remote-drive-isnt-changing/34244)). The import adds what a raw copy lacks: a diff against existing remotes, per-remote choices and an undo.

**Will a copied token keep working?** A user on the rclone forum [reported](https://forum.rclone.org/t/move-rclone-config-to-another-machine/33472) that a copied Google Drive remote stopped working until it was reconnected. If a remote fails after the move, sign in again from **Edit**.

## What's free and what needs PLUS

- Import remotes from a file / Export remotes to a file: PLUS (Remote Import & Export, 7-day trial).
- Undo a recent import and Where are my remotes saved?: Free.
- Remote Manager, Edit Remote and browsing remotes: Free.
- Job Import & Export: PLUS (7-day trial).
- Send to Mobile: Free.

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

With the remotes in place, back up the new setup itself: [Backup, Restore, and Migrate RcloneView Configuration](https://rcloneview.com/support/blog/config-backup-restore-migrate-rcloneview) covers keeping a copy for the next move.

Your phone can use the same remotes: **Send to Mobile** in the **Remote** tab passes them to RcloneView Mobile with one QR. The free app lets you browse & transfer across 68 clouds; PLUS adds streaming, sync, photo backup & free up space. Get it on [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) or the [App Store](https://apps.apple.com/app/id6773249753), and see [what RcloneView Mobile does](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [rclone: config file location](https://rclone.org/docs/#config-string) · [rclone forum: Move rclone config to another machine](https://forum.rclone.org/t/move-rclone-config-to-another-machine/33472) · [rclone forum: How to move rclone to a new PC](https://forum.rclone.org/t/how-to-move-rclone-to-a-new-pc-the-remote-drive-isnt-changing/34244)

---

**Related Guides:**

- [Add and Manage Remote Storages in RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Use an Encrypted Rclone Config File](https://rcloneview.com/support/tutorials/use-encrypted-rclone-config)
- [Backup, Restore, and Migrate RcloneView Configuration — Complete Guide](https://rcloneview.com/support/blog/config-backup-restore-migrate-rcloneview)
- [Create your own Google Drive client ID for rclone — step by step (2026)](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)
- [RcloneView Mobile: back up, stream and sync your phone with your own cloud](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)

<CloudSupportGrid />
