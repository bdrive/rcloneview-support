---
slug: sftp-no-supported-methods-remain-nas-fix-rcloneview
title: "SFTP \"unable to authenticate ... no supported methods remain\" — Fix for NAS and Servers"
authors:
  - morgan
description: "SFTP says unable to authenticate, no supported methods remain? Read the brackets in the error, then fix the password or SSH key for your NAS in RcloneView."
keywords:
  - 'SFTP "unable to authenticate ... no supported methods remain"'
  - ssh handshake failed unable to authenticate
  - attempted methods none password
  - attempted methods none publickey
  - rclone SFTP no supported methods remain
  - Synology SFTP login failed
  - rclone SFTP key_file
  - NAS SFTP password or SSH key
  - RcloneView SFTP sign-in failed
tags:
  - RcloneView
  - sftp
  - nas
  - synology
  - troubleshooting
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# SFTP "unable to authenticate ... no supported methods remain" — Fix for NAS and Servers

:::tip[Quick answer]

- The server answered but refused your login. Look at the word in brackets after "attempted methods": `password` means it refused the password, `publickey` means it refused the key, and `none` alone means it doesn't accept the login type you set up.
- Open **Edit Remote** in RcloneView, correct **user** and **pass** or switch to a key file, then open the remote again. No terminal for a password fix.
- SFTP remotes and sign-in failure protection are Free.

:::

You're connecting your computer to the NAS over SFTP so you can copy its folders to a cloud. The address is right, the NAS is on, and you still get a long line that ends in "no supported methods remain". Trying again with the same details won't help, and on a NAS it can get your computer blocked.

<!-- truncate -->

## What "unable to authenticate ... no supported methods remain" means

The full message looks like this:

```text
NewFs: couldn't connect SSH: ssh: handshake failed: ssh: unable to authenticate, attempted methods [none password], no supported methods remain
```

SFTP runs over SSH, and this line comes from rclone, the engine inside RcloneView. Your computer reached the server, so the host and port lead to an SSH service. The login is what failed: every method your remote could offer has been used up.

