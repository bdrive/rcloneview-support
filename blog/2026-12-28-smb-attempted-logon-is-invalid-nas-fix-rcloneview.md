---
slug: smb-attempted-logon-is-invalid-nas-fix-rcloneview
title: "SMB \"The attempted logon is invalid\" Connecting to a NAS — Fix the User, Password or Domain"
authors:
  - robin
description: "SMB \"The attempted logon is invalid\" on a NAS means the server refused the user, password or domain. Find the wrong field and correct it in RcloneView."
keywords:
  - 'SMB "The attempted logon is invalid" connecting to a NAS'
  - couldn't connect SMB response error
  - rclone SMB authentication error
  - rclone SMB bad username or authentication information
  - STATUS_LOGON_FAILURE NAS
  - rclone SMB domain WORKGROUP
  - Synology SMB login failed
  - SMB share works in Windows but not rclone
  - RcloneView SMB remote
tags:
  - RcloneView
  - smb
  - nas
  - synology
  - troubleshooting
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# SMB "The attempted logon is invalid" Connecting to a NAS — Fix the User, Password or Domain

:::tip[Quick answer]

- The NAS answered and refused the login. Open **Edit Remote**, enter the NAS account in **user**, retype its real password in **pass**, and set **domain** back to `WORKGROUP` unless your NAS has joined a Windows domain.
- Four steps. Have the NAS user name and password ready, and an administrator login in case the account itself needs a change.
- Everything in this fix is Free, including the protection that stops RcloneView from repeating a rejected password.

:::

You are adding your NAS to RcloneView so its folders can get a second copy in the cloud. The address is right, the share opens fine in Windows or Finder, and still the connection ends in a logon error. That narrows it down: the network works, and one of three login fields does not match what the NAS expects.

<!-- truncate -->

## What "The attempted logon is invalid" means

The full message from rclone, the engine inside RcloneView, looks like this:

```
couldn't connect SMB: response error: The attempted logon is invalid. This is either due to a bad username or authentication information.
```

The second half is the server's own answer. Microsoft lists that text as status `0xC000006D`, `STATUS_LOGON_FAILURE` ([Microsoft NTSTATUS values](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-erref/596a1078-e883-4972-9bbc-49e60bebca55), as of December 2026). You can therefore stop checking cables, firewalls and port 445: a machine at that address received your login and turned it down.

It appears when you open the remote, or when a mount or job tries to use it. In RcloneView 1.6 or later the pane then shows **Sign-in failed**, the reason, and the buttons **Edit Remote** and **Retry**.

Two similar messages have other fixes:

- "The user account has been automatically locked because too many invalid logon attempts…" means the account is locked. Unlock it on the NAS first.
- "The specified share name cannot be found on the remote server" means the login worked and the share name in the path is wrong.

## Causes and fixes

| Cause | How to check | Fix |
|---|---|---|
| Wrong or outdated password | Sign in to the NAS's web page with the same account | Retype it in **pass** (Step 2) |
| **user** is empty or holds your computer's user name | Look at the **user** field; when blank, rclone uses the current user name ([rclone SMB](https://rclone.org/smb/)) | Enter the NAS account name |
| **domain** does not match | Look for `localhost`, a PC name or an old company domain | Set `WORKGROUP`, rclone's default, or your real Windows domain |
| The password in `rclone.conf` was typed in by hand | You, or a script, edited the file | Retype the password in the form, not in the file |
| The account may not use SMB | The same login fails from Windows or Finder too | Allow SMB for the account on the NAS (Step 4) |
| You tried to connect without a login | **user** and **pass** are both empty | Use an account; for guest access, enter `guest` with an empty password |

## Fix it step by step

RcloneView is a desktop app that reaches the NAS over the network. You run these steps on your computer, not on the NAS.

### Step 1 — Open the rejected remote

1. On the **Remote** tab, click **Remote Manager**.
2. Find the card marked **Sign-in failed**. If you have several NAS remotes, this shows which login was refused.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-02.png" alt="RcloneView Remote Manager cards for MEGA, Google Drive and Home NAS with usage rings, and Office NAS with a lock icon and Sign-in failed" class="img-large img-center" />

3. Click **Open** to read the reason in the Explorer pane, then click **Edit Remote**.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-01.png" alt="RcloneView Explorer pane with a lock icon, Sign-in failed, the reason sign-in was refused, and the Edit Remote and Retry buttons" class="img-large img-center" />

The screenshots show an SFTP remote. An SMB remote gets the same screen with the logon message above in place of the SSH text.

You should now see the remote's settings. More ways to reach them are in [Add and Manage Remote Storages](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager).

### Step 2 — Correct user, pass and domain

These are the fields of an SMB remote, here in the form for a new one:

<img src="/support/images/en/captures/macos/new-remote-smb-mac-dark-01.png" alt="RcloneView Add SMB / CIFS form with Remote name Office NAS SMB, host 192.168.1.20, port 445, user demo, an empty pass field, domain WORKGROUP and the Add Remote button" class="img-large img-center" />

1. **host**: only the address or name of the NAS, such as `192.168.1.20`. Leave out `smb://`, backslashes and the share name.
2. **port**: `445`, unless you changed it on the NAS.
3. **user**: the account created on the NAS, such as `backup`. A Windows or Mac user name works only if the NAS has an account with the same name and password.
4. **pass**: clear it and type the real password. Don't paste the scrambled value from `rclone.conf`.
5. **domain**: `WORKGROUP` for a home or small-office NAS with local accounts. If the NAS has joined a Windows domain, enter that domain's name.
6. Click **Save**.

