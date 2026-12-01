---
sidebar_position: 13
description: Create your own Google Drive OAuth client ID in the Google Cloud console and enter it in RcloneView, so your Google Drive remote no longer uses rclone's shared client ID.
keywords:
  - rcloneview
  - rclone
  - google drive
  - client_id
  - client_secret
  - OAuth
  - google cloud console
  - 403
  - rate limit
  - Remote Connection
  - remote storage
tags:
  - Remote-Storage
  - google-drive
  - OAuth
  - remote-connection
  - cloud-storage
date: 2026-12-02
author: Jay
---

# Use Your Own Google Drive Client ID

When a Google Drive remote has no `client_id`, rclone signs in with **rclone's shared client ID**. Many rclone users share that client ID's request limit, so a remote that uses it can be slow or fail with **403** errors. rclone's documentation also says the shared client ID is being retired and will stop working during 2026.

RcloneView shows this notice in the **Add Google Drive** and **Edit Remote** dialogs when `client_id` is empty:

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-light-02.png" alt="Add Google Drive dialog showing the shared client ID notice and the How to create your own client ID link" class="img-medium img-center" />

This guide shows how to create your own client ID and client secret, enter them in RcloneView, and sign in again.

---

## Step 1: Create a client ID in the Google Cloud console

These steps follow rclone's guide, [Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) (the page that the **How to create your own client ID** link opens). Google changes its console from time to time; if a label below doesn't match what you see, check rclone's guide.

1. Sign in to the [Google API Console](https://console.developers.google.com/). Any Google account works; it does not need to be the account that owns the Google Drive you want to connect.
2. Select a project, or create a new one.
3. Under **ENABLE APIS AND SERVICES**, search for "Drive" and enable the **Google Drive API**.
4. Click **Credentials** in the left panel (not **Create credentials**, which opens a wizard).
5. If you have not configured an OAuth consent screen yet, click **CONFIGURE CONSENT SCREEN**, then **Get started**:
   - Enter an **Application name** (for example, `rclone`) and a **User Support Email** (your own email is fine).
   - Under **Audience**, select **External**. (Google Workspace users can choose **Internal** instead; this limits use to users in your organization.)
   - Enter your contact information, agree to the terms, and click **Create**.
6. Add the scopes. Click **Data Access** in the left panel, click **Add or remove scopes**, and add these three scopes (or paste them into **Manually add scopes**), then click **Save**:
   - `https://www.googleapis.com/auth/docs`
   - `https://www.googleapis.com/auth/drive`
   - `https://www.googleapis.com/auth/drive.metadata.readonly`
7. Click **Audience**, click **+ Add users**, add yourself as a test user, and save.
8. Go to **Overview**, click **Create OAuth client**, choose the application type **Desktop app**, and click **Create**. The default name is fine.
9. Google shows a **client ID** and a **client secret**. Copy both and keep them somewhere safe.
10. If you chose **External**, go to **Audience** and click **PUBLISH APP**. If the button is greyed out, Google first needs an application home page and a privacy policy link under **Branding**; see rclone's guide for details. If you chose **Internal**, you can skip this step.

:::tip Testing vs. published
You can leave the app in **Testing**, but then Google's sign-in grant expires after about a week and you have to sign in again. Publishing the app avoids this. For personal use, Google does not require app verification; you only see an "unverified app" warning when you sign in, which you can accept.
:::

---

## Step 2: Enter the client ID in RcloneView

### For a new Google Drive remote

1. Click **`+ New Remote`** under the **Remote** menu and select **Google Drive**.

   <img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-light-01.png" alt="New Remote dialog with the list of providers including Google Drive" class="img-medium img-center" />

2. Enter a **Remote name**.
3. Click **`Show advanced options`**. The `client_id` and `client_secret` fields are in the advanced options.
4. Paste your client ID into **`client_id`** and your client secret into **`client_secret`**.
5. Click **`Add Remote`**. Your browser opens Google's sign-in page. Sign in and allow access, and the remote is added.

### For an existing Google Drive remote

1. Open the **Edit Remote** dialog for the remote: click the **gear icon** in the upper-right corner of the Explorer pane that shows the remote, or click **Edit** on the remote's card in **Remote Manager**. See [Edit Remote Settings](/howto/rcloneview-basic/remote-manager#edit-remote-settings).
2. Click **`Show advanced options`**.
3. Paste your client ID into **`client_id`** and your client secret into **`client_secret`**.
4. Click **`Save`**.

---

## Step 3: Sign in again

A Google sign-in that was made with the shared client ID does not carry over to your own client ID, so the remote has to sign in again with the new one.

- When you save an existing Google Drive remote, rclone renews the sign-in and your browser opens Google's sign-in page, as it did when you first added the remote. Sign in with the account that owns the Google Drive and allow access.
- If you see an "unverified app" warning, it refers to the app you created in Step 1. You can accept it.
- If the remote still fails after saving, add a new Google Drive remote with the same client ID and client secret (see "For a new Google Drive remote" in Step 2), then delete the old remote in **Remote Manager**.

Once `client_id` has a value, the shared client ID notice no longer appears in the dialog.

:::note Google Photos
Google Photos remotes need their own client ID too, with a different procedure (the Photos Library API and its scopes). See rclone's guide: [Google Photos: Making your own client_id](https://rclone.org/googlephotos/#making-your-own-client-id).
:::

:::info External rclone
This guide assumes RcloneView's built-in rclone, which can open a browser on your computer for the sign-in. For an rclone running on a server without a browser, see [Add Google Drive to External Rclone on AWS EC2](/howto/remote-storage-connection-settings/ec2-google-drive-connection).
:::

---

## Related Guides

- [Auto Login (OneDrive, Box ...)](/howto/remote-storage-connection-settings/add-oath-online-login)
- [Edit Remote Settings](/howto/rcloneview-basic/remote-manager#edit-remote-settings)
- [Google Shared Drive (CLI)](/howto/remote-storage-connection-settings/connect-using-cli/add-google-shared-drive)
- [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id)
