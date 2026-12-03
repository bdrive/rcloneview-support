---
slug: need-admin-approval-onedrive-business-rclone-fix-rcloneview
title: "連接 OneDrive for Business 時出現 \"Need admin approval\" — 透過管理員同意或自有應用程式解決"
authors:
  - morgan
description: "解決將 OneDrive for Business 連接到 rclone 或 RcloneView 時出現的 \"Need admin approval\"：租用戶管理員同意，或註冊自己的 Entra 應用程式。"
keywords:
  - '連接 OneDrive for Business 時出現 "Need admin approval"'
  - rclone OneDrive Need admin approval
  - OneDrive for Business rclone 管理員同意
  - Microsoft Entra 授與管理員同意 rclone
  - rclone OneDrive 自有用戶端 ID 租用戶
  - rclone onedrive auth_url token_url 租用戶 ID
  - OneDrive Business 應用程式註冊 單一租用戶
  - 管理員同意工作流程 Approval required
  - RcloneView OneDrive for Business
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - microsoft-365
  - enterprise
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 連接 OneDrive for Business 時出現 "Need admin approval" — 透過管理員同意或自有應用程式解決

:::tip[快速解答]

- 這則訊息來自你的 Microsoft 365 租用戶，而不是 rclone：使用者不能自行同意該應用程式。租用戶管理員必須為應用程式授與同意，或註冊組織自己的應用程式並把它的 ID 交給你。
- 方法 A 只需管理員操作一次、你重試一次。方法 B 是在 Microsoft Entra 中做一次簡短的應用程式註冊，然後在 RcloneView 的 **Show advanced options** 中填寫四個欄位，不需要終端機。
- 新增遠端、瀏覽以及手動執行 Copy 或 Sync 作業都是免費的。之後排程備份屬於作業排程（PLUS）。

:::

假設你是 IT 管理員，或是需要去找管理員的人。同事新增 OneDrive for Business 遠端時，瀏覽器開啟 Microsoft 登入頁，出現的卻不是同意畫面，而是 "Need admin approval"。同一帳戶的其他應用程式都能用，看起來像是 rclone 壞了。其實不是：租用戶的同意原則正在發揮作用，解決方法在 Microsoft Entra 系統管理中心。

<!-- truncate -->

## "Need admin approval" 代表什麼

