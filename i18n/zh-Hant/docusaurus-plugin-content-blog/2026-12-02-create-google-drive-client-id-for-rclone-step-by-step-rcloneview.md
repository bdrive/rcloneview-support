---
slug: create-google-drive-client-id-for-rclone-step-by-step-rcloneview
title: "為 rclone 建立你自己的 Google Drive 用戶端 ID — 逐步指南 (2026)"
authors:
  - tayson
description: "逐步為 rclone 建立你自己的 Google Drive 用戶端 ID:Google Cloud 設定、測試使用者、Testing 狀態的 7 天限制,以及如何在 RcloneView 中填入。"
keywords:
  - 為 rclone 建立自己的 Google Drive 用戶端 ID
  - rclone Google Drive 用戶端 ID
  - rclone client_id client_secret
  - rclone 共用用戶端 ID 停用
  - Google Drive OAuth 用戶端 桌面應用程式
  - Google OAuth Testing 7 天 權杖過期
  - rclone access_denied 測試使用者
  - rclone redirect_uri_mismatch Google Drive
  - rclone Google Drive 403 userRateLimitExceeded
  - RcloneView Google Drive 用戶端 ID
tags:
  - RcloneView
  - google-drive
  - rclone
  - guide
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 為 rclone 建立你自己的 Google Drive 用戶端 ID — 逐步指南 (2026)

:::tip[快速解答]

- 在 Google Cloud 主控台中建立一個 **Desktop app** 類型的 OAuth 用戶端,將它的 `client_id` 和 `client_secret` 貼到你的 Google Drive 遠端中,然後重新登入 Google。
- 共 8 個步驟:5 步在 Google Cloud 主控台,3 步在 RcloneView,不需要使用終端機。請準備好一個 Google 帳號和 RcloneView 1.7 或更新版本。
- RcloneView 這部分(共用用戶端 ID 提示、New Remote、Edit Remote)是免費的。如果之後要複製超過 Google 每日上傳上限的資料,作業排程(PLUS)會有幫助。

:::

你在終端機中執行 rclone,而你的 Google Drive 遠端的 `client_id` 仍然是空的,那麼它使用的是 rclone 的共用用戶端 ID。許多使用者共用這個 ID 的請求額度,因此列表可能很慢,或因 403 錯誤而失敗,rclone 現在要求每個人建立自己的用戶端 ID。下文先在 Google Cloud 主控台中操作,再於 RcloneView 中設定同一個遠端,不需要 `rclone config` 的互動提示。

<!-- truncate -->

## 開始之前

