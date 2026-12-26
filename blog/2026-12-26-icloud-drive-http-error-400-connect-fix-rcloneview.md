---
slug: icloud-drive-http-error-400-connect-fix-rcloneview
title: "iCloud Drive \"HTTP error 400\" When Connecting rclone — What to Try"
authors:
  - kai
description: "iCloud Drive \"HTTP error 400\" or \"Invalid Session Token\" in rclone and RcloneView: check the rclone version, sign in again, and what users report works."
keywords:
  - 'iCloud Drive "HTTP error 400" when connecting rclone'
  - rclone iCloud Invalid Session Token
  - rclone iclouddrive 400 Bad Request
  - rclone config reconnect icloud error
  - rclone authSRPInit HTTP error 400
  - iCloud Drive rclone Mac
  - rclone iCloud user-agent workaround
  - rclone iCloud no 2FA prompt
  - RcloneView iCloud Drive setup
tags:
  - RcloneView
  - troubleshooting
  - rclone
  - macos
  - cli
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# iCloud Drive "HTTP error 400" When Connecting rclone — What to Try

:::tip[Quick answer]

- If the message says `Invalid Session Token`, check your rclone version. rclone replaced its iCloud sign-in in v1.74.0, and the reports of this message come from older versions. Update, then create the remote again.
- If you're on v1.74 or later and still get a 400, retry with a clean remote. No confirmed fix exists for that case, so there is also a route on a Mac that avoids the sign-in.
- Up to five steps in RcloneView's Terminal tab, with your iPhone or another trusted device nearby. Every step is free.

:::

You typed your Apple ID and password into `rclone config` on your Mac, and instead of asking for a 2FA code, rclone stopped with `HTTP error 400 (400 Bad Request)`. Or the remote worked for a month and now refuses to reconnect. Your password may be fine: some people who hit this could still sign in to iCloud.com.

<!-- truncate -->

