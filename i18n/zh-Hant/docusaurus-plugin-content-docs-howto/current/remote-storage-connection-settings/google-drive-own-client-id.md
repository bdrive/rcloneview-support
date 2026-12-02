---
sidebar_position: 13
description: 在 Google Cloud 主控台中為 Google Drive 建立您自己的 OAuth 用戶端 ID 並填入 RcloneView，您的 Google Drive 遠端就不再使用 rclone 的共用用戶端 ID。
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

# 使用您自己的 Google Drive 用戶端 ID

當 Google Drive 遠端沒有 `client_id` 時，rclone 會以 **rclone 的共用用戶端 ID** 登入。這個用戶端 ID 的請求配額由眾多 rclone 使用者共同使用，因此使用它的遠端可能會變慢，或因 **403** 錯誤而失敗。rclone 文件指出，共用用戶端 ID 正在停用；2026 年 11 月 26 日，rclone 的作者在 [rclone 論壇上宣布](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)，Google 會保留它，但自 2027 年 4 月 1 日起將對其實施嚴格的速率限制。

當 `client_id` 為空時，RcloneView 會在 **Add Google Drive** 與 **Edit Remote** 對話框中顯示以下提示：

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-light-02.png" alt="Add Google Drive dialog showing the shared client ID notice and the How to create your own client ID link" class="img-medium img-center" />

本指南說明如何在 Google Cloud 主控台中建立您自己的用戶端 ID 與用戶端密鑰，將其填入 RcloneView，然後重新登入。步驟 1～5 在 Google Cloud 主控台中進行，步驟 6～7 在 RcloneView 中進行。

想看影片嗎？這段 3 分鐘的影片（英文字幕）示範了下方的每一個步驟。

<div style={{position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', marginBottom: '1.5rem'}}>
  <iframe src="https://www.youtube-nocookie.com/embed/Oi2yuvnki4s" title="Google Drive Client ID for rclone: Step-by-Step Setup in RcloneView" style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0}} allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen loading="lazy"></iframe>
</div>

