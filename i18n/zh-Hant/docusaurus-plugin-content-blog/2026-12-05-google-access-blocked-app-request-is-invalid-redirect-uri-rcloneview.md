---
slug: google-access-blocked-app-request-is-invalid-redirect-uri-rcloneview
title: "\"Access blocked: This app's request is invalid\" (Error 400: redirect_uri_mismatch) 使用自己的 client ID 時 — Google Drive 解決方法"
authors:
  - steve
description: "解決 RcloneView 使用你自己的 client ID 登入 Google Drive 時出現的 \"Access blocked: This app's request is invalid\" (Error 400: redirect_uri_mismatch) 錯誤。"
keywords:
  - '"Access blocked: This app''s request is invalid" (Error 400: redirect_uri_mismatch) 使用自己的 client ID'
  - rclone redirect_uri_mismatch Google Drive
  - Error 400 redirect_uri_mismatch rclone
  - rclone http://127.0.0.1:53682/ 重新導向 URI
  - Google Drive 自己的 client ID 桌面應用程式
  - Access blocked This app's request is invalid rclone
  - RcloneView Google Drive client_id client_secret
  - Google Cloud 控制台 OAuth 用戶端類型 rclone
  - 解決 RcloneView Google Drive 登入錯誤
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# "Access blocked: This app's request is invalid" (Error 400: redirect_uri_mismatch) 使用自己的 client ID 時 — Google Drive 解決方法

:::tip[快速解答]

- Google 拒絕登入,是因為你建立的 OAuth 用戶端不接受 rclone 用來接收結果的位址 `http://127.0.0.1:53682/`。通常是因為用戶端被建立為「Web application」而不是 **Desktop app**。
- 解決:建立新的 **Desktop app** 用戶端(或將 `http://127.0.0.1:53682/` 加入 Web 用戶端的已授權重新導向 URI),把新的 **client_id** 和 **client_secret** 貼到 RcloneView,然後重新登入。大約 6 個步驟,不需要終端機。
- 新增和編輯遠端是免費的。在此之上做排程備份需要 Job Scheduling(PLUS)。

:::

你做得沒錯:RcloneView 提醒你的 Google Drive 遠端正在使用 rclone 的共用 client ID,所以你在 Google Cloud 控制台中建立了自己的 client ID。你貼上 ID 和密鑰,按一下 **Save**,瀏覽器卻沒有顯示 Google 的同意畫面,而是顯示「Access blocked: This app's request is invalid」和「Error 400: redirect_uri_mismatch」。你的 Drive 和 RcloneView 都沒有問題;只需要變更 Google 端的一項設定。

<!-- truncate -->

## 「Access blocked: This app's request is invalid」是什麼意思

