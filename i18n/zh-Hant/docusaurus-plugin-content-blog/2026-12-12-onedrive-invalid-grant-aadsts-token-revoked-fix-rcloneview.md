---
slug: onedrive-invalid-grant-aadsts-token-revoked-fix-rcloneview
title: "OneDrive \"invalid_grant\"(AADSTS50173 / 權杖已撤銷)— 重新連線並防止再次發生"
authors:
  - alex
description: "在 rclone 和 RcloneView 中修正 OneDrive \"invalid_grant\" AADSTS50173:Microsoft 為何撤銷權杖、如何讓遠端重新登入,以及如何防止再次發生。"
keywords:
  - 'OneDrive "invalid_grant"(AADSTS50173 / 權杖已撤銷)- 重新連線並防止再次發生'
  - AADSTS50173 rclone OneDrive
  - 'rclone OneDrive "invalid_grant: maybe token expired"'
  - OneDrive the provided grant has expired due to it being revoked
  - rclone config reconnect OneDrive
  - OneDrive 變更密碼後重新整理權杖被撤銷 rclone
  - OneDrive 權杖 90 天後過期 rclone
  - OneDrive for Business 權杖一再被撤銷
  - 在 RcloneView 中重新連線 OneDrive 遠端
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - microsoft-365
  - rclone
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# OneDrive "invalid_grant"(AADSTS50173 / 權杖已撤銷)— 重新連線並防止再次發生

:::tip[快速解答]

- Microsoft 撤銷了遠端的重新整理權杖,最常見的原因是你變更了密碼,或管理員撤銷了你的工作階段。請讓 OneDrive 遠端重新登入;rclone 無法自行更新已撤銷的權杖。
- 共四個步驟:確認錯誤、找出原因、從 **Edit Remote** 重新登入、再次執行工作。不需要終端機。
- 重新登入、Job History,以及透過自有 SMTP 伺服器的電子郵件提醒都是免費的。排程執行(PLUS)和 RcloneView Email Relay(PLUS)包含在 14 天免費試用中。

:::

你的 OneDrive for Business 夜間備份已正常運作了好幾個月。某天早上工作失敗了,遠端打不開,記錄中顯示 `invalid_grant` 和 `AADSTS50173`。你修好了,兩週後又發生。以下說明 Microsoft 想告訴你什麼,以及如何讓修正長期有效。

<!-- truncate -->

## 「invalid_grant」(AADSTS50173)是什麼意思

rclone 使用 OAuth 登入 OneDrive。Microsoft 會核發一個短效的存取權杖和一個效期較長的重新整理權杖,rclone 在背景中以重新整理權杖換取新的存取權杖。當該重新整理權杖不再被接受時,Microsoft 就會回應 `invalid_grant`。完整訊息如下:

```
AADSTS50173: The provided grant has expired due to it being revoked, a fresh auth token is needed. The user might have changed or reset their password.
```