為 OneDrive 遠端按下 **Add Remote** 時，rclone 會開啟 Microsoft 的 OAuth 登入並要求委派的 Microsoft Graph 權限。根據 rclone 的 [OneDrive 文件](https://rclone.org/onedrive/)，預設要求為 `Files.Read Files.ReadWrite Files.Read.All Files.ReadWrite.All Sites.Read.All offline_access`。若未設定 `client_id`，rclone 會使用所有 rclone 使用者共用的用戶端 ID。

截至 2026 年 12 月，Microsoft 的[同意概觀](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview)說明了這樣的租用戶設定：只允許使用者同意已驗證發行者的應用程式或在租用戶中註冊的應用程式，且僅限管理員歸類為低影響的權限，或完全不允許使用者同意。若應用程式或權限超出該原則，使用者就會看到 "Need admin approval"。若啟用了管理員同意工作流程，頁面則會顯示附有 **Request approval** 按鈕的 "Approval required"。

rclone 論壇上的一位使用者[回報](https://forum.rclone.org/t/need-admin-approval-when-setting-up-onedrive-business/53092)，其大學的管理員表示，Microsoft 端的一項變更使新的設定需要核准，而先前已核准的遠端仍可使用。這與許多管理員看到的情況一致：現有遠端正常，新遠端失敗。

RcloneView 無法繞過租用戶原則，也不附帶自己的 Microsoft 應用程式註冊。解決方式始終取決於管理員。

## 原因與解決方法

| 原因 | 如何檢查 | 解決方法 |
|---|---|---|
| 租用戶關閉了使用者同意 | 管理員：**Entra ID** > **Enterprise apps** > **Consent and permissions** 顯示使用者無法同意 | 方法 A：管理員授與租用戶範圍的同意，或方法 B |
| 使用者只能同意已驗證發行者或在租用戶中註冊的應用程式 | 同一頁面顯示 "verified publishers, for selected permissions" 選項 | 方法 B：在你自己的租用戶中註冊的應用程式 |
| 要求的權限未被歸類為低影響 | 同意原則允許使用者同意，但僅限所選權限 | 方法 A（管理員同意這些權限）或已授與管理員同意的方法 B |
| 自有應用程式缺少 `Sites.Read.All` | 應用程式的 **API permissions** 中沒有它 | 新增該權限，或在 **Show advanced options** 中將 rclone 的 `disable_site_permission` 設為 `true`（[rclone 文件](https://rclone.org/onedrive/)） |

## 逐步解決

### 步驟 1 — 重現錯誤並記下頁面內容

1. 在 RcloneView 中開啟 **Remote** 分頁，按 **+ New Remote**，然後選擇 **Microsoft OneDrive**。
2. 輸入 **Remote name**，例如 `Work OneDrive`。
3. 按 **Add Remote**。瀏覽器會開啟 Microsoft 登入頁面。

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-01.png" alt="Add Microsoft OneDrive 表單，遠端名稱為 Work OneDrive，含 Show advanced options 以及 Cancel 和 Add Remote 按鈕" class="img-large img-center" />

4. 使用工作帳戶登入。此時你會看到 "Need admin approval"；若租用戶啟用了管理員同意工作流程，則會看到 "Approval required"。後者請輸入理由並按 **Request approval**，審核者會收到電子郵件。

把頁面截圖傳給管理員。管理員需要頁面上顯示的應用程式名稱。

### 步驟 2 — 方法 A：管理員授與租用戶範圍的同意

以下步驟依循截至 2026 年 12 月的 Microsoft [授與管理員同意](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent)指南。管理員至少需要 Cloud Application Administrator 角色。

1. 登入 Microsoft Entra 系統管理中心。
2. 前往 **Entra ID** > **Enterprise apps** > **All applications**，搜尋步驟 1 的應用程式名稱。只有在應用程式已於租用戶中佈建（例如有使用者同意過）時才會列出。
3. 開啟應用程式，選取 **Security** 下的 **Permissions**，檢閱清單後按 **Grant admin consent**。
4. 若要求是透過工作流程送出的，管理員也可以在待處理要求中核准（[檢閱管理員同意要求](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/review-admin-consent-requests)）。

許多組織不會同意一個與所有 rclone 使用者共用用戶端 ID 的應用程式。若被拒絕，請使用方法 B。

### 步驟 3 — 方法 B：註冊組織自己的應用程式

管理員依照 rclone 的 [Creating Client ID for OneDrive Business](https://rclone.org/onedrive/) 步驟，在自己的租用戶中建立應用程式：

1. 在 Azure 入口網站開啟 **App registration** 並建立應用程式。帳戶類型選擇 **Accounts in this organizational directory only**（Single tenant）。
2. 在 **Redirect URI** 下選擇 **Web** 並輸入 `http://localhost:53682/`。按 **Register**，複製 **Application (client) ID**。
3. 在 **Certificates & secrets** 下按 **New client secret**，設定到期時間，並立即複製密碼的 **Value**。之後將無法再次檢視。
4. 在 **API permissions** 下按 **Add a permission** > **Microsoft Graph** > 委派權限，新增 `Files.Read`、`Files.ReadWrite`、`Files.Read.All`、`Files.ReadWrite.All`、`offline_access`、`User.Read` 和 `Sites.Read.All`。
5. 仍在 **API permissions** 下，按 **Grant admin consent**，讓使用者不會再被詢問。
6. 記下租用戶 ID（組織的目錄 ID）。

現在你應該有四項內容：用戶端 ID、用戶端密碼、租用戶 ID，以及已在應用程式上授與的同意。

### 步驟 4 — 方法 B：在 RcloneView 中填入應用程式資訊

1. 新遠端：**Remote** 分頁 > **+ New Remote** > **Microsoft OneDrive**，輸入 **Remote name**，然後按 **Show advanced options**。既有遠端：**Remote** 分頁 > **Remote Manager**，按其卡片上的 **Edit**，再按 **Show advanced options**（參見 [Edit Remote Settings](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)）。
2. 填寫欄位：

```
client_id     = <Application (client) ID>
client_secret = <client secret Value>
auth_url      = https://login.microsoftonline.com/<TENANT_ID>/oauth2/v2.0/authorize
token_url     = https://login.microsoftonline.com/<TENANT_ID>/oauth2/v2.0/token
```

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-02.png" alt="顯示進階選項的 Add Microsoft OneDrive：client_id、client_secret、token、auth_url、token_url、client_credentials 和 region 欄位" class="img-large img-center" />

3. 按 **Add Remote**（既有遠端則儲存 **Edit Remote** 對話方塊），並在瀏覽器中以工作帳戶登入。

現在你應該會看到自有應用程式的同意畫面；若管理員已在步驟 3 授與同意，則不會出現任何提示，新遠端會在 Explorer 窗格中開啟。

此表單與 `rclone config` 填寫的是同一組內容，因此寫入的是同一個 `rclone.conf`。差別在於你是在有標籤的欄位中輸入值，而不是依序回答提示。

## 確認已經解決

1. 在 Explorer 窗格中開啟 OneDrive 遠端並瀏覽幾個資料夾。麵包屑路徑列會顯示該磁碟的可用空間。
2. 做一個小測試：在 **Home** 分頁按 **Copy**，選擇一個本機資料夾作為來源、OneDrive 上的一個測試資料夾作為目的地，然後按 **Dry run**。預覽會列出將要傳輸的內容。按 **Run** 進行實際複製。
3. 查看視窗底部的 **Transferring** 分頁。複製完成後會顯示 **Completed at** 時間。

<RvCta title="一次解決同意問題，然後自動化" subtitle="RcloneView 將租用戶 ID、用戶端 ID 與密碼變成四個表單欄位，並在同一視窗中執行你的 OneDrive 備份作業。" bullets={["client_id、auth_url、token_url 進階欄位", "每次複製前的 Dry run 預覽", "使用作業排程（PLUS）每晚執行"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 避免再次發生

- **追蹤用戶端密碼的到期日。** 密碼到期後，登入會再次失敗。把到期日寫進團隊行事曆，並在 **Edit** > **Show advanced options** 中更換密碼。
- **鏡像前先預覽。** Dry run 是免費的；每次變更作業的來源或目的地時都使用它。
- **為備份設定排程。** 作業排程（PLUS — 包含在 14 天免費試用中）可從作業對話方塊的 **Scheduling** 步驟每天執行作業。參見 [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)。
- **失敗時收到通知。** 透過你自己的 SMTP 伺服器發送電子郵件通知是免費的。RcloneView Email Relay（PLUS）不需設定 SMTP 即可發送通知。

## 常見問題

**不找管理員能繞過這個提示嗎？** 一般登入不行。由租用戶決定誰可以同意，RcloneView 無法改變。

**為什麼我帳戶上的其他應用程式仍能使用？** 它們先前已由你或管理員同意，或要求的權限較少。同意是依應用程式個別進行的。

**管理員能否在不需每位使用者登入的情況下備份所有使用者的 OneDrive？** rclone 支援使用 Graph 應用程式權限的 OAuth 用戶端認證流程：在進階選項中將 `client_credentials` 設為 `true` 並輸入 `tenant`，然後提供每位使用者的 `drive_id`。rclone 文件說明了設定方式，並警告任何擁有用戶端 ID 和密碼的人都能存取這些檔案。

## 仍無法解決？

收集記錄檔：**Settings** > **Embedded Rclone** > 開啟 **Enable rclone Logging**，將 **Log level** 設為 `DEBUG`，重新啟動內建 rclone，再次新增遠端，然後用 **Open log folder** 找到檔案。移除密碼後張貼到 [RcloneView 論壇](https://forum.rcloneview.com)。

## 哪些免費、哪些需要 PLUS

- New Remote、Edit Remote 及進階選項：免費。
- 手動執行的 Copy 和 Sync 作業，以及 Dry run：免費。
- 使用自己的 SMTP 發送電子郵件通知：免費。
- 作業排程：PLUS。
- RcloneView Email Relay：PLUS。

PLUS 功能包含在 14 天免費試用中。參見[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

遠端連接好之後，開始設定備份本身：[Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) 會逐步說明作業對話方塊。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源：** [rclone: OneDrive](https://rclone.org/onedrive/) · [Microsoft：使用者和管理員同意概觀](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview) · [Microsoft：授與租用戶範圍的管理員同意](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent) · [Microsoft：設定管理員同意工作流程](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-admin-consent-workflow)

---

**相關指南：**

- [自動登入 (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [在 RcloneView 中新增與管理遠端儲存](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [適用於 Microsoft 365 企業使用者的 SharePoint](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-sharepoint-for-business)
- [使用 RcloneView 管理 OneDrive 檔案與雲端同步](https://rcloneview.com/support/blog/manage-onedrive-cloud-sync-backup-rcloneview)
- [將 OneDrive 同步到 AWS S3 — 使用 RcloneView 進行企業雲端對雲端備份](https://rcloneview.com/support/blog/sync-onedrive-to-s3-enterprise-backup-rcloneview)
- [修正 OneDrive 共用資料夾同步錯誤 — 使用 RcloneView 解決](https://rcloneview.com/support/blog/fix-onedrive-shared-folder-sync-errors-rcloneview)

<CloudSupportGrid />
