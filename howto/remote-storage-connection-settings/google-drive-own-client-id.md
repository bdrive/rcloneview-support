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

When a Google Drive remote has no `client_id`, rclone signs in with **rclone's shared client ID**. Many rclone users share that client ID's request limit, so a remote that uses it can be slow or fail with **403** errors. rclone's documentation says the shared client ID is being retired, and on November 26, 2026 rclone's author [announced on the rclone forum](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) that Google will keep it but rate-limit it heavily from April 1, 2027.

RcloneView shows this notice in the **Add Google Drive** and **Edit Remote** dialogs when `client_id` is empty:

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-light-02.png" alt="Add Google Drive dialog showing the shared client ID notice and the How to create your own client ID link" class="img-medium img-center" />

This guide shows how to create your own client ID and client secret in the Google Cloud console, enter them in RcloneView, and sign in again. Steps 1 to 5 take place in the Google Cloud console; Steps 6 and 7 take place in RcloneView.

Prefer to watch? This 3-minute video follows every step below, with English captions.

<div style={{position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', marginBottom: '1.5rem'}}>
  <iframe src="https://www.youtube-nocookie.com/embed/Oi2yuvnki4s" title="Google Drive Client ID for rclone: Step-by-Step Setup in RcloneView" style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0}} allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen loading="lazy"></iframe>
</div>

These steps follow rclone's guide, [Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) (the page that the **How to create your own client ID** link opens), and match the Google Cloud console as of December 2026. Google changes its console from time to time; if a label below doesn't match what you see, check rclone's guide.

---

## Step 1: Create a project and enable the Google Drive API

