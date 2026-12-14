---
slug: google-error-403-access-denied-developer-hasnt-given-you-access-rcloneview
title: "使用自己的 client ID 時出現 Google \"Error 403: access_denied\"(應用程式未驗證 / 無開發人員存取權)— Google Drive 修正方法"
authors:
  - tayson
description: "修正 RcloneView 使用自己的 client ID 登入 Google Drive 時出現的 Google \"Error 403: access_denied\":將帳戶新增為測試使用者,或發布應用程式。"
keywords:
  - 'Google "Error 403: access_denied" 應用程式未驗證 無開發人員存取權 自己的 client ID'
  - The developer hasn't given you access to this app rclone
  - Error 403 access_denied rclone Google Drive
  - rclone Google Drive 測試使用者 OAuth 同意畫面
  - Google Drive 自己的 client ID access denied 修正
  - app is currently being tested and hasn't been verified by Google
  - RcloneView Google Drive client_id 登入錯誤
  - 為 rclone 發布 Google OAuth 應用程式
  - Google Cloud 控制台 Audience 測試使用者
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 使用自己的 client ID 時出現 Google "Error 403: access_denied"(應用程式未驗證 / 無開發人員存取權)— Google Drive 修正方法

:::tip[快速解答]

- Google 封鎖登入,是因為你選擇的 Google 帳戶不在你所建立 OAuth 應用程式的 **Test users** 清單中,而該應用程式仍處於 **Testing** 狀態。
- 修正:在 Google Cloud 控制台開啟 **Audience**,按一下 **+ Add users**,準確新增擁有該 Drive 的 Gmail 或 Workspace 地址,然後在 RcloneView 中重新登入該遠端。共 4 個步驟,不需要終端機。
- 編輯遠端和登入都是免費的。依排程執行 Drive 備份需要使用 Job Scheduling(PLUS)。

:::

你剛開始接觸雲端備份,聽從建議不再使用 rclone 的共用 client ID,並在 Google Cloud 控制台建立了自己的 client ID。接著 RcloneView 開啟瀏覽器,你選擇了 Google 帳戶,Google 卻回傳一個紅色頁面,而不是同意畫面。好消息是:你的 Drive 和遠端都沒問題。Google 只是在檢查一份你還沒填寫的清單。

<!-- truncate -->

## "Error 403: access_denied" 是什麼意思

完整訊息如下:

```
Error 403: access_denied
The developer hasn't given you access to this app. It's currently being tested and it hasn't been verified by Google. If you think you should have access, contact the developer.
```

