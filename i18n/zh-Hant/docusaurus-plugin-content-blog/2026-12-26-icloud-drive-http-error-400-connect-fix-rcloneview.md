---
slug: icloud-drive-http-error-400-connect-fix-rcloneview
title: "連接 rclone 時 iCloud Drive 出現「HTTP error 400」 — 可以嘗試的方法"
authors:
  - kai
description: "rclone 和 RcloneView 中 iCloud Drive 出現「HTTP error 400」或「Invalid Session Token」：檢查 rclone 版本、重新登入，以及使用者回報有效的方法。"
keywords:
  - '連接 rclone 時 iCloud Drive「HTTP error 400」'
  - 'rclone iCloud Invalid Session Token'
  - 'rclone iclouddrive 400 Bad Request'
  - 'rclone config reconnect icloud 錯誤'
  - 'rclone authSRPInit HTTP error 400'
  - 'iCloud Drive rclone Mac'
  - 'rclone iCloud user-agent 變通方法'
  - 'rclone iCloud 沒有 2FA 提示'
  - 'RcloneView iCloud Drive 設定'
tags:
  - RcloneView
  - troubleshooting
  - rclone
  - macos
  - cli
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 連接 rclone 時 iCloud Drive 出現「HTTP error 400」 — 可以嘗試的方法

:::tip[快速解答]

- 如果訊息中有 `Invalid Session Token`，請檢查您的 rclone 版本。rclone 在 v1.74.0 中更換了 iCloud 登入方式，而關於這則訊息的回報都來自更舊的版本。請先更新，再重新建立遠端。
- 如果您使用的是 v1.74 或更新版本但仍收到 400，請用全新的遠端重試。這種情況目前沒有已確認的修復方法，因此本文也提供了一種在 Mac 上繞開登入的途徑。
- 在 RcloneView 的 Terminal 分頁中最多五個步驟，請將 iPhone 或其他受信任的裝置放在手邊。每個步驟都是免費的。

:::

您在 Mac 上向 `rclone config` 輸入了 Apple ID 和密碼，rclone 卻沒有要求輸入 2FA 驗證碼，而是停在 `HTTP error 400 (400 Bad Request)`。或者遠端正常運作了一個月，現在卻無法重新連接。您的密碼可能沒有問題：遇到此錯誤的一些人仍能登入 iCloud.com。

<!-- truncate -->

