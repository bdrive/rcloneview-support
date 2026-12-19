---
slug: icloud-missing-pcs-cookies-error-fix-rcloneview
title: "iCloud \"Missing PCS cookies from the request\" (HTTP 423) — rclone 和 RcloneView 的修正方法"
authors:
  - casey
description: "修正 rclone 和 RcloneView 中的 iCloud \"Missing PCS cookies from the request\" (HTTP 423)：網頁存取、進階資料保護核准以及乾淨的重新連線。"
keywords:
  - 'iCloud "Missing PCS cookies from the request" (HTTP 423) 修正'
  - '"Missing PCS cookies from the request" rclone'
  - rclone iCloud HTTP 錯誤 423 Locked
  - rclone iclouddrive requestPCS 錯誤
  - iCloud 進階資料保護 rclone
  - Access iCloud Data on the Web rclone
  - rclone config reconnect iCloud
  - RcloneView 中 iCloud Drive 遠端無法使用
  - rclone iCloud trust_token cookies 重設
tags:
  - RcloneView
  - troubleshooting
  - rclone
  - cli
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# iCloud "Missing PCS cookies from the request" (HTTP 423) — rclone 和 RcloneView 的修正方法

:::tip[快速解答]

- Apple 拒絕提供 rclone 讀取 iCloud Drive 所需的額外金鑰。開啟 **Access iCloud Data on the Web**，在 iPhone 上核准提示，然後對該遠端執行 `rclone config reconnect`。如果仍然失敗，刪除並重新建立遠端。
- 在 RcloneView 的 **Terminal** 分頁中最多五個步驟，需要把 iPhone 放在手邊。Apple 的設定變更可能需要幾個小時才會生效。
- 這裡的每個步驟都是免費的。排程執行（PLUS）和 RcloneView Email Relay（PLUS）包含在 14 天免費試用中。

:::

你已經為 iCloud Drive 完成了 `rclone config`，2FA 驗證碼也被接受，遠端出現在 RcloneView 中。可是第一次列出檔案就失敗了，顯示 `HTTP error 423 (423 Locked)` 和 `"errorReason":"Missing PCS cookies from the request"`。有些人即使確信進階資料保護已關閉也會遇到它。以下說明這則訊息的含義以及如何排除。

<!-- truncate -->

## "Missing PCS cookies from the request" 是什麼意思