You should now be back in RcloneView with the login updated.

Two reports on the rclone forum came down to password and domain. One user found that their password [had not been obscured in the config file](https://forum.rclone.org/t/authentication-error-if-i-try-to-connect-an-smb-server/43061), the form rclone needs it in. Another, who had started with `domain = localhost`, could open the share in Windows but not in rclone, and finally [reported a domain issue](https://forum.rclone.org/t/smb-share-working-in-windows-but-not-rclone/47320) as the cause.

### Step 3 — Try the same login outside RcloneView

If the logon is still refused, find out whether the account or the remote is at fault.

- **Windows:** open Command Prompt and run the line below with your own address, share and account. The `*` makes Windows ask for the password ([Microsoft: net use](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/gg651155%28v=ws.11%29), as of December 2026).

```
net use \\192.168.1.20\backup * /user:backup
```

- **macOS:** in Finder, choose **Go** > **Connect to Server**, enter `smb://192.168.1.20` and sign in with the same account ([Apple: Connect to servers](https://support.apple.com/guide/mac-help/connect-mac-shared-computers-servers-mchlp1140/mac), as of December 2026).

Type the login rather than trusting a share that is already open: that window may be using a different, saved account.

If this login works, go back to Step 2 and compare **user** and **domain** letter by letter. If it fails too, continue with Step 4.

### Step 4 — Check the account on the NAS

On a Synology with DSM 7 (menus as of December 2026), as an administrator:

1. Go to **Control Panel** > **File Services** and check that **Enable SMB service** is ticked ([Synology: SMB Settings](https://kb.synology.com/en-us/DSM/help/SMBService/smbservice_smb_settings)).
2. Go to **Control Panel** > **Application Privileges**, select SMB and click **Edit**. The account should have **Allow**; a **Deny** on the user or a group wins over it ([Synology: Application Privileges](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/application_appprivilege)).
3. If you are unsure of the password, set a new one for this account and repeat Step 2.

On another NAS brand, look for the same three things: SMB service on, account active, account allowed to use SMB.

## Confirm it's fixed

1. Open the remote again, or click **Retry** if the message is still on screen.
2. The top level should list the NAS's shares as folders. Go into one and check that you see files.
3. In **Remote Manager**, the **Sign-in failed** badge should be gone.
4. Copy one small file from the NAS to a local folder. If the login works but one share stays closed, the account lacks permission on that share.

<RvCta title="See which NAS login was refused" subtitle="RcloneView shows the reason a NAS rejected your password and takes you to the fields to correct." bullets={["One check, then it stops reconnecting", "SMB, SFTP, FTP and WebDAV remotes", "Free on Windows, macOS and Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Prevent it next time

- **Create a NAS account only for backups.** Changing your own password then no longer breaks the remote.
- **Update every remote after a password change.** One NAS may have an SMB and an SFTP remote, each with its own saved password.
- **Get told when a run fails.** If you copy the NAS to a cloud with Job Scheduling (PLUS — included in the 14-day free trial), nobody is watching at 2 a.m. Turn on email notifications: your own SMTP server is Free, and RcloneView Email Relay (PLUS) needs no SMTP setup.

If the NAS stopped answering after many failed attempts, that is a different problem: see [Synology Blocked Your IP?](https://rcloneview.com/support/blog/synology-auto-block-ip-rclone-sign-in-failures-rcloneview)

## Still stuck?

1. Go to Settings > **Embedded Rclone** and tick **Enable rclone Logging**.
2. Set the log level to **DEBUG** and click **Restart Embedded Rclone**. This stops running mounts and transfers.
3. Open the SMB remote once to reproduce the error.
4. Click **Open log folder** and look for the `couldn't connect SMB` line.

Post that line, your NAS model and your **domain** value on the [RcloneView forum](https://forum.rcloneview.com). Remove user names and addresses first.

## FAQ

**The share opens in Windows. Why not here?** Windows may sign in with saved credentials or another domain. Compare the account it uses with **user** and **domain** in the remote.

**Can I use SFTP or WebDAV instead?** Yes, if the NAS offers them. Both are Free in RcloneView and have no **domain** field to get wrong: [SFTP setup](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp).

## What's free and what needs PLUS

- SMB, SFTP and WebDAV remotes: Free.
- Sign-in failure protection with **Edit Remote** and **Retry**: Free.
- Email notifications through your own SMTP server: Free.
- Job Scheduling and RcloneView Email Relay: PLUS.

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

With the shares open, give them that second copy: [3-2-1 Backup at Home](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview) goes from the NAS remote to a cloud copy.

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [Microsoft: NTSTATUS values](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-erref/596a1078-e883-4972-9bbc-49e60bebca55) · [rclone: SMB](https://rclone.org/smb/) · [Synology: SMB Settings](https://kb.synology.com/en-us/DSM/help/SMBService/smbservice_smb_settings) · [Synology: Application Privileges](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/application_appprivilege)

---

**Related Guides:**

- [Synology NAS Integration: Auto-Detection, Setup and File Transfer](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [Add and Manage Remote Storages in RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [3-2-1 Backup at Home: A NAS Plus One Cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Mount SFTP and SMB as Local Drives](https://rcloneview.com/support/blog/mount-sftp-smb-local-drive-rcloneview)

<CloudSupportGrid />