Microsoft 的錯誤參考文件列出了 AADSTS50173 的這段文字([Microsoft Entra error codes](https://learn.microsoft.com/en-us/entra/identity-platform/reference-error-codes),截至 2026 年 12 月)。其重新整理權杖頁面說明了權杖被撤銷的情況:使用者變更密碼、自助式密碼重設、管理員重設密碼,或管理員或使用者撤銷所有重新整理權杖([Refresh tokens in the Microsoft identity platform](https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens),截至 2026 年 12 月)。rclone 無法繞過這一點:遠端必須在瀏覽器中重新登入。

在 RcloneView 中,它會顯示為 Job History 中狀態為 **Errored** 的工作、**Log** 分頁中的 Microsoft 訊息,以及在 Explorer 中不再列出資料夾的遠端。在 rclone 本身的輸出中,它通常顯示為 `couldn't fetch token: invalid_grant: maybe token expired? - try refreshing with "rclone config reconnect remote:"`。

## 原因與解決方法

| 原因 | 如何檢查 | 解決方法 |
|---|---|---|
| 你變更或重設了 Microsoft 密碼 | 變更後立即開始失敗;訊息中提到 "changed or reset their password" | 每次變更密碼後重新登入(步驟 3) |
| 管理員撤銷了你的工作階段或重設了你的密碼 | 詢問 IT;在 Microsoft Entra 系統管理中心,這對應到你使用者上的 **Revoke sessions** | 重新登入(步驟 3);詢問 IT 是否為一次性操作 |
| 遠端 90 天未被使用 | Job History 中約三個月沒有成功的執行 | 重新登入(步驟 3);至少每月使用一次遠端 |
| 組織新近要求 MFA | 訊息顯示 `AADSTS50076` 並提到多重要素驗證 | 重新登入(步驟 3)並在瀏覽器中完成 MFA |
| 你自己的應用程式註冊缺少 `offline_access` | 你設定了 **client_id**;每次登入後約一小時遠端就失敗 | 在應用程式的 API 權限中新增 `offline_access`,然後重新登入 |

90 天規則來自 [rclone 的 OneDrive 文件](https://rclone.org/onedrive/)("If you don't use rclone for 90 days the refresh token will expire"),該文件也說明了 `AADSTS50076` 的 MFA 情況。自有應用程式的權限清單(包括 `offline_access`)也在同一頁面。Microsoft 說明了其重要性:應用程式必須要求 `offline_access` 範圍才能取得重新整理權杖,僅有存取權杖時效期約為一小時([Scopes and permissions in the Microsoft identity platform](https://learn.microsoft.com/en-us/entra/identity-platform/scopes-oidc),截至 2026 年 12 月)。在 rclone 論壇上,一位使用大學 OneDrive 的使用者幾乎每天都遇到權杖被撤銷;rclone 作者指出了 AADSTS50173 的文字,並建議向大學詢問其權杖政策([論壇討論串](https://forum.rclone.org/t/onedrive-token-keeps-getting-revoked/15479))。另一位使用者回報了使用自行註冊應用程式時每小時失敗的情況([論壇討論串](https://forum.rclone.org/t/onedrive-token-expires-in-an-hour-and-cannot-sync/52582))。

## 逐步修正

### 步驟 1 — 確認是權杖問題,而不是網路問題

1. 在 **Job Manager** 中點選失敗工作旁的 **History** 圖示([Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job))。
2. 確認該次執行顯示 **Errored**。
3. 開啟底部的 **Log** 分頁,尋找 `invalid_grant` 和 `AADSTS` 代碼。

現在你應該知道代碼:`AADSTS50173`(已撤銷)或 `AADSTS50076`(MFA)。兩者都能透過重新登入解決。若看到的是逾時或 DNS 錯誤,則是網路問題,不是這個問題。

### 步驟 2 — 修正前先找出原因

1. 回想一下:第一次失敗前不久,你是否變更過 Microsoft 密碼,或 IT 是否重設過?
2. 如果你設定了自己的 **client_id**,檢查失敗是否在每次登入後約一小時開始。若是,請在 Microsoft Entra 中開啟你的應用程式註冊,前往 **API permissions**,新增 `offline_access`(Microsoft Graph,委派)。
3. 若以上皆不適用且問題反覆發生,請詢問 IT 是否有撤銷你帳戶工作階段的原則。

現在你應該知道是重新登入就足夠,還是需要先修改應用程式註冊或由 IT 調整設定。

### 步驟 3 — 讓遠端重新登入

1. 在 **Remote** 分頁中點選 **Remote Manager**,然後點選 OneDrive 遠端卡片上的 **Edit**。也可以點選顯示該遠端的 Explorer 窗格的 **gear icon**([Edit Remote Settings](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager#edit-remote-settings))。
2. 如果使用自己的應用程式,點選 **Show advanced options**,檢查 **client_id** 和 **client_secret** 中仍是你的值。
3. 點選 **Save**。瀏覽器會開啟 Microsoft 的登入頁面。
4. 以擁有此 OneDrive 的帳戶和新密碼登入,如有要求請完成 MFA。
5. 瀏覽器顯示 rclone 的成功頁面後,關閉該分頁並回到 RcloneView。

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-02.png" alt="macOS 版 RcloneView 的 Add Microsoft OneDrive 對話方塊,已展開進階選項:帶有 Leave blank normally 提示的 client_id 欄位、client_secret、token、auth_url、token_url、設為 false 的 client_credentials、region global,以及 Hide advanced options" class="img-large img-center" />

上圖是新增遠端時的 OneDrive 表單,**Edit Remote** 中也有相同的進階欄位。使用 rclone 的預設應用程式時,請將 **client_id** 留空。

現在你應該能在 Explorer 中再次看到遠端的資料夾。若遠端仍然失敗,請在 **Remote Manager** 中將其刪除,再以相同名稱重新新增(**+ New Remote** → **Microsoft OneDrive** → **Add Remote**),如此使用該遠端名稱的已儲存工作仍可繼續運作。

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-01.png" alt="macOS 版 RcloneView 的 Add Microsoft OneDrive 表單,Remote name 欄位為 Work OneDrive,另有 Launch CLI Terminal、Show advanced options 以及 Cancel 和 Add Remote 按鈕" class="img-large img-center" />

偏好命令列?**Terminal** 分頁可直接執行 rclone,因此 `rclone config reconnect WorkOneDrive:`(換成你的遠端名稱)效果相同([rclone config reconnect](https://rclone.org/commands/rclone_config_reconnect/))。

### 步驟 4 — 再次執行失敗的工作

1. 在 **Job Manager** 中選擇該工作並點選 **Run**。
2. 在 **Transfer** 分頁中觀察,直到完成。

現在你應該會在工作歷程中看到一次狀態為 **Completed** 的新執行。失敗前已複製的檔案會被略過,因此重新執行只會傳輸缺少的部分。

## 確認已修正

1. 在 Explorer 中瀏覽遠端的兩三個資料夾。
2. 確認 Job History 中最新的執行顯示 **Completed**。
3. 如果你在步驟 2 中新增了 `offline_access`,請等待一小時以上再瀏覽遠端。它應能在不重新登入的情況下正常載入。

<RvCta title="從表單重新連線 OneDrive" subtitle="RcloneView 可從 Edit Remote 重新執行 Microsoft 登入,並在 Job History 中顯示失敗的執行,因此不需要 rclone config 提示就能發現並修正已撤銷的權杖。" bullets={["從 Edit Remote 重新登入", "Job History 中列出 Errored 執行", "透過自有 SMTP 傳送電子郵件提醒"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 防止下次再發生

- **把變更密碼當作提醒。** 每次變更或重設密碼都會撤銷權杖。請在同一天讓遠端重新登入。
- **至少每月使用一次遠端。** 閒置 90 天的遠端會失去重新整理權杖。Job Scheduling(PLUS — 包含在 14 天免費試用中)每晚執行備份,也讓權杖持續被使用。排程工作會從 RcloneView 主視窗執行,因此請讓應用程式保持執行(可以放在系統匣中)。
- **執行失敗時收到通知。** 在 Settings → **Interfaces & Notifications** → **Email notifications** 中開啟 **Send email when job completes**,將 **Email Service Type** 保持為 **Own SMTP Server**(免費),並在 **Notification recipients** 下新增你的地址。沒有 SMTP 伺服器?RcloneView Email Relay(PLUS)不需 SMTP 伺服器即可寄送郵件。排程執行的郵件需要 Job Scheduling。
- **使用自有應用程式?保留 `offline_access`。** 沒有它就沒有重新整理權杖,遠端每小時都會失敗。

## 仍然無法解決?

收集記錄並尋求協助:

1. 開啟 Settings → **Embedded Rclone**,開啟 **Enable rclone Logging**。
2. 將 **Log level** 設為 DEBUG。
3. 點選 **Restart Embedded Rclone**。
4. 再次執行失敗的工作。
5. 點選 **Open log folder** 找到檔案,刪除其中的權杖和密碼後寄到 rcloneview@bdrive.com,或發布到 [RcloneView 論壇](https://forum.rcloneview.com)。

## FAQ

**將 rclone.conf 複製到第二台電腦會造成這個問題嗎?** 僅此一點不會。Microsoft 表示,重新整理權杖每次使用時都會替換為新權杖,舊權杖在使用時不會被撤銷([Microsoft](https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens))。撤銷來自上面列出的密碼和管理員事件。

**我會遺失檔案或工作設定嗎?** 不會。重新登入只會替換權杖。檔案仍在 OneDrive 中,工作仍指向同一個遠端名稱。

## 哪些免費,哪些需要 PLUS

- Edit Remote、Remote Manager 和重新登入:免費。
- Job History、Log 分頁和 Terminal 分頁:免費。
- 使用自有 SMTP 伺服器的電子郵件通知:免費。RcloneView Email Relay:PLUS。
- Job Scheduling:PLUS。

PLUS 功能包含在 14 天免費試用中。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

現在就設定電子郵件提醒,下次權杖被撤銷時,當天早上就能在收件匣中看到:[電子郵件 SMTP 工作通知](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源:** [Microsoft Entra 驗證與授權錯誤碼](https://learn.microsoft.com/en-us/entra/identity-platform/reference-error-codes) · [Microsoft 身分識別平台中的重新整理權杖](https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens) · [Microsoft 身分識別平台中的範圍與權限](https://learn.microsoft.com/en-us/entra/identity-platform/scopes-oidc) · [rclone: Microsoft OneDrive](https://rclone.org/onedrive/)

---

**相關指南:**

- [在 RcloneView 中新增與管理遠端儲存](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [電子郵件 SMTP 工作通知](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [修正 OneDrive 429 節流錯誤](https://rcloneview.com/support/blog/fix-onedrive-throttling-429-errors-rcloneview)

<CloudSupportGrid />