儲存 Google Drive 遠端時,RcloneView 內建的 rclone 會開始登入。它在瀏覽器中開啟 Google 的頁面,並要求 Google 把結果傳回你電腦上的一個小型接聽程式。rclone 會在記錄中印出這個位址:`Make sure your Redirect URL is set to "http://127.0.0.1:53682/" in your custom config`([rclone 論壇](https://forum.rclone.org/t/notice-make-sure-your-redirect-url-is-set-to-http-127-0-0-1-53682-in-your-custom-config/34852))。

Google 會將該位址與你輸入之 ID 所對應的 OAuth 用戶端進行比對。截至 2026 年 12 月,Google 的[桌面應用程式 OAuth 指南](https://developers.google.com/identity/protocols/oauth2/native-app)指出,重新導向 URI 必須與用戶端的某個已授權重新導向 URI 完全相符;當重新導向 URI 對該用戶端類型無效時,也會出現 `redirect_uri_mismatch`。像 `http://127.0.0.1:port` 這樣的回送位址,正是 Google 為桌面用戶端描述的方式。

因此,這個錯誤與你建立的用戶端有關,與你的 Drive 檔案無關。`client_id` 為空時,rclone 會使用 rclone 的共用 client ID,所以在你變更之前遠端能夠登入。RcloneView 本身不附帶 Google client ID。

## 原因與解決方法

| 原因 | 如何檢查 | 解決方法 |
|---|---|---|
| 用戶端的應用程式類型為「Web application」,且沒有重新導向 URI | Google Cloud 控制台 > **Clients**:用戶端類型是 Web application | 建立 **Desktop app** 用戶端(步驟 3),或加入重新導向 URI(步驟 4) |
| Web 用戶端上的重新導向 URI 不精確:`https`、`localhost`、缺少連接埠或結尾斜線 | 列出的 URI 與 `http://127.0.0.1:53682/` 不同 | 改為完全一致的 `http://127.0.0.1:53682/`(步驟 4) |
| RcloneView 中的 client ID 屬於另一個用戶端或專案 | **Show advanced options** 中的 `client_id` 與你編輯的用戶端不一致 | 從同一個用戶端重新複製 **Client ID** 和 **Client secret**(步驟 5) |
| 登入在另一台機器上執行(伺服器上的 rclone) | 你使用的是外部 rclone,而不是內建 rclone | 見下方 FAQ;重新導向需要在執行 rclone 的機器上有瀏覽器 |

## 逐步解決

### 步驟 1 — 找出遠端使用的 client ID

1. 在 **Remote** 分頁上按一下 **Remote Manager**,然後按一下 Google Drive 遠端卡片上的 **Edit**。
2. 按一下 **Show advanced options**。
3. 記下 **client_id** 中的值。它以 `.apps.googleusercontent.com` 結尾。

現在你知道要在 Google Cloud 控制台中尋找哪個 ID 了。

### 步驟 2 — 在 Google Cloud 控制台中檢查用戶端類型

1. 登入 [Google Cloud 控制台](https://console.cloud.google.com/),選擇你建立用戶端的專案。
2. 在左側面板中開啟 **Clients**,也就是你建立用戶端的頁面。
3. 找到具有該 ID 的用戶端並開啟。

現在你可以看到它是 Desktop 用戶端還是 Web application 用戶端。Web 用戶端是常見原因;[原始論壇討論串](https://forum.rclone.org/t/rclone-configuration-access-blocked-this-apps-request-is-invalid/36637)中的使用者也被建議把重新導向 URI 設為 `http://127.0.0.1:53682/`。

### 步驟 3 — 方法 A:建立 Desktop app 用戶端(建議)

這是 [rclone 指南](https://rclone.org/drive/#making-your-own-client-id)和我們的 [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) 指南所使用的方法。

1. 在 **Clients** 中建立新用戶端。在 **Create OAuth client ID** 頁面上,將 **Application type** 設為 **Desktop app**。預設的 **Name** 即可。
2. 按一下 **Create**。
3. 在 **OAuth client created** 對話方塊中複製 **Client ID** 和 **Client secret**,或按一下 **Download JSON**,然後按一下 **OK**。關閉對話方塊後將無法再檢視密鑰。

現在你會在清單中看到新的 Desktop 用戶端。遠端正常運作後,再刪除舊的 Web 用戶端。

### 步驟 4 — 方法 B:在 Web 用戶端加入重新導向 URI

如果你想保留現有的 Web application 用戶端,請使用此方法。

1. 開啟用戶端,找到其已授權的重新導向 URI。
2. 準確加入以下值,包括 `http`、IP 位址、連接埠和結尾斜線:

```
http://127.0.0.1:53682/
```

3. 儲存用戶端。

現在你會看到用戶端上列出了該 URI。它的 ID 和密鑰保持不變,因此直接跳到步驟 6。

### 步驟 5 — 將新的 ID 和密鑰貼到 RcloneView

1. 再次開啟遠端的 **Edit Remote** 對話方塊(步驟 1),按一下 **Show advanced options**。
2. 以步驟 3 的值取代 **client_id** 和 **client_secret**。兩者都要從同一個用戶端複製。
3. 按一下 **Save**。

要設定新的遠端嗎?在 **Remote** 分頁上按一下 **New Remote**,選擇 **Google Drive**,輸入 **Remote name**,然後在按一下 **Add Remote** 之前,填寫 **Show advanced options** 下相同的兩個欄位。`client_id` 為空時,表單會顯示共用 client ID 的提示:

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="Add Google Drive 表單,遠端名稱為 Team Drive,顯示關於 rclone 共用 client ID 的提示和 How to create your own client ID 連結" class="img-large img-center" />

現在你會看到瀏覽器開啟 Google 的登入頁面。

### 步驟 6 — 重新登入

1. 使用擁有該 Drive 的 Google 帳號登入。如果同意畫面的目標對象是 External 且應用程式處於 Testing 狀態,該帳號必須在應用程式的測試使用者清單中。
2. 如果 Google 顯示「未經驗證的應用程式」警告,請按一下 **Advanced**,然後按一下 **Go to rclone (unsafe)**;Google 會顯示你自己設定的應用程式名稱。
3. 允許存取。

現在你會在瀏覽器中看到 rclone 的成功頁面。關閉該分頁,返回 RcloneView。

## 確認已解決

- 遠端可以在 Explorer 窗格中開啟,並列出你的 Drive 資料夾。
- 再次開啟 **Edit Remote**:`client_id` 已填寫時,共用 client ID 提示不再出現。
- 做一個小測試,例如先用 **Dry run** 對一個資料夾執行 **Copy**,然後在 **Job History** 中查看結果。

<RvCta title="使用你自己的 Google client ID 登入" subtitle="RcloneView 會提示 Google Drive 遠端是否仍在使用共用 client ID,並以表單而不是 rclone config 提示來填寫 client_id 和 client_secret。" bullets={["client_id 為空的遠端會顯示提示", "進階選項中的 client_id 和 client_secret", "在 Windows、macOS 和 Linux 上免費"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 下次如何預防

- **為 rclone 用戶端選擇 Desktop app。** Google 的桌面應用程式指南將回送位址描述為該用戶端類型的重新導向方式,因此不存在會輸入錯誤的重新導向 URI。
- **注意 Testing 到期。** rclone 文件指出,應用程式處於 Testing 狀態時,Google 的授權大約一週後會到期。上週還能用、現在卻重新整理失敗的遠端,需要的是重新登入,而不是新的用戶端;參見 [修復過期的 OAuth 權杖](https://rcloneview.com/support/blog/fix-cloud-oauth-token-expired-refresh-rcloneview)。
- **知道備份何時停止。** 如果有 Job Scheduling(PLUS — 包含在 14 天免費試用中)工作每晚備份這個 Drive,登入到期會導致工作失敗。透過你自己的 SMTP 伺服器傳送的 Email Notifications 是免費的;RcloneView Email Relay(PLUS)不需設定 SMTP 即可傳送通知。

## FAQ

**我可以暫時改回共用 client ID 嗎?** 可以:清除 **client_id** 和 **client_secret**,然後重新登入。2026 年 11 月 26 日,rclone 作者[宣布](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) Google 將保留共用 client ID,但自 2027 年 4 月 1 日起對其嚴格限速,所以請把它當作暫時的辦法。

**我的瀏覽器顯示無法連線到 127.0.0.1:53682。** 這是另一個問題:瀏覽器執行在與 rclone 不同的機器上。rclone 論壇上的一位使用者被建議在執行 rclone 的機器上開啟瀏覽器,或使用 [rclone 的遠端設定](https://rclone.org/remote_setup/)。使用 RcloneView 內建的 rclone 時,瀏覽器會在你自己的電腦上開啟。

**控制台中的 Google 帳號必須擁有該 Drive 嗎?** 不必。rclone 的指南說明任何 Google 帳號都可以建立用戶端;Drive 的擁有者在步驟 6 登入。

## 仍未解決?

收集記錄:**Settings** > **Embedded Rclone** > 開啟 **Enable rclone Logging**,將 **Log level** 設為 `DEBUG`,按一下 **Restart Embedded Rclone**,再次嘗試登入,然後使用 **Open log folder** 找到記錄檔。刪除其中的 client ID 和密鑰後,發佈到 [RcloneView 論壇](https://forum.rcloneview.com)。

## 哪些免費,哪些需要 PLUS

- New Remote、Edit Remote、**Show advanced options** 和共用 client ID 提示:免費。
- 手動執行的 Copy 工作、Dry Run 和 Job History:免費。
- 使用自己 SMTP 的 Email Notifications:免費。
- Job Scheduling:PLUS。
- RcloneView Email Relay:PLUS。

PLUS 功能包含在 14 天免費試用中。參見 [價格](https://rcloneview.com/src/pricing.html)。

## 下一步

如果你還沒有完成同意畫面和範圍的設定,請從步驟 2 開始依照 [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) 操作;它依序介紹了每個畫面。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源:** [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) · [Google:適用於 iOS 和桌面應用程式的 OAuth 2.0](https://developers.google.com/identity/protocols/oauth2/native-app) · [rclone 論壇:重新導向 URL 提示](https://forum.rclone.org/t/notice-make-sure-your-redirect-url-is-set-to-http-127-0-0-1-53682-in-your-custom-config/34852) · [rclone 論壇:Access blocked 討論串](https://forum.rclone.org/t/rclone-configuration-access-blocked-this-apps-request-is-invalid/36637)

---

**相關指南:**

- [使用你自己的 Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [在 RcloneView 中新增和管理遠端儲存](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [解決 Google Drive 403 錯誤和速率限制:RcloneView 實用指南](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview)
- [用 RcloneView 管理 Google Drive 檔案和雲端同步](https://rcloneview.com/support/blog/manage-google-drive-cloud-sync-backup-rcloneview)
- [修復雲端儲存過期的 OAuth 權杖 — 用 RcloneView 重新連線](https://rcloneview.com/support/blog/fix-cloud-oauth-token-expired-refresh-rcloneview)

<CloudSupportGrid />