- 一個用來建立 Google Cloud 專案的 Google 帳號(不必是該 Drive 的擁有者),以及每個要連接 Drive 的帳號的電子郵件地址。
- Windows、macOS 或 Linux 上的 RcloneView 1.7 或更新版本。如果步驟 1 中沒有看到提示,請從[下載頁面](https://rcloneview.com/src/download.html)更新。
- 位於其他電腦上的遠端:Remote Manager 中的 **Import remotes from a file…**(PLUS — 包含在 14 天免費試用中;Remote Import & Export 另有 7 天試用)可讀取複製過來的 `rclone.conf`。

為什麼現在要做:截至 2026 年 12 月,rclone 的[文件](https://rclone.org/drive/#making-your-own-client-id)稱共用用戶端 ID "is being retired"(正在被淘汰);2026 年 11 月 26 日,rclone 作者[發文](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)表示,Google 將改為從 2027 年 4 月 1 日起對它實施嚴格的速率限制。

想看影片?這段 3 分鐘的影片示範了同樣的步驟。

<div style={{position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', marginBottom: '1.5rem'}}>
  <iframe src="https://www.youtube-nocookie.com/embed/Oi2yuvnki4s" title="Google Drive Client ID for rclone: Step-by-Step Setup in RcloneView" style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0}} allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen loading="lazy"></iframe>
</div>

## 步驟 1 — 找出使用共用用戶端 ID 的遠端

1. 開啟 **Remote** 分頁,點擊 **Remote Manager**,然後在某個 Google Drive 遠端卡片上點擊 **Edit**。
2. 尋找提示:該遠端沒有 `client_id`,使用的是 rclone 的共用用戶端 ID,並附有連結 **How to create your own client ID**。新增遠端時,**Add Google Drive** 會顯示同樣的提示。
3. 對每個 Google Drive 遠端重複上述操作。在終端機中,如果 `rclone config show gdrive:` 的輸出沒有 `client_id` 這一行,含義相同。

現在你應該有了待處理的清單。一個用戶端 ID 可以供所有遠端使用,但每個遠端都必須重新登入([rclone 公告](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005))。

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="RcloneView 的 Add Google Drive 對話方塊,顯示該遠端使用 rclone 共用用戶端 ID 的提示、How to create your own client ID 連結,以及遠端名稱 Team Drive" class="img-large img-center" />

## 步驟 2 — 建立專案並啟用 Google Drive API

步驟 2–6 參照我們的指南[使用你自己的 Google Drive 用戶端 ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)。

1. 在 [Google Cloud 主控台](https://console.cloud.google.com/)中開啟專案選擇器並建立專案:在 **Project name** 中輸入 `rcloneview-client-id` 之類的名稱,然後點擊 **Create**。
2. 選取該專案後,搜尋 **Google Drive API**,開啟它並點擊 **Enable**。

現在你應該能看到該專案已啟用此 API。

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-enable-google-drive-api.png" alt="附有 Enable 按鈕的 Google Drive API 產品詳細資料頁面" class="img-large img-center" />

## 步驟 3 — 設定 OAuth 同意畫面

1. 前往 **APIs & Services** › **Credentials**(不是 **Create credentials**)。點擊 **Configure consent screen**,然後點擊 **Get started**。
2. 在 **App Information** 下,於 **App name** 中輸入 `rclone` 之類的名稱,選擇一個 **User support email**,然後點擊 **Next**。
3. 在 **Audience** 下選擇 **External**,然後點擊 **Next**。僅在組織內部使用的 Google Workspace 帳號可以選擇 **Internal** 並跳過步驟 5。
4. 在 **Contact Information** 下輸入你的電子郵件,然後點擊 **Next**。在 **Finish** 下勾選 **I agree to the Google API Services User Data Policy**,點擊 **Continue**,再點擊 **Create**。

現在你應該能在主控台左上角看到你的應用程式名稱。

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-consent-audience-external.png" alt="專案設定精靈的 Audience 步驟,有 Internal 和 External 兩個選項,已選取 External" class="img-large img-center" />

## 步驟 4 — 新增三個 Google Drive 範圍

1. 點擊 **Data Access**,然後點擊 **Add or remove scopes**。
2. 在 **Manually add scopes** 下貼上下面三個範圍,依序點擊 **Add to table** 和 **Update**。
3. 點擊 **Data Access** 底部的 **Save**。沒有點擊的話,這些範圍不會被儲存。

```
https://www.googleapis.com/auth/docs
https://www.googleapis.com/auth/drive
https://www.googleapis.com/auth/drive.metadata.readonly
```

現在你應該能在 **Your sensitive scopes** 和 **Your restricted scopes** 下看到它們。

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-data-access-manually-add-scopes.png" alt="Update selected scopes 面板,三個 Google Drive 範圍已貼到 Manually add scopes 中" class="img-large img-center" />

## 步驟 5 — 將自己新增為測試使用者並選擇發布狀態

1. 點擊 **Audience**。在 **Test users** 下點擊 **+ Add users**。
2. 輸入每個要連接 Drive 的帳號的電子郵件,然後點擊 **Save**。

現在你應該能看到 **Publishing status** 為 **Testing**,並且列出了你的電子郵件地址。

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-audience-add-test-users.png" alt="Audience 頁面,Publishing status 為 Testing,Publish app 按鈕呈灰色無法使用,Add users 面板中有一位測試使用者和 Save 按鈕" class="img-large img-center" />

截至 2026 年 12 月,Google 的 [Manage App Audience](https://support.google.com/cloud/answer/15549945) 頁面對這兩種狀態的說明如下:

| | Testing | In production |
|---|---|---|
| 誰可以登入 | 僅限列出的測試使用者(最多 100 人) | 任何 Google 帳號 |
| 登入有效期 | 自同意起 7 天,包括更新權杖 | 沒有 7 天過期限制 |
| 登入時的警告 | 有 | 有,直到 Google 驗證該應用程式 |
| 需要 | 一位測試使用者 | 完成 **Branding** 頁面後點擊 **Publish app** |

**Publish app** 會一直是灰色,直到 **Branding** 中填寫了應用程式首頁、隱私權政策連結和授權網域。先從立即可用的 **Testing** 開始,如果每週重新登入太麻煩,之後再發布。

## 步驟 6 — 建立 Desktop app 用戶端並儲存密鑰

1. 點擊 **Clients** 並建立用戶端。在 **Create OAuth client ID** 中,將 **Application type** 設為 **Desktop app**,保留預設的 **Name**,然後點擊 **Create**。
2. 在 **OAuth client created** 中複製 **Client ID** 和 **Client secret**,或點擊 **Download JSON**。然後點擊 **OK**。

現在你應該已把這兩個值儲存在瀏覽器之外。

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-oauth-client-created.png" alt="OAuth client created 對話方塊,顯示 Client ID、被遮蔽的 Client secret、密鑰之後無法再次檢視的警告,以及 Download JSON 和 OK 按鈕" class="img-large img-center" />

請在點擊 **OK** 之前複製:截至 2026 年 12 月,Google 的 [Manage OAuth Clients](https://support.google.com/cloud/answer/15549257) 頁面說明,密鑰 "will not be visible or accessible again"(之後無法再檢視或存取)。如果遺失,可以為該用戶端新增新的密鑰,或建立新的用戶端。同一頁面還提到,Google 會刪除閒置六個月的用戶端。

## 步驟 7 — 在 RcloneView 中填入用戶端 ID

對於既有的遠端([編輯遠端設定](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager#edit-remote-settings)):

1. 在 **Remote Manager** 中,點擊該遠端卡片上的 **Edit**。
2. 點擊 **Show advanced options**。
3. 將值貼到 **client_id** 和 **client_secret** 中,然後點擊 **Save**。

對於新遠端:點擊 **+ New Remote** › **Google Drive**,輸入 **Remote name**,點擊 **Show advanced options**,貼上兩個值,然後點擊 **Add Remote**。

現在,一旦 **client_id** 有了值,你應該會看到提示消失。

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-client-id-entered.png" alt="已填寫 client_id 和 client_secret 的 Edit Google Drive 對話方塊,共用用戶端 ID 的提示已消失" class="img-large img-center" />

## 步驟 8 — 重新登入 Google

使用共用用戶端 ID 取得的權杖不會沿用。

1. 點擊 **Save**(或 **Add Remote**)後,瀏覽器會開啟 Google 的登入頁面。
2. 選擇步驟 5 中的測試使用者帳號。
3. Google 會警告它尚未驗證該應用程式。這指的就是你在步驟 3 中建立的應用程式([Unverified apps](https://support.google.com/cloud/answer/7454865),截至 2026 年 12 月)。點擊 **Advanced**,然後點擊 **Go to rclone (unsafe)**(這裡顯示的是你的 **App name**),並允許存取。
4. 出現 rclone 的成功頁面後,關閉該分頁。

現在你應該能看到該遠端在 RcloneView 中正常運作。在終端機中,`rclone config reconnect gdrive:` 可以達到同樣的效果([rclone 文件](https://rclone.org/commands/rclone_config_reconnect/))。仍然失敗?用相同的值新增一個 Google Drive 遠端(步驟 7),然後刪除舊的。如果登入頁面在某個瀏覽器中出錯,一位論壇使用者[回報](https://forum.rclone.org/t/token-creation-replacement-failing-google-drive/54279)換另一個瀏覽器後成功了。

## 確認已生效

1. 再次開啟該遠端的 **Edit**:提示已消失。
2. 在 Explorer 窗格中開啟該遠端:會列出你的 Drive 資料夾。
3. 終端機中的 rclone 使用另一個設定檔?Remote Manager 中的 **Where are my remotes saved?** 會顯示 RcloneView 的 `rclone.conf` 路徑。將 `--config` 設為該路徑後,`rclone config show gdrive:` 會列出你的 `client_id`。

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-no-notice.png" alt="儲存後重新開啟的 Edit Google Drive 對話方塊,沒有共用用戶端 ID 的提示" class="img-large img-center" />

<RvCta title="在表單中填入你的用戶端 ID" subtitle="RcloneView 會標出仍在使用 rclone 共用用戶端 ID 的 Google Drive 遠端,並直接接收你的 client_id 和 client_secret,不需要 rclone config 的互動提示。" bullets={["沒有 client_id 的遠端會顯示提示", "儲存在標準的 rclone.conf 檔案中", "Windows、macOS 和 Linux 上免費"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 進一步了解

第一次大量複製可能會在 Google 每天 750 GB 的上傳上限處中斷。該上限按使用者計算,所以使用自己的用戶端 ID 並不能提高它(截至 2026 年 12 月,Google 的[使用限制](https://developers.google.com/workspace/drive/api/guides/limits)頁面針對 Google Workspace 使用者做了說明)。RcloneView 會以 "Google Drive daily upload limit reached" 為由停止作業,之後再次執行時會略過已複製的檔案。作業排程(PLUS)可以每天重新執行:在 **Simple** 排程中選擇 **Every day**。

要播放媒體,請使用 **Media streaming** 類型掛載該遠端(掛載是免費的);其視窗也會標出仍使用共用用戶端 ID 的遠端。**Auto mount**(PLUS)會在啟動時重新掛載。

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-01.png" alt="Windows 上的 RcloneView Mount 視窗,為 Google Drive 的 /Music 選擇了 Media streaming 類型,掛載位置為 M:,並有一則橫幅提示該遠端使用 rclone 的共用用戶端 ID" class="img-large img-center" />

*Windows,設定用戶端 ID 之前:掛載使用磁碟機代號 M:。在 macOS 和 Linux 上,掛載位置是資料夾,而不是磁碟機代號。*

## 發生問題時

來源:截至 2026 年 12 月的 Google 文件,以及所連結的論壇回報。

| 現象 | 原因 | 解決辦法 |
|---|---|---|
| 瀏覽器中出現 `redirect_uri_mismatch` | 該用戶端不是 **Desktop app** 用戶端,因此不允許 rclone 的本機重新導向位址([Google](https://developers.google.com/identity/protocols/oauth2/native-app)) | 建立 **Desktop app** 用戶端(步驟 6) |
| `Error 403: access_denied`,"can only be accessed by developer-approved testers"([回報](https://forum.rclone.org/t/google-api-client-will-not-authorize/33664)) | 應用程式處於 **Testing** 狀態,而該帳號不是測試使用者 | 將該帳號新增到 **Test users**(步驟 5) |
| 用了一週後出現 `invalid_grant` | **Testing** 狀態下的登入 7 天後過期 | 重新登入(`rclone config reconnect`,或依步驟 8 重新新增遠端),或發布應用程式(步驟 5)。參見[修復 OAuth 權杖過期錯誤](https://rcloneview.com/support/blog/fix-oauth-token-expired-cloud-sync-rcloneview) |
| `admin_policy_enforced`,或 "app is not approved by Advanced Protection"([回報](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005)) | Workspace 管理員政策,或進階保護計畫(Advanced Protection),後者可能會封鎖大多數非 Google 應用程式([Google](https://support.google.com/cloud/answer/15549945)) | 請管理員允許該應用程式,或改用其他帳號 |
| `403 User Rate Limit Exceeded`,或 "Google Drive daily upload limit reached" | 兩個相互獨立的限制:每位使用者的請求數([Google](https://developers.google.com/workspace/drive/api/guides/handle-errors)),或每天 750 GB 上傳量 | 調低 **Number of file transfers**;若是上傳上限,24 小時後重新執行。參見[修復 Google Drive 403 錯誤](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview) |

## 哪些免費,哪些需要 PLUS

- New Remote、Edit Remote 和共用用戶端 ID 提示:免費。
- **Where are my remotes saved?**:免費。
- 掛載,包括 **Media streaming**:免費。
- 作業排程和 Auto mount:PLUS。
- Import remotes from a file:PLUS,提供 7 天試用。

PLUS 功能包含在 14 天免費試用中。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

設定這個遠端要用於的複製或同步任務:[建立同步作業](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)會帶你走一遍作業對話方塊,包括 Dry Run。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源:** [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) · [Google: Manage App Audience](https://support.google.com/cloud/answer/15549945) · [Google: Manage OAuth Clients](https://support.google.com/cloud/answer/15549257) · [Google Drive API: Usage limits](https://developers.google.com/workspace/drive/api/guides/limits)

---

**相關指南:**

- [使用你自己的 Google Drive 用戶端 ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [在 RcloneView 中新增與管理遠端儲存空間](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [修復 Google Drive 403 錯誤和速率限制:RcloneView 實用指南](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview)
- [使用 RcloneView 在 Windows 和 macOS 上將 Google Drive 掛載為本機磁碟機](https://rcloneview.com/support/blog/mount-google-drive-local-drive-rcloneview)
- [如何使用 RcloneView 備份、遷移和管理 Rclone 設定](https://rcloneview.com/support/blog/backup-migrate-rclone-config-rcloneview)

<CloudSupportGrid />
