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

當 Google Drive 遠端沒有 `client_id` 時，rclone 會以 **rclone 的共用用戶端 ID** 登入。這個用戶端 ID 的請求配額由眾多 rclone 使用者共同使用，因此使用它的遠端可能會變慢，或因 **403** 錯誤而失敗。rclone 文件也指出，共用用戶端 ID 正在停用，將於 2026 年內停止運作。

當 `client_id` 為空時，RcloneView 會在 **Add Google Drive** 與 **Edit Remote** 對話框中顯示以下提示：

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-light-02.png" alt="Add Google Drive dialog showing the shared client ID notice and the How to create your own client ID link" class="img-medium img-center" />

本指南說明如何建立您自己的用戶端 ID 與用戶端密鑰，將其填入 RcloneView，然後重新登入。

---

## 步驟 1：在 Google Cloud 主控台中建立用戶端 ID

以下步驟依據 rclone 的指南 [Making your own client_id](https://rclone.org/drive/#making-your-own-client-id)（即 **How to create your own client ID** 連結開啟的頁面）。Google 會不時調整主控台畫面；如果下方的名稱與您看到的不同，請查看 rclone 的指南。

1. 登入 [Google API Console](https://console.developers.google.com/)。任何 Google 帳戶皆可，不必與要連接的 Google Drive 帳戶相同。
2. 選擇一個專案，或建立新專案。
3. 在 **ENABLE APIS AND SERVICES** 中搜尋「Drive」，並啟用 **Google Drive API**。
4. 點選左側面板中的 **Credentials**（不要點 **Create credentials**，那會開啟精靈）。
5. 如果尚未設定 OAuth 同意畫面，請點選 **CONFIGURE CONSENT SCREEN**，再點選 **Get started**：
   - 輸入 **Application name**（例如 `rclone`）與 **User Support Email**（填您自己的電子郵件即可）。
   - 在 **Audience** 下選擇 **External**。（Google Workspace 使用者也可以選擇 **Internal**，這樣只有您組織內的使用者能使用。）
   - 填寫聯絡資訊，同意條款，然後點選 **Create**。
6. 新增範圍（scope）。點選左側面板中的 **Data Access**，點選 **Add or remove scopes**，新增以下三個範圍（或貼到 **Manually add scopes** 中），然後點選 **Save**：
   - `https://www.googleapis.com/auth/docs`
   - `https://www.googleapis.com/auth/drive`
   - `https://www.googleapis.com/auth/drive.metadata.readonly`
7. 點選 **Audience**，點選 **+ Add users**，將自己新增為測試使用者並儲存。
8. 前往 **Overview**，點選 **Create OAuth client**，應用程式類型選擇 **Desktop app**，然後點選 **Create**。名稱維持預設即可。
9. Google 會顯示 **用戶端 ID** 與 **用戶端密鑰**。請將兩者複製並妥善保存。
10. 如果您選擇了 **External**，請前往 **Audience** 並點選 **PUBLISH APP**。如果按鈕呈灰色，Google 要求先在 **Branding** 中填寫應用程式首頁與隱私權政策連結；詳情請參閱 rclone 的指南。如果您選擇了 **Internal**，可以略過此步驟。

:::tip 測試與發布
您可以讓應用程式維持 **Testing** 狀態，但這樣 Google 的登入授權約一週後就會過期，需要重新登入。發布應用程式即可避免這個問題。個人使用不需要 Google 的應用程式驗證（verification）；登入時只會顯示「unverified app」警告，接受即可。
:::

---

## 步驟 2：在 RcloneView 中填入用戶端 ID

### 新增 Google Drive 遠端

1. 在 **Remote** 選單中點選 **`+ New Remote`**，然後選擇 **Google Drive**。

   <img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-light-01.png" alt="New Remote dialog with the list of providers including Google Drive" class="img-medium img-center" />

2. 輸入 **Remote name**。
3. 點選 **`Show advanced options`**。`client_id` 與 `client_secret` 欄位位於進階選項中。
4. 將用戶端 ID 貼到 **`client_id`**，將用戶端密鑰貼到 **`client_secret`**。
5. 點選 **`Add Remote`**。瀏覽器會開啟 Google 登入頁面。登入並允許存取後，遠端即新增完成。

### 現有 Google Drive 遠端

1. 開啟該遠端的 **Edit Remote** 對話框：點選顯示該遠端的 Explorer 窗格右上角的 **齒輪圖示**，或在 **Remote Manager** 中點選該遠端卡片上的 **Edit**。請參閱 [編輯遠端設定](/howto/rcloneview-basic/remote-manager#編輯遠端設定)。
2. 點選 **`Show advanced options`**。
3. 將用戶端 ID 貼到 **`client_id`**，將用戶端密鑰貼到 **`client_secret`**。
4. 點選 **`Save`**。

---

## 步驟 3：重新登入

以共用用戶端 ID 完成的 Google 登入不會沿用到您自己的用戶端 ID，因此遠端需要以新 ID 重新登入。

- 儲存現有 Google Drive 遠端時，rclone 會更新登入，瀏覽器會像第一次新增遠端時一樣開啟 Google 登入頁面。請以擁有該 Google Drive 的帳戶登入並允許存取。
- 如果看到「unverified app」警告，指的是您在步驟 1 建立的應用程式，接受即可。
- 如果儲存後遠端仍然失敗，請以相同的用戶端 ID 與用戶端密鑰新增一個 Google Drive 遠端（請參閱步驟 2 的「新增 Google Drive 遠端」），然後在 **Remote Manager** 中刪除舊遠端。

`client_id` 有值之後，對話框中就不再顯示共用用戶端 ID 的提示。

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