rclone can sign in with a password, a key file or an ssh-agent ([rclone SFTP docs](https://rclone.org/sftp/), as of December 2026). The brackets list what it tried. We checked each case with rclone 1.76 against test servers:

| In the brackets | What happened | Go to |
|---|---|---|
| `[none password]`, sometimes followed by `keyboard-interactive` | A password was sent and refused | Steps 2 and 3 |
| `[none publickey]` | A key was offered and refused | Step 4 |
| `[none]` | The server doesn't accept the type you set up, such as a password on a key-only server | Step 4 |

`none` is always there. It is the opening request that asks the server what it accepts.

## Causes and fixes

| Cause | How to check | Fix |
|---|---|---|
| Wrong or old password | Sign in to the NAS web page with the same account | Type it again in **pass** (Step 2) |
| Wrong user name | **user** shows your computer's user name | Enter the NAS account name (Step 2) |
| The account may not use SFTP | Other accounts can connect | Allow it on the NAS (Step 3) |
| The server accepts only keys | The brackets show `[none]` | Add a key file (Step 4) |
| The server doesn't know your key | The brackets show `[none publickey]` | Register the public key for that account (Step 4) |
| Password pasted straight into `rclone.conf` or a Docker file | The remote wasn't made in a form | Enter it in **Edit Remote**, or run it through `rclone obscure` first |
| The server allows only certain networks | It works from one network and not another | Ask the administrator to allow your address |

The last two come from real cases. A Synology owner had [base64-encoded the password](https://forum.rclone.org/t/cannot-mount-sftp-volume-with-docker-compose/53016) for a Docker volume and was told to use `rclone obscure` instead. In another thread, a user on the rclone forum reported that [allowing their network on the SFTP server's side](https://forum.rclone.org/t/unable-to-connect-to-sftp-no-supported-methods-remain/52976) cleared the error, although the log pointed at the password.

## Fix it step by step

You need the NAS or server account name, its password or private key, and RcloneView 1.7 or later on your own computer. RcloneView is a desktop app that connects over the network; don't install it on the NAS.

### Step 1 — Read the message, and don't click Retry yet

1. Open the SFTP remote in an Explorer pane. A rejected password shows **Sign-in failed** with rclone's message under it.
2. Note the word in the brackets.

You should now see **Edit Remote** and **Retry** below the message.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-01.png" alt="RcloneView Explorer pane for the SFTP remote Office NAS showing Sign-in failed, the message ssh: unable to authenticate, attempted methods none password, no supported methods remain, and the buttons Edit Remote and Retry" class="img-large img-center" />

Every retry with the same password is another failed login. Synology's Auto Block feature blocks an IP address after too many of them ([Synology](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection), as of December 2026). RcloneView 1.6 and later checks a password once and stops when it is rejected. Other tools on the same computer may keep trying, so pause them.

### Step 2 — Correct the user name and password

1. Click **Edit Remote**.
2. Check **user**. rclone fills in your computer's user name by default, and that is often not the NAS account.
3. Clear **pass** and type the password by hand. A copied password can carry a space at the end.
4. Check **host** and **port**. The SFTP default is `22`, but the NAS may use a custom one.
5. Save the change and open the remote again.

You should now see the NAS folders. The fields are the same as in the **Add SFTP** form:

<img src="/support/images/en/captures/macos/new-remote-sftp-mac-dark-01.png" alt="RcloneView Add SFTP form with Remote name Synology SFTP, host 192.168.1.20, port 22, user demo, an empty pass field described as SSH password, leave blank to use ssh-agent, and the Show advanced options link" class="img-large img-center" />

For a new connection, follow the [SFTP setup guide](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp).

### Step 3 — Allow the account to use SFTP on the NAS

If the password works on the NAS web page but not here, check the account's rights. On Synology DSM 7:

1. Go to **Control Panel** > **File Services** > **FTP** and find the SFTP section. **Enable SFTP service** should be ticked, and the port should match your remote.
2. Go to **Control Panel** > **User & Group**, select the account and click **Edit**.
3. Check that the account is not disabled and that its application permissions allow SFTP. If the account belongs to several groups, look for a Deny: [Synology gives Deny priority over Allow](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_user_create).

You should now be able to open the remote with **Retry**. On a Linux server, ask the administrator about `PasswordAuthentication` and `AllowUsers`. The first turns password logins on or off, and the second limits who may sign in ([sshd_config manual](https://man.openbsd.org/sshd_config)).

### Step 4 — Path B: sign in with a key instead

Use this when the brackets show `[none]` or `[none publickey]`.

1. Make sure the **public** key (the `.pub` file) is registered on the server for the account in **user**. Synology's [key pair tutorial](https://kb.synology.com/en-us/DSM/tutorial/How_to_log_in_to_DSM_with_key_pairs_as_admin_or_root_permission_via_SSH_on_computers) shows this for an administrator account. It does use a terminal.
2. In **Edit Remote**, clear **pass** and click **Show advanced options**.
3. In `key_file`, enter the full path of the **private** key, for example `C:\Users\you\.ssh\id_rsa` or `~/.ssh/id_rsa`.
4. Save the change and open the remote again.

You should now see your folders. If the message changes to "no key found", the path points to the `.pub` file or to a file that isn't a key.

If your key has a passphrase, enter it in `key_file_pass`. The [rclone docs](https://rclone.org/sftp/) (as of December 2026) say that passphrase-protected keys in the newer OpenSSH format can't be used, although one did open in our test with rclone 1.76. If yours is refused, load it into your computer's ssh-agent and leave **pass** and `key_file` empty. On Windows, the only agent rclone supports is PuTTY's Pageant.

## Confirm it's fixed

1. Open the remote and go into a shared folder. The files should be listed.
2. On the **Remote** tab, open **Remote Manager**. A remote with a rejected password carries a **Sign-in failed** badge where the others show their storage. Your remote should no longer have it.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-02.png" alt="RcloneView Remote Manager where MEGA, Google Drive and Home NAS show storage usage rings and the SFTP remote Office NAS shows a lock icon and Sign-in failed, the badge to look for" class="img-large img-center" />

3. Copy one small file to the NAS and back. This proves that the account can write as well as read.

<RvCta title="See why your NAS refused the login" subtitle="RcloneView shows rclone's own message with an Edit Remote button next to it, and stops after one rejected password." bullets={["SFTP, FTP, WebDAV and SMB remotes", "Key file or password in one form", "Free on Windows, macOS and Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Prevent it next time

- **Create a separate NAS account for copying.** A change to your own password then doesn't break the remote.
- **Update every remote after a password change.** An SFTP and an SMB remote for the same NAS each keep their own copy.
- **Get told about failures.** If you run the NAS copy at night with Job Scheduling (PLUS — included in the 14-day free trial), turn on email notifications too. They are Free with your own SMTP server. Remote Control (PLUS) sends job status to Slack, Discord or Telegram.

## Still stuck?

1. In Settings, open **Embedded Rclone** and tick **Enable rclone Logging**.
2. Set **Log level** to **DEBUG** and restart the embedded rclone.
3. Open the remote once, then click **Open log folder**.
4. Remove host names and user names, and post the lines around "handshake failed" at [forum.rcloneview.com](https://forum.rcloneview.com).

Also ask for the server's own log. It usually records why it refused the login, which the client never sees.

## FAQ

**The same login works in WinSCP. Why not here?** Compare what each app sends: the user name, the port, and whether WinSCP uses a saved key. Also check that both run on the same computer, because a server that allows only certain addresses treats two machines differently.

**I'm connected now, but rclone commands on my Synology fail oddly. Why?** Start the path with a slash, as in `rclone lsd "Synology SFTP:/"`. The [rclone docs](https://rclone.org/sftp/) name Synology as a server that needs the leading `/`.

**Is "connection refused" the same problem?** No. In that case the login never started. See [Fix SFTP Connection Refused and Timeout Errors](https://rcloneview.com/support/blog/fix-sftp-connection-refused-timeout-rcloneview).

## What's free and what needs PLUS

- SFTP remotes with a password or a key: Free.
- Sign-in failure protection, **Edit Remote** and **Retry**: Free.
- Email notifications through your own SMTP server: Free.
- Job Scheduling: PLUS.
- Remote Control (Slack, Discord, Telegram): PLUS.

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

With the NAS connected, use it: [Synology NAS integration](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer) shows how to copy its folders to a cloud.

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources (as of December 2026):** [rclone: SFTP](https://rclone.org/sftp/) · [Synology: SFTP](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_ftp_sftp) · [Synology: Protection (Auto Block)](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection) · [OpenSSH: sshd_config](https://man.openbsd.org/sshd_config)

---

**Related Guides:**

- [SFTP remote setup](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [Synology Blocked Your IP? Unblock, Fix, Reconnect](https://rcloneview.com/support/blog/synology-auto-block-ip-rclone-sign-in-failures-rcloneview)
- [3-2-1 Backup at Home: NAS Plus One Cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
