---
slug: google-drive-token-has-been-expired-or-revoked-rcloneview
title: "Google Drive \"Token has been expired or revoked\" — 權杖為何 7 天後失效及解決方法"
authors:
  - morgan
description: "在 rclone 與 RcloneView 中修正 Google Drive \"Token has been expired or revoked\"：為什麼處於 Testing 狀態的 OAuth 應用程式會在 7 天後失效，以及如何發布應用程式並重新登入。"
keywords:
  - 'Google Drive "Token has been expired or revoked" - 權杖為何 7 天後失效及解決方法'
  - '"Token has been expired or revoked" rclone'
  - rclone Google Drive 權杖每 7 天失效
  - rclone invalid_grant Google Drive
  - Google OAuth 應用程式 Testing 發布狀態
  - 為 rclone 發布 Google Cloud OAuth 應用程式
  - rclone config reconnect Google Drive
  - rclone 自有 client ID 權杖過期
  - RcloneView Google Drive 遠端 重新登入
  - rclone Google Drive refresh token 遭撤銷
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - rclone
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google Drive "Token has been expired or revoked" — 權杖為何 7 天後失效及解決方法

:::tip[快速解答]

- 如果你建立了自己的 Google Drive client ID，並讓 OAuth 應用程式停留在 **Testing** 狀態，Google 會在 7 天後讓其登入失效。在 Google Cloud 主控台中發布應用程式，然後讓遠端重新登入。
- 五個步驟：檢查遠端、檢查發布狀態、發布（或接受每週重新登入），然後從 **Edit Remote** 重新登入。不需要終端機。
- 重新登入、client ID 提示，以及透過自有 SMTP 伺服器寄送的電子郵件通知皆免費。排程工作（PLUS）和 RcloneView Email Relay（PLUS）包含在 14 天免費試用中。

:::

你依照建議為 rclone 建立了自己的 Google Drive client ID，一切運作正常。一週後，夜間複製失敗，`rclone lsd` 出錯，記錄顯示 `Token has been expired or revoked`。你什麼都沒改，權杖為什麼失效了？又要如何避免每週一都重演？

<!-- truncate -->

## "Token has been expired or revoked" 是什麼意思

rclone 透過 OAuth 登入 Google Drive。Google 發放短期的 access token 與長期的 refresh token，rclone 會在背景用 refresh token 換取新的 access token。當這個 refresh token 不再有效時，Google 就會回傳此錯誤。rclone 本身無法修正，遠端必須在瀏覽器中重新登入。