:::caution[iCloud Drive 是 rclone 的實驗性後端]
rclone 將其列為 Tier 4「Experimental」（[rclone 支援層級](https://rclone.org/tiers/)，截至 2026 年 12 月）。每當 Apple 變更登入方式，它都可能失效或發生變化。以下方法來自更新日誌的記載和使用者的回報，並不保證有效。
:::

## 「HTTP error 400」是什麼意思

Apple 的登入伺服器在登入完成之前就拒絕了 rclone 的請求。這就是為什麼常常看不到 2FA 提示。使用 `rclone config` 建立遠端時，或在舊工作階段結束後執行 `rclone config reconnect` 時，都會出現這個錯誤。目前流傳的訊息有兩種：

```
HTTP error 400 (400 Bad Request) returned body: "{\"success\":false,\"error\":\"Invalid Session Token\"}"
```

這一種充斥於 [rclone 論壇上一個有 60 則貼文的主題](https://forum.rclone.org/t/icloud-connect-not-working-http-error-400/52019)，時間從 2025 年 7 月到 2026 年 2 月，涉及 macOS、Linux 和 Windows。其中貼出的版本號為 v1.70 到 v1.72。

```
authSRPInit: HTTP error 400
"serviceErrors": [{"code": "-900007"}]
```

這一種（此處有刪減）來自較新的登入程式碼。一位使用者在 Apple 晶片 Mac 上使用 rclone v1.76.0 時遇到，並[於 2026 年 12 月回報](https://forum.rclone.org/t/icloud-drive-sign-in-fails-with-http-401-20283-on-rclone-v1-76-0/54580)。

## 原因與修復方法

| 原因 | 如何檢查 | 修復方法 |
|---|---|---|
| rclone 早於 v1.74.0，使用舊的登入方式 | 訊息中有 `Invalid Session Token`；`rclone version` 顯示 v1.73 或更低 | 更新 rclone（步驟 1 和 2） |
| 儲存的工作階段已結束 | 遠端建立約一個月；信任權杖有效期為 30 天 | 重新連接（步驟 3） |
| 遠端中殘留舊的登入資料 | 重新連接後出現同樣的錯誤 | 重新建立遠端（步驟 4） |
| Apple 拒絕了新登入方式的第一個請求 | 在 v1.74 或更新版本上出現 `authSRPInit` 和 `-900007` | 等待後重試，或跳過登入（步驟 4 和 5） |
| App 專用密碼 | 該密碼是您在 Apple 帳號頁面上為某個應用程式產生的 | 使用您一般的 Apple ID 密碼。[rclone 文件](https://rclone.org/iclouddrive/)指出不接受 App 專用密碼 |

## 逐步修復

### 步驟 1 — 檢查正在執行的是哪個 rclone

1. 查看 RcloneView 視窗的頁尾。它會顯示已連接的 rclone，例如 `rclone v1.76.0`。
2. 點擊底部的 **Terminal** 分頁並執行：

```
rclone version
```

現在兩處都應顯示 v1.74.0 或更新版本。iCloud Drive 自 v1.69 起就已存在，但 [rclone 更新日誌](https://rclone.org/changelog/)在 v1.74.0（2026 年 5 月）下列出了「Replace plaintext signin with SRP authentication」。後續版本又修復了更多問題：v1.74.3 修復了啟用 Advanced Data Protection 時的核准流程，v1.75.0 修復了有效 2FA 驗證碼以 409 失敗的問題。

如果兩處版本號不同，或者您是在其他終端機應用程式中遇到 400，表示 Mac 上還有另一個可能更舊的 rclone。

### 步驟 2 — 如果 rclone 較舊，請更新

1. 更新 RcloneView 本身：**Help** 分頁 → **Check for Updates**。目前的版本內含 rclone v1.76.0。
2. 如果只更新 rclone，請開啟 **Settings** → **Rclone Connections**，在內建連線上點擊 **Self Update**，然後點擊 **Install Stable**。[連線指南](https://rcloneview.com/support/howto/rcloneview-basic/connection-manager)展示了該畫面。在 Linux 上無法用這種方式替換內含的 rclone，請改為下載新的 RcloneView 安裝套件。
3. 再次執行 `rclone version`。

現在您應該看到新的版本號。如果您原本就是 v1.74 或更新版本，請繼續步驟 3。

### 步驟 3 — 途徑 A：重新連接現有遠端

第一次建立遠端？請前往步驟 4。

1. 在 iPhone 上開啟「設定」>「Apple 帳號」>「iCloud」，開啟 **Access iCloud Data on the Web**（在網頁上取用 iCloud 資料）。rclone 需要此設定。
2. 在 Terminal 中執行 `rclone listremotes`，取得正確的遠端名稱。
3. 使用您的遠端名稱並在結尾加上冒號，執行：

```
rclone config reconnect icloud:
```

4. 在 `config_2fa>` 處輸入驗證碼。手邊沒有 Apple 裝置？輸入 `sms` 即可透過簡訊接收。

現在指令應該會正常結束，沒有錯誤。有幾位使用者提到手機上會彈出第二次 2FA 提示；對他們有效的是第一個驗證碼。

### 步驟 4 — 途徑 B：重新建立遠端

rclone 文件建議，當殘留過期狀態時，清除舊的登入資料，或者刪除並重新建立遠端。

1. 在 **Remote** 分頁中開啟 **Remote Manager** 並刪除 iCloud 遠端。這只會移除連線，不會刪除您的檔案。
2. 如果您在 Mac 上從 **New Remote** → **iCloud Drive** 開始，RcloneView 1.7.7 會提示您使用命令列：

<img src="/support/images/en/captures/macos/new-remote-icloud-drive-mac-dark-01.png" alt="macOS 版 RcloneView 的 Add iCloud Drive 對話方塊，提示 iclouddrive 只能透過命令列介面新增，並提供 Use CLI instead 和 Cancel 按鈕" class="img-large img-center" />

3. 在 **Terminal** 分頁中執行 `rclone config` 並輸入 `n`。
4. 輸入與之前相同的名稱，這樣已儲存的工作仍能對應。在 `Storage>` 處輸入 `iclouddrive`。
5. 在 `service>` 處保留 `drive`。輸入您的 Apple ID，回答 `y` 以輸入自己的密碼，然後輸入您的一般密碼。
6. 進階設定回答 `n`，輸入 2FA 驗證碼，並用 `y` 確認。輸入 `q` 離開設定。

現在您應該在 **Remote Manager** 中看到該遠端。[iCloud Drive 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)列出了每個提示。

仍然是 `-900007`？過一段時間再執行一次。12 月回報問題的那位使用者在同一台 Mac 上嘗試兩次，失敗的位置各不相同，所以單次失敗說明不了太多。

### 步驟 5 — 途徑 C：在 Mac 上跳過登入

您的 Mac 已經在 Finder 中提供了 iCloud Drive。如果您的目標是把檔案轉到另一個雲端或 NAS，可以繞過 rclone 後端：

1. 在 Finder 中開啟 **iCloud Drive**，將需要的資料夾複製到一般資料夾，例如 `~/icloud-export`。請確保 Mac 有足夠的空間。
2. 等待 Finder 完成複製。
3. 在 RcloneView 中，一個窗格開啟該本機資料夾，另一個窗格開啟目的地。
4. 在 **Home** 分頁中點擊 **Copy**，執行 **Dry run**，然後點擊 **Run**。

現在您應該在 **Transfer** 分頁中看到檔案陸續到達。如果本機資料夾看起來是空的，表示 macOS 阻擋了存取：請參閱[在 Mac 上看不到本機資料夾](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac)。

## 不再有效的變通方法

- **使用隨機字串的 `--user-agent`。** 使用者在 2025 年 9 月確認其有效。2025 年 11 月，發布該方法的人寫道 Apple 現在似乎已將其封鎖，之後的回覆也持相同看法。
- **從原始碼建置 rclone。** 這對一些人有效，對另一些人無效，而且針對的是新登入方式之前的版本。
- **從瀏覽器複製 Cookie 的指令碼。** 直到 2026 年 2 月都有使用者回報成功。它們會把您有效的 iCloud 工作階段交給第三方指令碼，因此在考慮之前請先試用最新的 rclone。

## 確認已修復

1. 在 Terminal 中執行 `rclone lsd icloud:`。它應列出您 iCloud Drive 的頂層資料夾。
2. 在 Explorer 窗格中開啟該遠端，進入兩三個資料夾。
3. 執行之前失敗的工作。**Job History** 應顯示 **Completed**。

如果列表改為以 `Missing PCS cookies` 失敗，表示 400 已解決，您遇到的是另一個問題：[修復 PCS Cookie 錯誤](https://rcloneview.com/support/blog/icloud-missing-pcs-cookies-error-fix-rcloneview)。

<RvCta title="在一個視窗中測試 iCloud 登入" subtitle="RcloneView 在頁尾顯示 rclone 版本，並在內建的 Terminal 中執行 rclone config，因此您可以在一處檢查、重新連接並瀏覽 iCloud Drive。" bullets={["可執行 rclone config 的內建 Terminal", "頁尾顯示 rclone 版本", "透過我們的中繼發送電子郵件提醒 (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 避免再次發生

- **做好每月登入一次的準備。** 信任權杖有效期為 30 天（[rclone 文件](https://rclone.org/iclouddrive/)，截至 2026 年 12 月）。請在到期前把 `rclone config reconnect icloud:` 記入行事曆。
- **執行失敗時收到通知。** 如果您使用 Job Scheduling (PLUS — 包含在 14 天免費試用中) 每晚複製 iCloud Drive，工作階段過期就會使備份停止。透過您自己的 SMTP 伺服器發送電子郵件通知是免費的；RcloneView Email Relay (PLUS) 則不需要伺服器。

## 仍未解決？

1. 開啟 **Settings** → **Embedded Rclone**，開啟 **Enable rclone Logging**。
2. 將 **Log level** 設為 DEBUG，然後點擊 **Restart Embedded Rclone**。
3. 再次開啟 iCloud 遠端，以便記錄錯誤。如果是在設定過程中失敗，請在 Terminal 中執行 `rclone config -vv` 並複製最後幾行。
4. 點擊 **Open log folder**。從文字中刪除您的 Apple ID、Cookie 和權杖，然後連同 rclone 版本一起發布到 [RcloneView 論壇](https://forum.rcloneview.com)。

## FAQ

**是 Apple 封鎖了我的帳號嗎？** 從回報來看並非如此。做過檢查的使用者在 rclone 被拒絕時仍能登入 iCloud.com。

**我收到帶有 `iCloud.com.cn` 的 HTTP error 302。是同一個問題嗎？** 不是。該回應涉及中國大陸的帳號。2025 年 10 月，一位論壇志工確認 rclone 不支援這些帳號。

## 哪些免費，哪些需要 PLUS

- Terminal 分頁、Remote Manager 和 rclone 更新：免費。
- Copy 工作、Dry Run 和 Job History：免費。
- 使用您自己的 SMTP 伺服器發送電子郵件通知：免費。RcloneView Email Relay：PLUS。
- Job Scheduling：PLUS。

PLUS 功能包含在 14 天免費試用中。請參閱 [價格](https://rcloneview.com/src/pricing.html)。

## 下一步

當 `rclone lsd icloud:` 列出您的資料夾後，趁工作階段仍然有效再做一份副本：[將 iCloud Drive 遷移到 Google Drive](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview)。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源：** [rclone：iCloud Drive](https://rclone.org/iclouddrive/) · [rclone 更新日誌](https://rclone.org/changelog/) · [rclone 論壇：iCloud HTTP error 400](https://forum.rclone.org/t/icloud-connect-not-working-http-error-400/52019) · [rclone 論壇：v1.76.0 登入失敗](https://forum.rclone.org/t/icloud-drive-sign-in-fails-with-http-401-20283-on-rclone-v1-76-0/54580)

---

**相關指南：**

- [iCloud Drive（使用 CLI 連接）](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)
- [在 RcloneView 中使用 Terminal](https://rcloneview.com/support/howto/rcloneview-basic/using-terminal-in-rcloneview)
- [iCloud「Missing PCS cookies from the request」（HTTP 423） — 修復方法](https://rcloneview.com/support/blog/icloud-missing-pcs-cookies-error-fix-rcloneview)
- [將 iCloud Drive 遷移到 Google Drive](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview)

<CloudSupportGrid />