2FA 登入會給 rclone 一個工作階段。讀取 iCloud Drive 檔案還需要來自 Apple 的 PCS Cookie。如果你開啟了進階資料保護（ADP），rclone 會在 2FA 之後要求這些 Cookie，而 Apple 可能要求你先在受信任的裝置上核准。如果 Cookie 一直沒有送達，每個請求都會得到 HTTP 423 "Locked" 的回應。rclone 的文件這樣描述：這個錯誤或 `requestPCS:` 錯誤代表 "the ADP approval flow did not complete successfully"（[rclone: iCloud Drive 疑難排解](https://rclone.org/iclouddrive/#troubleshooting)，截至 2026 年 12 月）。

Apple 方面的說明：開啟 ADP 後，透過 iCloud.com 存取資料預設是關閉的，需要你自行開啟（[Apple: iCloud 資料安全性概覽](https://support.apple.com/en-us/102651)，截至 2026 年 12 月）。

在 RcloneView 中，當你在 Explorer 窗格中開啟 iCloud Drive 遠端時，或者從它讀取資料的工作在 Job History 中以 **Errored** 結束時，就會出現這個錯誤。在 **Terminal** 分頁中執行 `rclone lsd icloud:` 可以看到完整訊息。

請記住，iCloud Drive 在 rclone 中是實驗性後端（Tier 4，[rclone support tiers](https://rclone.org/tiers/)）。當 Apple 變更其服務時，它可能失效或發生變化；而且 RcloneView 沒有為它提供表單：遠端需要用 `rclone config` 建立。

## 原因與解決方法

| 原因 | 如何檢查 | 解決方法 |
|---|---|---|
| **Access iCloud Data on the Web** 已關閉 | iPhone：設定 > [你的名稱]（Apple 帳號）> iCloud | 開啟它（步驟 2） |
| ADP 已開啟，錯過了受信任裝置上的核准 | 設定完成後立即出錯；沒有在 iPhone 或 Mac 上接受核准提示 | 重新連線並核准提示（步驟 3） |
| 遠端保留了過期的 Cookie 或信任權杖 | 已完成步驟 2 和步驟 3，但錯誤依舊 | 刪除並重新建立遠端（步驟 4） |
| Apple 尚未套用已變更的設定 | 你在最近一天內變更了網頁存取或 ADP | 等待，然後重複步驟 3 或步驟 4（步驟 5） |
| 你使用的是舊版 rclone | 在 Terminal 中執行 `rclone version`；**Rclone Connections** 中的舊外部 rclone | 使用內建 rclone，或更新外部 rclone |

關於 ADP 的建議隨時間有所改變。2025 年 1 月，rclone 的作者在論壇上回答說 ADP 不受支援，必須關閉（[rclone 論壇](https://forum.rclone.org/t/rclone-1-69-icloud-issue-http-error-423-missing-pcs-cookies-from-the-request/49494)）。rclone 目前的文件表示，透過核准步驟即可支援 ADP。請先嘗試核准路徑；關閉 ADP 作為備用方案。

## 逐步修正

### 步驟 1 — 確認是 PCS 錯誤

1. 在 RcloneView 中，點選底部的 **Terminal** 分頁。
2. 執行 `rclone listremotes` 查看遠端的正確名稱。
3. 執行 `rclone lsd icloud:`（使用你的遠端名稱）。

現在你應該看到 iCloud Drive 資料夾（無需修正），或者 `423 Locked` / `Missing PCS cookies from the request` 訊息。其他錯誤（例如密碼錯誤）請參閱[修正 iCloud Drive 同步錯誤](https://rcloneview.com/support/blog/fix-icloud-drive-sync-errors-rcloneview)。該分頁本身的用法見 [Terminal 指南](https://rcloneview.com/support/howto/rcloneview-basic/using-terminal-in-rcloneview)。

### 步驟 2 — 開啟 iCloud 資料的網頁存取

1. 在 iPhone 上開啟 **設定**，點一下你的名稱。
2. 點一下 **iCloud**。
3. 開啟 **Access iCloud Data on the Web**。

現在你應該看到開關已開啟。開啟 ADP 時它預設是關閉的，所以即使你從未動過它，也請檢查一下。

### 步驟 3 — 路徑 A：重新連線並在裝置上核准

1. 讓 iPhone（或其他受信任的 Apple 裝置）保持解鎖並放在身邊。
2. 在 Terminal 中執行：

```
rclone config reconnect icloud:
```

3. 當 rclone 詢問 `config_2fa` 時輸入 2FA 驗證碼。如果想透過簡訊取得驗證碼，可以輸入 `sms`。
4. 如果 iPhone 或 Mac 上出現核准提示，請核准。
5. 再次執行 `rclone lsd icloud:`。

現在你應該能看到 iCloud Drive 的最上層資料夾。如果 423 依舊，請前往步驟 4。

### 步驟 4 — 路徑 B：用乾淨的登入重新建立遠端

rclone 的文件指出，過期的驗證狀態可能在重新連線後仍然保留。清除 `cookies` 和 `trust_token` 欄位，或者刪除並重新建立遠端。重新建立比較簡單：

1. 在 **Remote** 分頁上開啟 **Remote Manager**，刪除 iCloud 遠端。iCloud 中的檔案不受影響。
2. 在 Terminal 中執行 `rclone config`，選擇 `n` 新增遠端。
3. 使用與之前**相同的名稱**（例如 `icloud`），這樣已儲存的工作仍能找到它。
4. 在 `Storage>` 處輸入 `iclouddrive`。`service` 保留預設值 `drive`。輸入你的 Apple ID 和一般密碼（rclone 不接受 App 專用密碼）。
5. 輸入 2FA 驗證碼，核准裝置上的任何提示，然後用 `y` 確認。

現在你應該能在 **Remote Manager** 中再次看到該遠端，`rclone lsd icloud:` 也能列出資料夾。[iCloud Drive 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)展示了 `rclone config` 的每個提示。

如果你嘗試用 **New Remote** 來完成，macOS 版 RcloneView（1.7.7）會顯示下面的對話方塊。iCloud Drive 需要改在 Terminal 中設定。

<img src="/support/images/en/captures/macos/new-remote-icloud-drive-mac-dark-01.png" alt="macOS 版 RcloneView 在 New Remote 供應商清單上方顯示的 Add iCloud Drive 對話方塊，提示 iclouddrive 只能透過命令列介面新增，並有 Use CLI instead 和 Cancel 按鈕" class="img-large img-center" />

### 步驟 5 — 路徑 C：給 Apple 一些時間，或關閉 ADP

1. 如果你剛變更了 **Access iCloud Data on the Web** 或 ADP，請等待。rclone 的作者表示，這項變更 "may not take effect immediately"，有時需要幾個小時或一天，並建議清除設定後反覆重新連線，直到正常運作（[論壇回答](https://forum.rclone.org/t/rclone-1-69-icloud-issue-http-error-423-missing-pcs-cookies-from-the-request/49494)）。
2. 如果在 ADP 開啟的情況下路徑 A 和路徑 B 一直失敗，可以在 iPhone 上關閉 ADP（設定 > [你的名稱] > iCloud > **Advanced Data Protection**），然後重複步驟 4。ADP 會為更多 iCloud 資料提供端對端加密（[Apple](https://support.apple.com/en-us/102651)），所以變更之前請先決定是否接受這種取捨。

rclone 論壇上有使用者回報，在 ADP 已關閉且網頁存取已開啟的情況下仍出現同樣的 423（[討論串](https://forum.rclone.org/t/missing-pcs-cookies-from-the-request-even-with-adp-disabled-prior-to-ever-using-rclone/52868)）。這種情況下，剩下可嘗試的就是步驟 4 和步驟 5（乾淨的遠端，然後等待）。

## 確認已修正

1. 在 Terminal 中，`rclone lsd icloud:` 列出資料夾且沒有 423。
2. 在 Explorer 窗格中開啟 iCloud 遠端，開啟兩三個資料夾。
3. 執行之前失敗的工作。開啟 **Job Manager**，點選它旁邊的 **History** 圖示，確認新的執行顯示 **Completed**。

<RvCta title="不必離開應用程式即可重新連線 iCloud Drive" subtitle="RcloneView 在自帶的 Terminal 中執行 rclone config reconnect，並透過 Explorer 和 Job History 立即顯示 iCloud Drive 是否重新回應。" bullets={["執行內建 rclone 的 Terminal", "Job History 將失敗的執行標記為 Errored", "附郵件提醒的排程工作（PLUS）"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 下次如何避免

- **保持網頁存取開啟。** 之後關閉 **Access iCloud Data on the Web** 可能會讓錯誤再次出現。
- **預期每月重新登入一次。** 根據 [rclone 文件](https://rclone.org/iclouddrive/)，iCloud 信任權杖有效期為 30 天（截至 2026 年 12 月）；之後請再次執行 `rclone config reconnect icloud:`。
- **先預覽。** 工作的免費 **Dry run** 會在複製前列出 iCloud 中的檔案，因此登入失效會在正式執行前顯現出來。
- **當天就發現問題。** 透過你自己的 SMTP 伺服器傳送的郵件通知是免費的。RcloneView Email Relay（PLUS — 包含在 14 天免費試用中）無需 SMTP 伺服器即可傳送通知。如果工作透過 Job Scheduling（PLUS）在夜間執行，郵件會在下次執行之前告訴你 iCloud 遠端需要處理。

## 仍未解決？

1. 開啟 Settings → **Embedded Rclone**，開啟 **Enable rclone Logging**。
2. 將 **Log level** 設為 DEBUG，點選 **Restart Embedded Rclone**。
3. 再次執行 `rclone lsd icloud:` 或失敗的工作。
4. 點選 **Open log folder**，然後把記錄檔（移除你的 Apple ID）寄到 rcloneview@bdrive.com，或張貼到 [RcloneView 論壇](https://forum.rcloneview.com)。

## 常見問題

**刪除遠端時我的 iCloud 資料會有風險嗎？** 不會。在 Remote Manager 中刪除遠端只會移除連線設定。

**這也適用於 iCloud Photos 嗎？** 在 RcloneView 中，iCloud Photos 是一個獨立的唯讀 Beta 遠端。本文介紹的是用於 iCloud Drive 的 `iclouddrive` 遠端。

**可以用 App 專用密碼來避免這個問題嗎？** 不可以。rclone 的文件指出，只有一般的 Apple ID 密碼加 2FA 才有效。

## 免費功能與需要 PLUS 的功能

- Terminal 分頁、Remote Manager 和遠端重新連線：免費。
- Dry Run、Job History 和 rclone 記錄：免費。
- 使用你自己的 SMTP 伺服器的郵件通知：免費。RcloneView Email Relay：PLUS。
- Job Scheduling：PLUS。

PLUS 功能包含在 14 天免費試用中。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

iCloud Drive 恢復回應後，繼續你之前開始的任務，例如使用[將 iCloud Drive 遷移到 Google Drive](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview)把檔案複製出來。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源：** [rclone: iCloud Drive](https://rclone.org/iclouddrive/) · [Apple: iCloud 資料安全性概覽](https://support.apple.com/en-us/102651) · [rclone 論壇: HTTP error 423 "Missing PCS cookies from the request"](https://forum.rclone.org/t/rclone-1-69-icloud-issue-http-error-423-missing-pcs-cookies-from-the-request/49494)

---

**相關指南：**

- [iCloud Drive（使用 CLI 連接）](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)
- [在 RcloneView 中使用 Terminal](https://rcloneview.com/support/howto/rcloneview-basic/using-terminal-in-rcloneview)
- [將 iCloud Drive 遷移到 Google Drive](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview)
- [郵件 SMTP 工作通知](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [傳輸前用 Dry Run 預覽同步](https://rcloneview.com/support/blog/dry-run-preview-sync-before-transfer-rcloneview)

<CloudSupportGrid />
