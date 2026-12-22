---
slug: synology-auto-block-ip-rclone-sign-in-failures-rcloneview
title: "Synology Blocked Your IP? Stop Repeated rclone Sign-In Failures — Unblock, Fix, Reconnect"
authors:
  - kai
description: "Synology blocked your IP after repeated rclone sign-in failures? Lift the block in DSM, correct the saved password in RcloneView, and keep it from recurring."
keywords:
  - Synology blocked your IP? Stop repeated rclone sign-in failures
  - Synology Auto Block IP address
  - Synology unblock IP address
  - rclone Synology sign-in failed
  - rclone SFTP unable to authenticate Synology
  - Synology allow list IP
  - NAS blocks backup computer
  - rclone wrong password IP ban
  - RcloneView Synology NAS
tags:
  - RcloneView
  - synology
  - nas
  - sftp
  - troubleshooting
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Synology Blocked Your IP? Stop Repeated rclone Sign-In Failures — Unblock, Fix, Reconnect

:::tip[Quick answer]

- Pause everything that still uses the old password, remove your computer's IP address from the block list in DSM, then correct the password in RcloneView with **Edit Remote**.
- Five steps, no terminal. You need a DSM administrator account and a second device, because the blocked computer may not be able to open DSM.
- RcloneView 1.6 or later stops after one rejected password on SFTP, FTP, WebDAV and SMB remotes, so it does not keep adding failures. That protection is Free.

:::

Someone changed the password on the office Synology on Friday. On Monday the nightly backup has failed, the shared folders won't open from the backup PC, and the NAS looks dead from that one computer while everyone else works normally. The NAS is fine. It saw the old password too many times and blocked the computer sending it.

<!-- truncate -->

## Why one old password gets a computer blocked

DSM's Auto Block feature blocks an IP address that exceeds a set number of failed logins within a set number of minutes. It covers SSH, FTP, SMB, WebDAV and DSM itself, among others ([Synology Knowledge Center](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection), as of December 2026).