7 天的規律有一個文件明確記載的原因。Google 的 OAuth 文件指出，「OAuth 同意畫面設定為外部使用者類型且發布狀態為 'Testing'」的專案「會取得 7 天後到期的 refresh token」（[Google Identity: refresh token expiration](https://developers.google.com/identity/protocols/oauth2#expiration)，截至 2026 年 12 月）。rclone 的 Drive 文件說得更直接：在 Testing 狀態下，「所有授權都會在一週後到期」（[rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id)）。

在 RcloneView 中，它會表現為 Job History 中狀態為 **Errored** 的工作，以及 **Log** 分頁中的 Google 訊息。同一個遠端在檔案總管中也無法載入。

## 原因與解決方法

| 原因 | 如何檢查 | 解決方法 |
|---|---|---|
| 自有 client ID 的 OAuth 應用程式為 **External** 且仍處於 **Testing** | Google Cloud 主控台 → **Audience** 顯示 **Publishing status** 為 Testing；失敗發生在上次登入後約一週 | 發布應用程式（步驟 3），然後重新登入（步驟 5） |
| 你在 Google 帳戶中移除了應用程式的存取權 | 該應用程式已不在 Google 帳戶的具存取權第三方應用程式清單中 | 重新登入（步驟 5） |
| 遠端六個月未使用 | Job History 中數個月沒有成功的執行 | 重新登入（步驟 5） |
| 同一 client ID 下同一 Google 帳戶登入超過 100 次 | 你在多台電腦或多個遠端登入了同一帳戶；Google 會在不提示的情況下捨棄最舊的權杖 | 在失敗的電腦上重新登入，並重複使用一個遠端而非新建 |
| Google Workspace 管理員限制了存取 | 瀏覽器登入停在 `admin_policy_enforced` | 請管理員允許該應用程式；你這端無法繞過 |

六個月與 100 個權杖的規則來自同一個 [Google 頁面](https://developers.google.com/identity/protocols/oauth2#expiration)；管理員的情況在 rclone 論壇討論串 [GDrive: Token has been expired or revoked](https://forum.rclone.org/t/gdrive-token-has-been-expired-or-revoked/26080) 中有回報。

## 逐步修正

### 步驟 1 — 檢查遠端使用的 client ID

1. 在 **Remote** 分頁中，按一下 **Remote Manager**。
2. 按一下 Google Drive 遠端卡片上的 **Edit**（或按一下顯示該遠端之檔案總管窗格的 **gear icon**）。請參閱 [Edit Remote Settings](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager#edit-remote-settings)。
3. 按一下 **Show advanced options**，查看 **client_id**。

現在你會看到兩種情況之一。如果看到提示說 rclone 的共用 client ID 可能很慢或回傳 403，並附有 **How to create your own client ID** 連結，表示 `client_id` 是空的。這種情況下 7 天 Testing 規則不是原因：請檢查表格中的其他列，然後前往步驟 5。如果 `client_id` 中有以 `.apps.googleusercontent.com` 結尾的值，請繼續步驟 2。

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="Windows 深色模式下的 RcloneView Add Google Drive 對話方塊，顯示關於 rclone 共用 client ID 的提示、How to create your own client ID 連結以及遠端名稱 Team Drive" class="img-large img-center" />

只要 `client_id` 是空的，相同的提示就會出現在 **Add Google Drive**（上圖）與 **Edit Remote** 中。

### 步驟 2 — 在 Google Cloud 中檢查發布狀態

1. 開啟 [Google Cloud 主控台](https://console.cloud.google.com/)，選取包含你的 client ID 的專案。
2. 按一下左側面板中的 **Audience**。

現在你會看到 **Publishing status**。若為 **Testing**，且你的帳戶在 **Test users** 下，就證實了 7 天到期。若使用者類型為 **Internal**（Google Workspace），則沒有發布狀態，此原因不適用。

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-audience-add-test-users.png" alt="Google Cloud Audience 頁面，Publishing status 為 Testing，Publish app 按鈕呈灰色，Add users 面板中有一名測試使用者" class="img-large img-center" />

### 步驟 3 — 方案 A：發布應用程式

1. 在 **Audience** 頁面上，按一下 **Publish app** 並確認。
2. 如果 **Publish app** 呈灰色（"To publish your app, you must complete your configuration on the Branding page"），請開啟 **Branding**，填寫應用程式首頁、隱私權政策連結與授權網域，儲存後返回 **Audience**。

現在 **Publishing status** 顯示為 In production。對於不到 100 名使用者的個人用途，通常不需要 Google 應用程式驗證；登入時會看到 "unverified app" 警告，接受即可（[rclone 的 Drive 文件](https://rclone.org/drive/#making-your-own-client-id)）。你現有的權杖是在 Testing 狀態下發放的，因此請在步驟 5 重新登入，取得沒有 7 天限制的權杖。

### 步驟 4 — 方案 B：維持 Testing 並每週登入

如果無法填寫 Branding 頁面，就讓應用程式維持 **Testing**，大約每週重複一次步驟 5。在 rclone 論壇上，當 Branding 檢查阻擋發布時，有使用者建議維持 Testing，並將自己的帳戶加入 **Test users**（[論壇討論串](https://forum.rclone.org/t/token-creation-replacement-failing-google-drive/54279)）。

現在你知道自己的安排了：方案 A 只需一次，方案 B 每週一次。

### 步驟 5 — 讓遠端重新登入

1. 再次開啟 Google Drive 遠端的 **Edit Remote**（步驟 1）。
2. 按一下 **Save**。瀏覽器會開啟 Google 的登入頁面。
3. 使用擁有該 Drive 的 Google 帳戶登入。如果你選擇了 **External**，該帳戶必須列在 **Test users** 中。
4. 如果 Google 顯示 "unverified app" 警告，按一下 **Advanced**，再按一下 **Go to rclone (unsafe)**（Google 在此顯示你自己的應用程式名稱）。
5. 當瀏覽器顯示 rclone 的成功頁面時，關閉該分頁並返回 RcloneView。

現在遠端的資料夾應會在檔案總管中重新載入。如果遠端仍然失敗，請使用相同的 client ID 與 secret 新增一個 Google Drive 遠端，然後在 **Remote Manager** 中刪除舊的遠端，如[自有 client ID 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)所述。

偏好命令列？**Terminal** 分頁可直接執行 rclone，因此 `rclone config reconnect gdrive:`（換成你的遠端名稱）也能完成相同的重新登入（[rclone config reconnect](https://rclone.org/commands/rclone_config_reconnect/)）。

## 確認已修正

1. 在檔案總管窗格中開啟遠端，瀏覽兩三個資料夾。
2. 執行先前失敗的工作。在 Job History 中，新的執行應顯示 **Completed**。
3. 如果你在步驟 3 發布了應用程式，真正的檢驗在下週：工作在第 7 天之後無需重新登入仍持續執行。

<RvCta title="透過表單讓 Google Drive 重新登入" subtitle="RcloneView 會標示沒有自有 client ID 的 Google Drive 遠端，並從 Edit Remote 重新執行 Google 登入，無需 rclone config 提示。" bullets={["client_id 為空的遠端會顯示提示", "Job History 將失敗的執行標示為 Errored", "附電子郵件通知的排程執行 (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 下次如何預防

- **發布應用程式**（步驟 3）。從根源消除每週到期的問題。
- **當天就收到通知。** 使用自有 SMTP 伺服器的電子郵件通知是免費的，工作結束時會寄送郵件，讓失敗的執行出現在收件匣中，而不是一週後才發現。沒有 SMTP 伺服器？RcloneView Email Relay（PLUS — 包含在 14 天免費試用中）無需 SMTP 即可寄送郵件。
- **依排程執行。** Job Scheduling（PLUS）每晚執行備份；排程執行的郵件需要它。Remote Control（PLUS）也能將工作狀態發布到 Slack、Discord 或 Telegram。

在使用共用 client ID？rclone 作者於 2026 年 11 月 26 日表示，Google 將保留 rclone 的內建 client ID，但自 2027 年 4 月 1 日起會大幅限速（[rclone 論壇](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)）。建立並發布自己的 client ID，可同時解決這兩個問題。

## 仍未解決？

收集記錄並尋求協助：

1. 開啟 Settings → **Embedded Rclone**，啟用 **Enable rclone Logging**。
2. 將 **Log level** 設為 DEBUG。
3. 按一下 **Restart Embedded Rclone**。
4. 再次執行失敗的工作。
5. 按一下 **Open log folder** 找到檔案，寄送至 rcloneview@bdrive.com，或（移除機密資訊後）張貼到 [RcloneView 論壇](https://forum.rcloneview.com)。

## 常見問題

**如果權杖在 Crypt 遠端下失效，加密資料會遺失嗎？** 不會。Crypt 遠端包覆著 Google Drive 遠端；Drive 遠端重新登入後，Crypt 檢視會以相同的密碼正常運作。

**這個方法對 Google 進階保護（Advanced Protection）帳戶有效嗎？** 可能無效。rclone 論壇上有使用者回報，進階保護在 Testing 與正式發布狀態下都以 `Error 400: policy_enforced` 阻擋了未經驗證的 client ID（[回報](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005)）。

## 免費功能與需要 PLUS 的功能

- Edit Remote、重新登入與共用 client ID 提示：免費。
- Job History、Log 分頁與 Terminal 分頁：免費。
- 使用自有 SMTP 伺服器的電子郵件通知：免費。RcloneView Email Relay：PLUS。
- Job Scheduling 與 Remote Control（Slack、Discord、Telegram）：PLUS。

PLUS 功能包含在 14 天免費試用中。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

如果你還沒有建立自己的 client ID，或想以已發布應用程式的方式重新建立，請逐步參閱[使用你自己的 Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 與 Linux 上免費。

**來源：** [Google Identity: Using OAuth 2.0 to Access Google APIs](https://developers.google.com/identity/protocols/oauth2#expiration) · [rclone: Google Drive](https://rclone.org/drive/#making-your-own-client-id) · [rclone 論壇：Google Drive and Google Photos users — action required](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**相關指南：**

- [使用你自己的 Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [在 RcloneView 中新增與管理遠端儲存](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [為 rclone 建立 Google Drive client ID — 逐步指南](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)
- [電子郵件 SMTP 工作通知 — 隨時掌握同步狀態](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