1. Sign in to the [Google Cloud console](https://console.cloud.google.com/). Any Google account works; it does not need to be the account that owns the Google Drive you want to connect.
2. Open the project picker at the top of the page and create a new project (or select an existing one). Enter a **Project name** (for example, `rcloneview-client-id`) and click **Create**. If you sign in with a Google Workspace account, an **Organization** field is also shown with your organization's domain (the screenshot below was taken with a Workspace account); leave it as it is. With a personal Google account (Gmail), there is no **Organization** field; **Location** shows **No organization**, and you can leave that as it is too.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-new-project.png" alt="Google Cloud New Project page with the project name rcloneview-client-id and the Create button" class="img-large img-center" />

3. Make sure the new project is selected at the top of the page. Search for **Google Drive API** in the search bar, open it, and click **Enable**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-enable-google-drive-api.png" alt="Google Drive API product details page with the Enable button" class="img-large img-center" />

---

## Step 2: Configure the OAuth consent screen

1. Go to **APIs & Services** › **Credentials** (click **Credentials** in the left panel, not **Create credentials**, which opens a wizard). A banner says "Remember to configure the OAuth consent screen". Click **Configure consent screen**, then click **Get started**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-credentials-configure-consent-screen.png" alt="Credentials page with the banner asking to configure the OAuth consent screen and the Configure consent screen button" class="img-large img-center" />

2. The **Project configuration** wizard opens. Under **1 App Information**, enter an **App name** (for example, `rclone`) and choose a **User support email** (your own email is fine). Click **Next**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-consent-app-information.png" alt="Project configuration wizard, App Information step with the App name rclone and a user support email" class="img-large img-center" />

3. Under **2 Audience**, select **External** and click **Next**. If you use a Google Workspace account and only people in your organization will use this client ID, you can select **Internal** instead; you then don't need test users or publishing (Step 4).

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-consent-audience-external.png" alt="Project configuration wizard, Audience step with Internal and External options and External selected" class="img-large img-center" />

4. Under **3 Contact Information**, enter an email address where Google can notify you about the project, and click **Next**.
5. Under **4 Finish**, check **I agree to the Google API Services User Data Policy**, click **Continue**, and then click **Create**.

---

## Step 3: Add the Google Drive scopes

1. Click **Data Access** in the left panel, then click **Add or remove scopes**. The **Update selected scopes** panel opens.
2. Scroll down to **Manually add scopes** and paste these three scopes (one per line, or separated by commas), then click **Add to table**:
   - `https://www.googleapis.com/auth/docs`
   - `https://www.googleapis.com/auth/drive`
   - `https://www.googleapis.com/auth/drive.metadata.readonly`

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-data-access-manually-add-scopes.png" alt="Update selected scopes panel with the three Google Drive scopes pasted into Manually add scopes" class="img-large img-center" />

3. The three scopes appear at the top of the table, already checked. Click **Update** at the bottom of the panel.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-data-access-scopes-update.png" alt="Update selected scopes panel with the docs, drive and drive.metadata.readonly scopes checked and the Update button" class="img-large img-center" />

4. Back on the **Data Access** page, the scopes are listed under **Your sensitive scopes** and **Your restricted scopes**. Click **Save** at the bottom of the page. The scopes are not stored until you click **Save**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-data-access-save-scopes.png" alt="Data Access page listing the auth/docs scope under sensitive scopes and the auth/drive scopes under restricted scopes, with the Save button" class="img-large img-center" />

---

## Step 4: Add yourself as a test user

Skip this step if you selected **Internal** in Step 2.

1. Click **Audience** in the left panel. Under **Test users**, click **+ Add users**.
2. Enter the email address of the Google account that owns the Google Drive you want to connect, and click **Save**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-audience-add-test-users.png" alt="Audience page with Publishing status Testing, a greyed-out Publish app button, and the Add users panel with one test user and the Save button" class="img-large img-center" />

The **Publishing status** is now **Testing**. The **Publish app** button stays greyed out ("To publish your app, you must complete your configuration on the Branding page") until you complete the **Branding** page: an application home page, a privacy policy link, and an authorized domain. See rclone's guide for details. You can use the client ID in **Testing** without publishing.

:::tip Testing vs. published
You can leave the app in **Testing**, but then Google's sign-in grant expires after about a week and you have to sign in again. Publishing the app avoids this. For personal use (under 100 users), Google app verification is usually not required; you only see an "unverified app" warning when you sign in, which you can accept.
:::

---

## Step 5: Create the OAuth client ID

1. Click **Clients** in the left panel and create a new client. On the **Create OAuth client ID** page, choose the **Application type** **Desktop app**. The default **Name** (for example, `Desktop client 1`) is fine. Click **Create**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-create-oauth-client-desktop-app.png" alt="Create OAuth client ID page with Application type Desktop app, the name Desktop client 1 and the Create button" class="img-large img-center" />

2. The **OAuth client created** dialog shows your **Client ID** and **Client secret**. Copy both with the copy buttons and keep them somewhere safe, or click **Download JSON**. Then click **OK**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-oauth-client-created.png" alt="OAuth client created dialog with the Client ID, the masked Client secret, the warning that the secret cannot be viewed again, and the Download JSON and OK buttons" class="img-large img-center" />

:::warning Copy the client secret before you close the dialog
After you close the **OAuth client created** dialog, you can no longer view or download the client secret. You can always find the client ID again under **Clients**, but if you lose the secret, you have to create a new client. Copy the client secret or click **Download JSON** before you click **OK**, and keep it private.
:::

---

## Step 6: Enter the client ID in RcloneView

### For an existing Google Drive remote

1. Open the **Edit Remote** dialog for the remote: on the **Remote** tab, click **Remote Manager**, then click **Edit** on the Google Drive remote's card. You can also click the **gear icon** in the upper-right corner of the Explorer pane that shows the remote. See [Edit Remote Settings](/howto/rcloneview-basic/remote-manager#edit-remote-settings). The dialog shows the shared client ID notice.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-shared-client-id-notice.png" alt="RcloneView Remote Manager with the Edit Google Drive dialog showing the shared client ID notice and the Show advanced options link" class="img-large img-center" />

2. Click **`Show advanced options`**. The **`client_id`** and **`client_secret`** fields appear.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-advanced-options.png" alt="Edit Google Drive dialog with advanced options shown, including the empty client_id and client_secret fields" class="img-large img-center" />

3. Paste your client ID into **`client_id`** and your client secret into **`client_secret`**. As soon as `client_id` has a value, the shared client ID notice disappears.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-client-id-entered.png" alt="Edit Google Drive dialog with client_id and client_secret filled in and the shared client ID notice gone" class="img-large img-center" />

4. Click **`Save`**, and continue with Step 7.

### For a new Google Drive remote

1. Click **`+ New Remote`** under the **Remote** menu and select **Google Drive**.

   <img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-light-01.png" alt="New Remote dialog with the list of providers including Google Drive" class="img-medium img-center" />

2. Enter a **Remote name**.
3. Click **`Show advanced options`**. The `client_id` and `client_secret` fields are in the advanced options.
4. Paste your client ID into **`client_id`** and your client secret into **`client_secret`**.
5. Click **`Add Remote`**, and continue with Step 7.

---

## Step 7: Sign in to Google

A Google sign-in that was made with the shared client ID does not carry over to your own client ID, so the remote has to sign in again with the new one.

1. When you click **`Save`** (or **`Add Remote`**), your browser opens Google's sign-in page, as it did when you first added the remote.
2. Sign in with the account that owns the Google Drive (if you selected **External**, it must be a test user you added in Step 4) and allow access.
3. While the app is in **Testing**, Google may show an "unverified app" warning. It refers to the app you created in Step 2. Click **Advanced**, then click **Go to rclone (unsafe)** (Google shows the app name you entered in Step 2).
4. The browser shows rclone's success page. You can close the browser tab and return to RcloneView.

If the remote still fails after saving, add a new Google Drive remote with the same client ID and client secret (see "For a new Google Drive remote" in Step 6), then delete the old remote in **Remote Manager**.

### Check the result

Open the **Edit Remote** dialog again. Because `client_id` now has a value, the shared client ID notice no longer appears.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-no-notice.png" alt="Edit Google Drive dialog reopened after saving, without the shared client ID notice" class="img-large img-center" />

Your remote now uses its own request limit instead of the limit shared by many rclone users, so browsing folders is typically faster and less likely to fail with **403** errors.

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