:::caution iCloud Drive is an experimental rclone backend
rclone lists it in Tier 4, "Experimental" ([rclone support tiers](https://rclone.org/tiers/), as of December 2026). It may break or change whenever Apple changes its sign-in. The fixes below are what the changelog documents and what users report, not guarantees.
:::

## What "HTTP error 400" means

Apple's sign-in server rejected rclone's request before the login was complete. That's why there is often no 2FA prompt. It shows up when you create the remote with `rclone config`, or when you run `rclone config reconnect` after the old session ended. Two versions of the message are in circulation:

```
HTTP error 400 (400 Bad Request) returned body: "{\"success\":false,\"error\":\"Invalid Session Token\"}"
```

This one fills a [60-post thread on the rclone forum](https://forum.rclone.org/t/icloud-connect-not-working-http-error-400/52019), from July 2025 to February 2026, on macOS, Linux and Windows. The version numbers posted there are v1.70 to v1.72.

```
authSRPInit: HTTP error 400
"serviceErrors": [{"code": "-900007"}]
```

This one, shortened here, comes from the newer sign-in code. A user [reported it in December 2026](https://forum.rclone.org/t/icloud-drive-sign-in-fails-with-http-401-20283-on-rclone-v1-76-0/54580) with rclone v1.76.0 on an Apple silicon Mac.

## Causes and fixes

| Cause | How to check | Fix |
|---|---|---|
| rclone is older than v1.74.0 and uses the old sign-in | The message says `Invalid Session Token`; `rclone version` shows v1.73 or lower | Update rclone (Steps 1 and 2) |
| The saved session has ended | The remote is about a month old; the trust token lasts 30 days | Reconnect (Step 3) |
| Old sign-in data is left in the remote | Reconnecting gives the same error | Recreate the remote (Step 4) |
| Apple refuses the first request of the new sign-in | `authSRPInit` and `-900007` on v1.74 or later | Wait and retry, or skip the sign-in (Steps 4 and 5) |
| App-specific password | You generated the password for one app on Apple's account page | Use your regular Apple ID password. [rclone's docs](https://rclone.org/iclouddrive/) say app-specific ones are not accepted |

## Fix it step by step

### Step 1 — Check which rclone is running

1. Look at the footer of the RcloneView window. It shows the connected rclone, for example `rclone v1.76.0`.
2. Click the **Terminal** tab at the bottom and run:

```
rclone version
```

You should now see v1.74.0 or higher in both places. iCloud Drive has existed since v1.69, but the [rclone changelog](https://rclone.org/changelog/) lists "Replace plaintext signin with SRP authentication" under v1.74.0 (May 2026). Later releases fixed more: approval with Advanced Data Protection in v1.74.3, and valid 2FA codes failing with a 409 in v1.75.0.

If the numbers differ, or you got the 400 in another terminal app, the Mac has a second, possibly older rclone.

### Step 2 — Update rclone if it is older

1. Update RcloneView itself: **Help** tab → **Check for Updates**. Current builds bundle rclone v1.76.0.
2. To update only rclone, open **Settings** → **Rclone Connections** and click **Self Update** on the embedded connection, then **Install Stable**. The [connection guide](https://rcloneview.com/support/howto/rcloneview-basic/connection-manager) shows the screen. On Linux the bundled rclone can't be replaced this way, so download a new RcloneView package instead.
3. Run `rclone version` again.

You should now see the new number. If you were already on v1.74 or later, continue with Step 3.

### Step 3 — Path A: reconnect an existing remote

Creating the remote for the first time? Go to Step 4.

1. On your iPhone, open Settings > Apple Account > iCloud and turn on **Access iCloud Data on the Web**. rclone needs it.
2. In the Terminal, run `rclone listremotes` to get the exact remote name.
3. Run this with your name and a colon at the end:

```
rclone config reconnect icloud:
```

4. Enter the code at `config_2fa>`. No Apple device at hand? Type `sms` to get it as a text message.

You should now see the command finish without an error. Several users mention a second 2FA popup on the phone; the first code was the one that worked for them.

### Step 4 — Path B: create the remote again

rclone's docs suggest clearing old sign-in data, or deleting and recreating the remote, when stale state remains.

1. On the **Remote** tab, open **Remote Manager** and delete the iCloud remote. This removes the connection, not your files.
2. If you start from **New Remote** → **iCloud Drive** on a Mac, RcloneView 1.7.7 tells you to use the command line:

<img src="/support/images/en/captures/macos/new-remote-icloud-drive-mac-dark-01.png" alt="RcloneView on macOS with the Add iCloud Drive dialog, which says iclouddrive can only be added via the command-line interface and offers the buttons Use CLI instead and Cancel" class="img-large img-center" />

3. In the **Terminal** tab, run `rclone config` and type `n`.
4. Enter the same name as before, so saved jobs still match. At `Storage>`, type `iclouddrive`.
5. Keep `drive` at `service>`. Enter your Apple ID, answer `y` to type in your own password, and enter your regular one.
6. Answer `n` to the advanced config, enter the 2FA code, and confirm with `y`. Type `q` to leave the setup.

You should now see the remote in **Remote Manager**. The [iCloud Drive guide](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive) lists each prompt.

Still `-900007`? Leave it for a while and run it again. For the user in the December report, two attempts on the same Mac failed at two different points, so one failure doesn't tell you much.

### Step 5 — Path C: skip the sign-in on a Mac

Your Mac already has iCloud Drive in Finder. If your goal is to get files into another cloud or onto a NAS, you can go around the rclone backend:

1. In Finder, open **iCloud Drive** and copy the folder you need to a normal folder, for example `~/icloud-export`. Make sure the Mac has room for it.
2. Wait until Finder has finished copying.
3. In RcloneView, open that local folder in one pane and the destination in the other.
4. On the **Home** tab, click **Copy**, run a **Dry run**, then **Run**.

You should now see the files arrive in the **Transfer** tab. If the local folder looks empty, macOS is blocking access: see [Can't See Local Folders on Mac](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac).

## Workarounds that no longer help

- **`--user-agent` with a random string.** Users confirmed it in September 2025. In November 2025 the person who posted it wrote that Apple seems to block it now, and later replies agree.
- **Building rclone from source.** This helped some people and not others, and it was for versions before the new sign-in.
- **Scripts that copy cookies from your browser.** Users reported success up to February 2026. They hand your live iCloud session to a third-party script, so try a current rclone before you consider one.

## Confirm it's fixed

1. In the Terminal, run `rclone lsd icloud:`. It should list your top-level iCloud Drive folders.
2. Open the remote in an Explorer pane and go into two or three folders.
3. Run the job that failed. **Job History** should show **Completed**.

If the listing fails with `Missing PCS cookies` instead, the 400 is solved and you have a different problem: [fix the PCS cookies error](https://rcloneview.com/support/blog/icloud-missing-pcs-cookies-error-fix-rcloneview).

<RvCta title="Test the iCloud sign-in in one window" subtitle="RcloneView shows the rclone version in its footer and runs rclone config in its own Terminal, so you can check, reconnect and browse iCloud Drive in one place." bullets={["Built-in Terminal for rclone config", "rclone version shown in the footer", "Email alerts through our relay (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Prevent it next time

- **Plan for a monthly sign-in.** The trust token is valid for 30 days ([rclone docs](https://rclone.org/iclouddrive/), as of December 2026). Put `rclone config reconnect icloud:` in your calendar before it runs out.
- **Get told when a run fails.** If you copy iCloud Drive every night with Job Scheduling (PLUS — included in the 14-day free trial), an expired session stops the backup. Email notifications through your own SMTP server are free; the RcloneView Email Relay (PLUS) needs no server.

## Still stuck?

1. Open **Settings** → **Embedded Rclone** and turn on **Enable rclone Logging**.
2. Set **Log level** to DEBUG and click **Restart Embedded Rclone**.
3. Open the iCloud remote again so the error is recorded. For a failure during setup, run `rclone config -vv` in the Terminal and copy the last lines.
4. Click **Open log folder**. Remove your Apple ID, cookies and tokens from the text, then post it on the [RcloneView forum](https://forum.rcloneview.com) with your rclone version.

## FAQ

**Is Apple blocking my account?** The reports don't point that way. Users who checked could sign in to iCloud.com while rclone was refused.

**I get HTTP error 302 with `iCloud.com.cn`. Is that the same?** No. That reply concerns accounts in mainland China. In October 2025, a forum volunteer confirmed rclone did not support them.

## What's free and what needs PLUS

- Terminal tab, Remote Manager and rclone updates: Free.
- Copy jobs, Dry Run and Job History: Free.
- Email notifications with your own SMTP server: Free. RcloneView Email Relay: PLUS.
- Job Scheduling: PLUS.

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

Once `rclone lsd icloud:` lists your folders, make a second copy while the session is fresh: [Migrate iCloud Drive to Google Drive](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview).

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [rclone: iCloud Drive](https://rclone.org/iclouddrive/) · [rclone changelog](https://rclone.org/changelog/) · [rclone forum: iCloud HTTP error 400](https://forum.rclone.org/t/icloud-connect-not-working-http-error-400/52019) · [rclone forum: sign-in fails on v1.76.0](https://forum.rclone.org/t/icloud-drive-sign-in-fails-with-http-401-20283-on-rclone-v1-76-0/54580)

---

**Related Guides:**

- [iCloud Drive (connect using the CLI)](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)
- [Using the Terminal in RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/using-terminal-in-rcloneview)
- [iCloud "Missing PCS cookies from the request" (HTTP 423) — Fix](https://rcloneview.com/support/blog/icloud-missing-pcs-cookies-error-fix-rcloneview)
- [Migrate iCloud Drive to Google Drive](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview)

<CloudSupportGrid />