A backup tool can reach that number without anyone touching a keyboard. rclone retries a failed sync 3 times by default ([rclone docs](https://rclone.org/docs/)), and a script or a scheduled job starts the whole thing again later.

RcloneView handles this differently since version 1.6: it checks a password sign-in once, and if the NAS rejects it, it stops connecting and tells you. Since 1.7, mounts and jobs started from Mount Manager or a job window offer the same **Edit Remote** and **Retry** buttons.

## Before you start

- **A DSM administrator account**, or the person who has one.
- **A second device** with a different IP address, such as another office PC, to open DSM from.
- **The current NAS user name and password** for your backup.
- **The blocked computer's IP address**, from its network settings. If you connect over the internet, the NAS sees your office's or home's public address instead.
- **RcloneView 1.7 or later** on a Windows, macOS or Linux computer. It is a desktop app that reaches the NAS over the network; you don't install it on the Synology.

## Step 1 — Stop everything that still uses the old password

If you unblock first, the next attempt can put you straight back on the list.

1. In RcloneView, cancel any running job for this NAS in the **Transfer** tab.
2. On the **Remote** tab, open **Mount Manager** and unmount drives that point to the NAS.
3. Pause rclone scripts, scheduled tasks and other sync tools on the same computer that sign in to the NAS.
4. If the block is on a public address, do the same on every device behind that connection. They share one address, so any of them can trigger it.

You should now have nothing on that computer trying to reach the NAS.

## Step 2 — Remove your IP address from the DSM block list

These steps follow Synology's own help page for DSM 7:

1. From the second device, sign in to DSM as an administrator.
2. Go to **Control Panel** > **Security** > **Protection**.
3. Click **Allow/Block List** and open the **Block List** tab.
4. Select your computer's IP address and click **Remove**.

You should now see the list without your address. Also look at **Enable block expiration**: with a value in **Unblock after (days)**, a future block clears by itself after that many days.

If your address was not on the list, Auto Block is not the cause. Go to [Fix SFTP Connection Refused and Timeout Errors](https://rcloneview.com/support/blog/fix-sftp-connection-refused-timeout-rcloneview) instead.

## Step 3 — Find the remote with the rejected password

1. In RcloneView, click **Remote Manager** on the **Remote** tab.
2. Look for a card that says **Sign-in failed** where the storage chart should be.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-02.png" alt="RcloneView Remote Manager with three working remotes showing storage charts and the SFTP remote Office NAS showing a lock icon and Sign-in failed" class="img-large img-center" />

3. Click **Open** on that card to read the reason. The Explorer pane shows the message from rclone, with **Edit Remote** and **Retry** below it.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-01.png" alt="RcloneView Explorer pane for Office NAS showing Sign-in failed, the message ssh: unable to authenticate, attempted methods none password, and the buttons Edit Remote and Retry" class="img-large img-center" />

This is an SFTP example; the wording differs by protocol and server. "Unable to authenticate" means the NAS answered and refused the password. A timeout means it did not answer at all, which is what a blocked address can look like: a user on the rclone forum [reported only timeout errors](https://forum.rclone.org/t/how-to-make-rclone-slow-ftp/26905) after their host banned their IP.

Don't click **Retry** yet. With the same wrong password, it is one more failed login.

## Step 4 — Correct the password

1. Click **Edit Remote** (or **Edit** on the card in **Remote Manager**).
2. Check **user**. It must be the NAS account name, not your computer's user name.
3. Type the new password in **pass**.
4. Check **host** and **port** against the table below, then click **Save**.

| Connection | What to enter | Usual port |
|---|---|---|
| SFTP | **host**: the NAS address, such as `192.168.1.20` | 22 |
| SMB / CIFS | **host**: the NAS address; **domain**: `WORKGROUP` unless your office uses another | 445 |
| WebDAV | **url**: the full address with its port, such as `https://abc.synology.me:5006` | In the URL |

If DSM uses a different port, enter that one. The **Add SFTP** form has the same fields:

<img src="/support/images/en/captures/macos/new-remote-sftp-mac-dark-01.png" alt="RcloneView Add SFTP form with Remote name Synology SFTP, host 192.168.1.20, port 22, user demo and an empty pass field" class="img-large img-center" />

Open the remote again, or click **Retry** if the message is still showing. You should now see the NAS folders. Repeat this for every remote with a **Sign-in failed** badge: one NAS often has an SFTP remote and an SMB remote, each with its own saved password. Field details: [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp), [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav).

## Step 5 — Keep the backup computer from being blocked again

Pick what fits your office:

- **Add the computer to the allow list.** In the same DSM window, open the **Allow List** tab, click **Create** > **Add IP address** and enter its address. Do this only for a trusted computer with a fixed address.
- **Use SMB inside the office.** Synology says SMB clients make login attempts on their own, so Auto Block skips the first few SMB failures from each address and blocks only public addresses ([same page](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection)). To add it, click **New Remote**, choose **SMB / CIFS**, fill in the form and click **Add Remote**:

<img src="/support/images/en/captures/macos/new-remote-smb-mac-dark-01.png" alt="RcloneView Add SMB / CIFS form with Remote name Office NAS SMB, host 192.168.1.20, port 445, user demo, an empty pass field and domain WORKGROUP" class="img-large img-center" />

- **Give backups their own NAS account,** so a colleague's password change does not affect them.

Leave Auto Block on: it stops strangers from guessing passwords.

## Check that it worked

1. Open the remote in the Explorer and go into a shared folder. The files should be listed.
2. In **Remote Manager**, the card should no longer say **Sign-in failed**.
3. Click **Job Manager**, select your backup job and click **Run**. Then click its **History** icon: the latest run should read **Completed**.
4. Turn your scripts and other sync tools back on one at a time, with the new password. Recheck the DSM block list the next day.

<RvCta title="Stop one old password locking you out" subtitle="RcloneView checks a NAS password once, stops when it is rejected, and shows you which remote to correct." bullets={["Works with SFTP, FTP, WebDAV and SMB", "Sign-in failed badge in Remote Manager", "Nightly NAS backups: Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Go further

A failed night backup can go unnoticed for days. To notice sooner:

- Run the NAS backup with Job Scheduling (PLUS — included in the 14-day free trial), so every run is recorded in Job History. RcloneView must be running then; see [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).
- Send job results to your phone or inbox. Email through your own SMTP server is Free; Remote Control (PLUS) reports job status in Slack, Discord or Telegram.

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| **Sign-in failed** again after you typed the new password | The user name is wrong, or the account has no access to that service | Check **user**, then ask the administrator whether the account may use SFTP, SMB or WebDAV |
| Blocked again within minutes | Another program or device still sends the old password | Repeat Step 1, including devices that share a public address |
| Timeouts, but your address is not on the block list | The service is off, or a firewall or wrong port is in the way | See [Fix Synology NAS Detection and Connection Errors](https://rcloneview.com/support/blog/fix-synology-nas-detection-connection-errors-rcloneview) |
| The address is allowed, but the account is refused | DSM's separate Account Protection blocks untrusted clients after failed logins ([Synology](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/connection_security_account)) | An administrator can lift it under **Manage Protected Accounts** on the **Account** tab |
| A server other than your NAS bans you although the password is right | Too many requests, not failed logins | Add `--tpslimit 1` to **Global Rclone Flags** in Settings → **Embedded Rclone**. The [forum user above](https://forum.rclone.org/t/how-to-make-rclone-slow-ftp/26905) reported no further block with it, but it slows other remotes too |

## FAQ

**Does the protection cover rclone commands I run in a script?** No. It is part of RcloneView, so update the script's password before you turn it back on.

**Would an SSH key avoid the problem?** For SFTP, a key replaces the password, so a password change no longer breaks the remote. The key options are under **Show advanced options**; [Fix SFTP Public Key Authentication Errors](https://rcloneview.com/support/blog/fix-sftp-public-key-authentication-errors-rcloneview) covers the usual mistakes.

## What's free and what needs PLUS

- SFTP, SMB and WebDAV remotes: Free.
- Sign-in failure protection with **Edit Remote** and **Retry**: Free.
- Running jobs by hand, Job History and email through your own SMTP server: Free.
- Job Scheduling: PLUS.
- Remote Control (Slack, Discord, Telegram): PLUS.

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

Now review the backup itself: [Synology NAS integration](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer) goes from connecting the NAS to copying its folders to a cloud.

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [Synology: Protection (Auto Block)](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection) · [Synology: Account](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/connection_security_account) · [Synology: Security & Sign-in Protection specifications](https://www.synology.com/en-us/dsm/7.4/software_spec/signin_protection) · [rclone: Global flags and retries](https://rclone.org/docs/)

---

**Related Guides:**

- [Synology NAS Integration with RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [SFTP remote setup](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [Back Up Your NAS to Multiple Clouds](https://rcloneview.com/support/blog/backup-nas-to-multiple-clouds-rcloneview)
- [Email SMTP Job Notifications](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