這裡的「開發人員」就是你自己。建立 client ID 時,你也在同意畫面上建立了一個小型 OAuth 應用程式,它的發布狀態從 **Testing** 開始。截至 2026 年 12 月,Google 說明頁面 [Manage App Audience](https://support.google.com/cloud/answer/15549945) 指出,處於 Testing 狀態的 External 應用程式只能由列出的測試使用者使用,最多 100 位。其他帳戶都會被這個 403 拒絕。

rclone 論壇上一位使用個人 Google One 帳戶登入的使用者就遇到了這種情況:回答者解釋說,個人帳戶一律是 External,Testing 應用程式需要將該帳戶新增為測試使用者([論壇討論串](https://forum.rclone.org/t/after-completing-the-setup-wizard-and-launching-the-rclone-on-windows-10-the-message-error-403-access-denied-appears/24814))。

此錯誤出現在你於 RcloneView 中按一下 **Save** 或 **Add Remote** 之後的 Google 登入步驟。RcloneView 本身沒有經過驗證的 Google 應用程式;登入一律使用遠端中填寫的 client ID,該欄位為空時則使用 rclone 的共用 client ID。

## 原因與修正

| 原因 | 檢查方式 | 修正 |
|---|---|---|
| 從未將帳戶新增為測試使用者 | **Audience** 顯示 **Publishing status** 為 **Testing**,且 **Test users** 下沒有你的地址 | 新增它(步驟 2) |
| 在瀏覽器中選了另一個 Google 帳戶 | 帳戶選擇器顯示多個帳戶,你按下的不是 Drive 擁有者 | 重新登入並選擇測試使用者(步驟 3) |
| 測試使用者被新增到另一個專案 | 控制台頂端選取的專案不是 **Clients** 清單中包含你 client ID 的專案 | 切換專案,然後在該處新增使用者(步驟 1–2) |
| client ID 屬於別人的專案 | 你從朋友或教學中複製了 ID | 建立你自己的用戶端(請參閱步驟 1 中的指南) |

## 逐步修正

### 步驟 1 — 找到 client ID 所屬的專案

1. 在 RcloneView 中開啟 **Remote** 分頁,按一下 **Remote Manager**,然後按一下 Google Drive 遠端上的 **Edit**。
2. 按一下 **Show advanced options**,複製 **client_id** 中的值(結尾為 `.apps.googleusercontent.com`)。
3. 登入 [Google Cloud 控制台](https://console.cloud.google.com/),在頂端選取你的專案,然後在左側面板開啟 **Clients**。

現在你應該能看到相同 ID 的用戶端。若沒有相符的項目,請切換專案直到找到為止。如果你從未建立過用戶端,請先依照 [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) 操作;它會逐一介紹控制台的每個畫面。

### 步驟 2 — 方案 A:將 Drive 擁有者新增為測試使用者

1. 在同一個專案中,按一下左側面板的 **Audience**。
2. 在 **Test users** 下,按一下 **+ Add users**。
3. 輸入擁有該 Drive 的 Google 帳戶電子郵件地址(與 Gmail 中顯示的完全相同),然後按一下 **Save**。

現在你應該能在 **Test users** 下看到該地址,而 **Publishing status** 仍顯示 **Testing**。我們的 [client ID 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)步驟 4 展示了此頁面。

### 步驟 3 — 在 RcloneView 中重新登入遠端

1. 回到 RcloneView,再次開啟 Google Drive 遠端的 **Edit Remote** 並按一下 **Save**。瀏覽器會開啟 Google 的登入頁面。
2. 選擇剛剛新增的帳戶。如果瀏覽器登入了多個 Google 帳戶,請在按下前確認地址。
3. 現在 Google 顯示的是「unverified app」警告,而不是 403。對於你自己的 Testing 應用程式,這是正常的:按一下 **Advanced**,再按一下 **Go to rclone (unsafe)**(Google 會顯示你設定的應用程式名稱),並允許存取。
4. 出現 rclone 的成功頁面後,關閉該分頁。

不是編輯而是新增遠端?在 **Remote** 分頁使用 **New Remote**,選擇 **Google Drive**,輸入 **Remote name**,開啟 **Show advanced options**,貼上 **client_id** 和 **client_secret**,然後按一下 **Add Remote**。當 **client_id** 仍為空時,表單會提示 rclone 的共用 client ID 可能較慢或回傳 403:

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="深色模式下的 RcloneView Add Google Drive 表單,遠端名稱為 Team Drive,顯示 rclone 共用 client ID 提示與 How to create your own client ID 連結" class="img-large img-center" />

### 步驟 4 — 方案 B:改為發布應用程式(選用)

一個人使用的話,方案 A 就夠了。如果你厭倦了每週重新登入,發布應用程式就很值得,因為截至 2026 年 12 月,Google 的 [Manage App Audience](https://support.google.com/cloud/answer/15549945) 頁面指出,測試使用者的授權會在同意後七天到期。

1. 開啟 **Branding**,填寫 **Publish app** 按鈕要求的項目:應用程式首頁、隱私權政策連結和已授權網域。
2. 開啟 **Audience** 並按一下 **Publish app**。
3. 依步驟 3 重新登入遠端。

現在你應該能在 **Audience** 上看到正式發布狀態。登入時 Google 仍會顯示「unverified app」警告,對於你自己的應用程式可以接受;rclone 的指南 [Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) 介紹了詳細資訊。

## 確認已修正

1. 遠端會在檔案總管窗格中開啟,並列出 Drive 的最上層資料夾。
2. 再次開啟 **Edit Remote**:**client_id** 已填寫,共用 client ID 提示已消失。
3. 將一個小資料夾複製到電腦,並在視窗底部的 **Transfer** 分頁中觀察:它應在 **Completed at** 欄顯示時間並完成。

<RvCta title="不需提示,貼上你自己的 Google client ID" subtitle="RcloneView 會標示仍在使用共用 client ID 的 Google Drive 遠端,並讓你在表單中輸入 client_id 和 client_secret,而不是使用 rclone config 提示。" bullets={["client_id 為空的遠端會顯示提示", "Edit Remote 會重新開啟 Google 登入", "在 Windows、macOS 和 Linux 上免費"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 下次如何避免

- **事先新增所有帳戶。** 如果伴侶的 Drive 或第二個 Gmail 的 Drive 也會使用同一個 client ID,請在首次登入前將每個地址加入 **Test users**。[rclone 論壇](https://forum.rclone.org/t/clientid-automation-winter-is-coming-deadline-closing-in/54145)上引用的 rclone 公告指出,你只需要一組 client ID 和 secret,並可將其加入所有 Google Drive 遠端。
- **為 7 天到期做好準備。** 在 Testing 狀態下,登入一週後就會失效,遠端將停止重新整理。後續文章 [Google Drive "Token has been expired or revoked"](https://rcloneview.com/support/blog/google-drive-token-has-been-expired-or-revoked-rcloneview) 說明了兩種解決方法。
- **即時得知備份失敗。** 一旦使用 Job Scheduling(PLUS — 包含在 14 天免費試用中)每晚執行 Drive 複製,到期的登入會讓工作悄悄失敗。透過你自己的 SMTP 伺服器傳送的 Email Notifications 是免費的;RcloneView Email Relay(PLUS)不需設定 SMTP 即可傳送。
- **先預覽。** 在大量的首次複製之前,執行 **Dry Run**(免費)並查看檔案清單。

## 常見問題

**我必須讓 Google 驗證我的應用程式嗎?** 自己使用則不需要。在[關於此錯誤的 rclone 論壇討論串](https://forum.rclone.org/t/after-completing-the-setup-wizard-and-launching-the-rclone-on-windows-10-the-message-error-403-access-denied-appears/24814)中,回答者解釋說,只要你的帳戶是測試使用者,Testing 應用程式就能運作,而冗長的應用程式驗證流程是在將應用程式切換為正式發布時才需要。我們的 [client ID 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)補充說,個人使用(少於 100 位使用者)通常不需要驗證:登入時接受「unverified app」警告即可。

**我使用 Google Workspace。可以略過測試使用者嗎?** 如果所有登入的人都屬於你的組織,你可以在設定同意畫面時將目標對象設為 **Internal**;Internal 應用程式不需要測試使用者,也沒有 Testing 狀態。

**警告頁面會顯示「rclone」嗎?** 它會顯示你在同意畫面上輸入的 **App name**,所以如果你將應用程式命名為 `rclone`,連結會顯示為 **Go to rclone (unsafe)**。

## 仍然無法解決?

開啟記錄:**Settings** > **Embedded Rclone** > **Enable rclone Logging**,將 **Log level** 設為 DEBUG,按一下 **Restart Embedded Rclone**,重新登入,然後按一下 **Open log folder**。從檔案中移除 client secret 和權杖後,將其張貼到 [RcloneView 論壇](https://forum.rcloneview.com)。

## 哪些免費,哪些需要 PLUS

- New Remote、Edit Remote、**Show advanced options** 和共用 client ID 提示:免費
- 手動 Copy 工作、Dry Run 和 Job History:免費
- 透過你自己的 SMTP 伺服器傳送的 Email Notifications:免費
- Job Scheduling:PLUS
- RcloneView Email Relay:PLUS

PLUS 功能包含在 14 天免費試用中。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

登入正常後,為你的 Drive 設定第一個真正的備份:[Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) 展示了從來源到排程的四個工作步驟。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源:** [Google Cloud: Manage App Audience](https://support.google.com/cloud/answer/15549945) · [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) · [rclone 論壇:Error 403 access_denied 討論串](https://forum.rclone.org/t/after-completing-the-setup-wizard-and-launching-the-rclone-on-windows-10-the-message-error-403-access-denied-appears/24814)

---

**相關指南:**

- [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Google Drive "Token has been expired or revoked" — 權杖為何 7 天後失效及修正方法](https://rcloneview.com/support/blog/google-drive-token-has-been-expired-or-revoked-rcloneview)
- [用 rclone 存取 Google Drive 很慢或出現 403?原因很可能是你的 client ID](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview)
- [750 GB 後 Google Drive 出現 "User rate limit exceeded":每日上傳限制說明](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)

<CloudSupportGrid />