以下步驟依據 rclone 的指南 [Making your own client_id](https://rclone.org/drive/#making-your-own-client-id)（即 **How to create your own client ID** 連結開啟的頁面），並與 2026 年 12 月的 Google Cloud 主控台畫面一致。Google 會不時調整主控台畫面；如果下方的名稱與您看到的不同，請查看 rclone 的指南。

---

## 步驟 1：建立專案並啟用 Google Drive API

1. 登入 [Google Cloud 主控台](https://console.cloud.google.com/)。任何 Google 帳戶皆可，不必與要連接的 Google Drive 帳戶相同。
2. 開啟頁面上方的專案選擇器，建立新專案（也可以選擇現有專案）。輸入 **Project name**（例如 `rcloneview-client-id`），然後點選 **Create**。如果您以 Google Workspace 帳戶登入，還會顯示填有您所屬組織網域的 **Organization** 欄位（下方截圖使用的是 Workspace 帳戶），維持原樣即可。使用個人 Google 帳戶（Gmail）時沒有 **Organization** 欄位，**Location** 顯示為 **No organization**，同樣維持原樣即可。

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-new-project.png" alt="Google Cloud New Project page with the project name rcloneview-client-id and the Create button" class="img-large img-center" />

3. 確認頁面上方已選取新專案。在搜尋列中搜尋 **Google Drive API**，開啟後點選 **Enable**。

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-enable-google-drive-api.png" alt="Google Drive API product details page with the Enable button" class="img-large img-center" />

---

## 步驟 2：設定 OAuth 同意畫面

1. 前往 **APIs & Services** › **Credentials**（點選左側面板中的 **Credentials**，不要點 **Create credentials**，那會開啟精靈）。頁面上會顯示「Remember to configure the OAuth consent screen」橫幅。點選 **Configure consent screen**，再點選 **Get started**。

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-credentials-configure-consent-screen.png" alt="Credentials page with the banner asking to configure the OAuth consent screen and the Configure consent screen button" class="img-large img-center" />

2. **Project configuration** 精靈隨即開啟。在 **1 App Information** 中輸入 **App name**（例如 `rclone`），選擇 **User support email**（填您自己的電子郵件即可），然後點選 **Next**。

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-consent-app-information.png" alt="Project configuration wizard, App Information step with the App name rclone and a user support email" class="img-large img-center" />

3. 在 **2 Audience** 中選擇 **External**，然後點選 **Next**。如果您使用 Google Workspace 帳戶，且只有組織內的使用者會使用此用戶端 ID，也可以選擇 **Internal**；這樣就不需要新增測試使用者或發布應用程式（步驟 4）。

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-consent-audience-external.png" alt="Project configuration wizard, Audience step with Internal and External options and External selected" class="img-large img-center" />

4. 在 **3 Contact Information** 中輸入 Google 用來傳送專案相關通知的電子郵件地址，然後點選 **Next**。
5. 在 **4 Finish** 中勾選 **I agree to the Google API Services User Data Policy**，點選 **Continue**，再點選 **Create**。

---

## 步驟 3：新增 Google Drive 範圍（scope）

1. 點選左側面板中的 **Data Access**，然後點選 **Add or remove scopes**。**Update selected scopes** 面板隨即開啟。
2. 向下捲動到 **Manually add scopes**，貼上以下三個範圍（每行一個，或以逗號分隔），然後點選 **Add to table**：
   - `https://www.googleapis.com/auth/docs`
   - `https://www.googleapis.com/auth/drive`
   - `https://www.googleapis.com/auth/drive.metadata.readonly`

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-data-access-manually-add-scopes.png" alt="Update selected scopes panel with the three Google Drive scopes pasted into Manually add scopes" class="img-large img-center" />

3. 這三個範圍會出現在表格最上方，且已勾選。點選面板底部的 **Update**。

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-data-access-scopes-update.png" alt="Update selected scopes panel with the docs, drive and drive.metadata.readonly scopes checked and the Update button" class="img-large img-center" />

4. 回到 **Data Access** 頁面後，這些範圍會列在 **Your sensitive scopes** 與 **Your restricted scopes** 下。點選頁面底部的 **Save**。必須點選 **Save**，範圍才會儲存。

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-data-access-save-scopes.png" alt="Data Access page listing the auth/docs scope under sensitive scopes and the auth/drive scopes under restricted scopes, with the Save button" class="img-large img-center" />

---

## 步驟 4：將自己新增為測試使用者

如果您在步驟 2 中選擇了 **Internal**，請略過此步驟。

1. 點選左側面板中的 **Audience**。在 **Test users** 下點選 **+ Add users**。
2. 輸入擁有要連接之 Google Drive 的 Google 帳戶電子郵件地址，然後點選 **Save**。

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-audience-add-test-users.png" alt="Audience page with Publishing status Testing, a greyed-out Publish app button, and the Add users panel with one test user and the Save button" class="img-large img-center" />

此時 **Publishing status** 為 **Testing**。在完成 **Branding** 頁面之前，**Publish app** 按鈕會一直呈灰色（「To publish your app, you must complete your configuration on the Branding page」）。Branding 需要應用程式首頁、隱私權政策連結以及授權網域（authorized domain）。詳情請參閱 rclone 的指南。不發布應用程式，維持 **Testing** 狀態也能使用該用戶端 ID。

:::tip 測試與發布
您可以讓應用程式維持 **Testing** 狀態，但這樣 Google 的登入授權約一週後就會過期，需要重新登入。發布應用程式即可避免這個問題。個人使用（少於 100 位使用者）通常不需要 Google 的應用程式驗證（verification）；登入時只會顯示「unverified app」警告，接受即可。
:::

---

## 步驟 5：建立 OAuth 用戶端 ID

1. 點選左側面板中的 **Clients**，建立新的用戶端。在 **Create OAuth client ID** 頁面中，**Application type** 選擇 **Desktop app**。**Name** 維持預設（例如 `Desktop client 1`）即可。點選 **Create**。

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-create-oauth-client-desktop-app.png" alt="Create OAuth client ID page with Application type Desktop app, the name Desktop client 1 and the Create button" class="img-large img-center" />

2. **OAuth client created** 對話框會顯示您的 **Client ID** 與 **Client secret**。使用複製按鈕複製兩者並妥善保存，或點選 **Download JSON**。然後點選 **OK**。

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-oauth-client-created.png" alt="OAuth client created dialog with the Client ID, the masked Client secret, the warning that the secret cannot be viewed again, and the Download JSON and OK buttons" class="img-large img-center" />

:::warning 關閉對話框前請先複製用戶端密鑰
關閉 **OAuth client created** 對話框後，就無法再檢視或下載用戶端密鑰。用戶端 ID 之後隨時可以在 **Clients** 中找到，但如果遺失了密鑰，就必須建立新的用戶端。請在點選 **OK** 之前複製用戶端密鑰或點選 **Download JSON**，並妥善保密。
:::

---

## 步驟 6：在 RcloneView 中填入用戶端 ID

### 現有 Google Drive 遠端

1. 開啟該遠端的 **Edit Remote** 對話框：在 **Remote** 分頁中點選 **Remote Manager**，然後點選 Google Drive 遠端卡片上的 **Edit**。也可以點選顯示該遠端的 Explorer 窗格右上角的 **齒輪圖示**。請參閱 [編輯遠端設定](/howto/rcloneview-basic/remote-manager#編輯遠端設定)。對話框中會顯示共用用戶端 ID 的提示。

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-shared-client-id-notice.png" alt="RcloneView Remote Manager with the Edit Google Drive dialog showing the shared client ID notice and the Show advanced options link" class="img-large img-center" />

2. 點選 **`Show advanced options`**。會出現 **`client_id`** 與 **`client_secret`** 欄位。

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-advanced-options.png" alt="Edit Google Drive dialog with advanced options shown, including the empty client_id and client_secret fields" class="img-large img-center" />

3. 將用戶端 ID 貼到 **`client_id`**，將用戶端密鑰貼到 **`client_secret`**。`client_id` 一有值，共用用戶端 ID 的提示就會消失。

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-client-id-entered.png" alt="Edit Google Drive dialog with client_id and client_secret filled in and the shared client ID notice gone" class="img-large img-center" />

4. 點選 **`Save`**，然後繼續步驟 7。

### 新增 Google Drive 遠端

1. 在 **Remote** 選單中點選 **`+ New Remote`**，然後選擇 **Google Drive**。

   <img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-light-01.png" alt="New Remote dialog with the list of providers including Google Drive" class="img-medium img-center" />

2. 輸入 **Remote name**。
3. 點選 **`Show advanced options`**。`client_id` 與 `client_secret` 欄位位於進階選項中。
4. 將用戶端 ID 貼到 **`client_id`**，將用戶端密鑰貼到 **`client_secret`**。
5. 點選 **`Add Remote`**，然後繼續步驟 7。

---

## 步驟 7：登入 Google

以共用用戶端 ID 完成的 Google 登入不會沿用到您自己的用戶端 ID，因此遠端需要以新 ID 重新登入。

1. 點選 **`Save`**（或 **`Add Remote`**）後，瀏覽器會像第一次新增遠端時一樣開啟 Google 登入頁面。
2. 以擁有該 Google Drive 的帳戶登入（如果選擇了 **External**，該帳戶必須是您在步驟 4 新增的測試使用者），並允許存取。
3. 應用程式處於 **Testing** 狀態時，Google 可能會顯示「unverified app」警告。它指的是您在步驟 2 建立的應用程式。點選 **Advanced**，然後點選 **Go to rclone (unsafe)**（顯示的是您在步驟 2 輸入的應用程式名稱）。
4. 瀏覽器會顯示 rclone 的成功頁面。關閉瀏覽器分頁，回到 RcloneView 即可。

如果儲存後遠端仍然失敗，請以相同的用戶端 ID 與用戶端密鑰新增一個 Google Drive 遠端（請參閱步驟 6 的「新增 Google Drive 遠端」），然後在 **Remote Manager** 中刪除舊遠端。

### 確認結果

再次開啟 **Edit Remote** 對話框。由於 `client_id` 現在已有值，共用用戶端 ID 的提示不再顯示。

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-no-notice.png" alt="Edit Google Drive dialog reopened after saving, without the shared client ID notice" class="img-large img-center" />

現在，您的遠端使用自己的請求配額，而不是眾多 rclone 使用者共用的配額，因此瀏覽資料夾通常會更快，也更不容易因 **403** 錯誤而失敗。

:::note Google Photos
Google Photos 遠端同樣需要自己的用戶端 ID，但步驟不同（需要 Photos Library API 及其範圍）。請參閱 rclone 的指南 [Google Photos: Making your own client_id](https://rclone.org/googlephotos/#making-your-own-client-id)。
:::

:::info 外部 rclone
本指南以 RcloneView 內建的 rclone 為前提，它可以在您的電腦上開啟瀏覽器進行登入。如果 rclone 執行於沒有瀏覽器的伺服器上，請參閱 [在 AWS EC2 上的外部 Rclone 中新增 Google Drive](/howto/remote-storage-connection-settings/ec2-google-drive-connection)。
:::

---

## 相關指南

- [自動登入（OneDrive、Box 等）](/howto/remote-storage-connection-settings/add-oath-online-login)
- [編輯遠端設定](/howto/rcloneview-basic/remote-manager#編輯遠端設定)
- [Google 共用雲端硬碟（CLI）](/howto/remote-storage-connection-settings/connect-using-cli/add-google-shared-drive)
- [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id)
