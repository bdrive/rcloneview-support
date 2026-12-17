---
slug: onedrive-config-403-forbidden-failed-to-query-drives-rcloneview
title: "新增帳戶時 OneDrive 出現 \"403 Forbidden\" / \"Failed to query available drives\" — 補上缺少的磁碟機 ID"
authors:
  - jay
description: "解決在 RcloneView 或 rclone 中新增個人 OneDrive 帳戶時的 \"403 Forbidden\" / \"Failed to query available drives\"：加入 drive_id 和 drive_type。"
keywords:
  - '新增帳戶時 OneDrive "403 Forbidden" / "Failed to query available drives"'
  - rclone onedrive Failed to query available drives 403
  - rclone config onedrive 403 Forbidden 個人帳戶
  - OneDrive me/drives accessDenied rclone
  - rclone onedrive drive_id drive_type personal
  - 用 Graph Explorer 查詢 OneDrive 磁碟機 ID
  - OneDrive Database Is Read Only serviceReadOnly rclone
  - RcloneView 新增 OneDrive 遠端錯誤
  - 更新 RcloneView 內建 rclone
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - rclone
  - microsoft-365
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 新增帳戶時 OneDrive 出現 "403 Forbidden" / "Failed to query available drives" — 補上缺少的磁碟機 ID

:::tip[快速解答]

- 登入已經成功，失敗的是登入之後的那一步。rclone 向 Microsoft 要求你的磁碟機清單，Microsoft 對部分個人帳戶回傳 403，於是遠端沒有儲存 `drive_id`。
- 解決：在 Microsoft Graph Explorer 中查詢一次磁碟機 ID，然後在遠端中加入兩行（`drive_id`、`drive_type = personal`）。大約 10 分鐘，不需要回答 rclone 的提示。更新內建 rclone 是可以嘗試的第二個方法。
- 新增和編輯遠端、瀏覽以及手動執行的 Copy 工作都是免費的。之後排程執行備份則需要 Job Scheduling（PLUS）。

:::

你用 OneDrive 存放個人檔案，其他內容都放在公司帳戶，並希望把兩者放在同一個視窗，不必下載就能在兩者之間移動檔案。你新增個人 OneDrive，Microsoft 登入頁面顯示已完成，但遠端設定卻停在 `Failed to query available drives: HTTP error 403 (403 Forbidden)`。你的檔案沒問題，密碼也沒問題。只是有一個 API 呼叫被拒絕了，而這可以繞過。

<!-- truncate -->

## "Failed to query available drives" 是什麼意思

新增 OneDrive 遠端時，rclone 會執行兩個階段。首先在瀏覽器中開啟 Microsoft 的 OAuth 登入，並儲存取得的權杖。接著呼叫 Microsoft Graph 列出你的帳戶可存取的磁碟機（`/me/drives`），以便將正確的 `drive_id` 和 `drive_type` 存入遠端。403 來自這第二次呼叫。

2026 年 8 月，rclone 論壇上有多位使用者在建立 OneDrive **personal** 遠端時[回報了這個錯誤](https://forum.rclone.org/t/onedrive-config-403-forbidden/54161)，而 OneDrive for Business 遠端仍可正常運作。另一位使用者[回報了相同的 403](https://forum.rclone.org/t/onedrive-wizard-fails-to-fetch-me-drives-for-some-accounts/54170)，回應內容為 `"message":"Database Is Read Only"` 和 `"code":"serviceReadOnly"`，並發現在 Graph Explorer 中 `/me/drives` 失敗，而 `/me/drive`（你自己的磁碟機）可以使用。rclone 維護者寫道，似乎是 Microsoft 變更了某些東西。該討論串中已合併對 rclone OneDrive 設定流程的修改。

同一討論串中有使用者回報，失敗的設定仍會留下帶有有效權杖的遠端，手動加入 `drive_id` 和 `drive_type = personal` 後即可正常使用。下面的解決方法就是這個。

完整訊息通常如下：

```
Failed to query available drives: HTTP error 403 (403 Forbidden) returned body: "{"error":{"code":"accessDenied","message":"Access denied", ...}}"
```

## 原因與解決

| 原因 | 如何檢查 | 解決 |
|---|---|---|
| Microsoft 拒絕回傳你個人帳戶的磁碟機清單（`/me/drives`） | 瀏覽器登入成功後立即出現錯誤；在 onedrive.com 上帳戶可以正常開啟 | 在遠端中加入 `drive_id` 和 `drive_type`（步驟 2–4） |
| 同樣的拒絕，回報為 `Database Is Read Only` / `serviceReadOnly` | 403 回應內容包含 `serviceReadOnly` | 相同解決方法：`/me/drive` 的磁碟機 ID 可以使用 |
| 設定在儲存任何內容之前就停止 | Remote Manager 中沒有你輸入的遠端名稱的卡片 | 更新內建 rclone 並重新新增遠端（步驟 5） |
| 你以為使用自己的用戶端 ID 會有幫助 | 你在 **Show advanced options** 下輸入了 `client_id`，仍出現 403 | 有論壇使用者回報使用自己的用戶端 ID 也出現相同的 403。請改用磁碟機 ID 方法 |

## 逐步解決

### 步驟 1 — 新增遠端並確認失敗位置

1. 在 RcloneView 中開啟 **Remote** 分頁，按一下 **+ New Remote**，然後選擇 **Microsoft OneDrive**（請參閱 [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)）。
2. 輸入 **Remote name**，例如 `Personal OneDrive`。進階欄位保持空白。

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-01.png" alt="Add Microsoft OneDrive 表單，包含遠端名稱欄位、Launch CLI Terminal、Show advanced options 以及 Cancel 與 Add Remote 按鈕" class="img-large img-center" />

3. 按一下 **Add Remote**，並在瀏覽器中以你的 Microsoft 帳戶登入。

現在，在瀏覽器顯示登入完成後，你應該會看到 403 訊息。如果瀏覽器本身顯示錯誤，則本文不適用；請參閱 FAQ。

### 步驟 2 — 檢查遠端是否已儲存

1. 開啟 **Remote** 分頁，按一下 **Remote Manager**。
2. 尋找具有你輸入名稱的卡片。
3. 選用：在視窗底部的 **Terminal** 分頁中檢查：

```
rclone listremotes
rclone config show "Personal OneDrive"
```

現在你應該看到該遠端有 `type = onedrive` 和 `token` 行，但沒有 `drive_id`。如果遠端不存在，請前往步驟 5。

### 步驟 3 — 在 Graph Explorer 中查詢磁碟機 ID

1. 開啟 Microsoft [Graph Explorer](https://developer.microsoft.com/en-us/graph/graph-explorer)，以同一個個人 Microsoft 帳戶登入。
2. 將要求設為 `GET`，URL 設為：

```
https://graph.microsoft.com/v1.0/me/drive
```

3. 按一下 **Run query**。如果 Graph Explorer 要求讀取檔案的權限，請同意後再執行一次。
4. 複製回應中的 `id` 值，並記下 `driveType` 值。截至 2026 年 12 月，Microsoft 的 [Get Drive](https://learn.microsoft.com/en-us/graph/api/drive-get?view=graph-rest-1.0) 參考文件將 `/me/drive` 說明為回傳已登入使用者 OneDrive 的呼叫。

現在你應該取得類似 `"id": "a1b2c3d4e5f6a7b8"` 和 `"driveType": "personal"` 的值。

### 步驟 4 — 在遠端中加入 drive_id 和 drive_type

`drive_id` 和 `drive_type` 是 rclone 的 OneDrive 選項（[rclone 文件](https://rclone.org/onedrive/)：`drive_type` 為 `personal`、`business` 或 `documentLibrary`）。論壇使用者是直接將它們加入 `rclone.conf`。

1. 在 **Remote Manager** 中，開啟工具提示為 "Back up or restore remotes" 的選單，選擇 **Where are my remotes saved?**。它會顯示 `rclone.conf` 的路徑並可複製。
2. 結束 RcloneView，避免編輯時有程式寫入該檔案。
3. 以文字編輯器（純文字模式的 TextEdit、記事本或任何程式碼編輯器）開啟 `rclone.conf`，找到你的遠端區段，在其下方加入兩行：

```
[Personal OneDrive]
type = onedrive
token = {...leave as it is...}
drive_id = a1b2c3d4e5f6a7b8
drive_type = personal
```

4. 儲存檔案並重新啟動 RcloneView。

現在你應該看到該遠端在 Explorer 窗格中開啟並顯示 OneDrive 資料夾，路徑列（breadcrumb）會顯示磁碟機的可用空間。

### 步驟 5 — 方法 B：更新內建 rclone 並重新新增遠端

在沒有儲存任何遠端，或你不想編輯檔案時使用。

1. 在視窗底部的頁尾查看 rclone 版本。
2. 在 **Settings** 分頁中按一下 **Rclone Connections**，然後按一下 **Embedded Rclone** 旁的 **Self Update**（請參閱 [在 RcloneView 中管理 Rclone Connections](https://rcloneview.com/support/howto/rcloneview-basic/connection-manager)）。**Update Embedded Rclone** 對話方塊會顯示 **Latest stable version** 和 **Latest beta version**。按一下 **Install Stable \{version\}**。
3. 重複步驟 1。

現在設定要不是正常完成，就是仍出現相同的 403。較新的 rclone 不一定會改變你帳戶的結果，因此請將其視為可嘗試的選項之一，而非保證有效的解決方法。如果仍出現 403，請使用步驟 3 和 4。在 Linux 上，RcloneView 無法更新隨附的 rclone，只能更新你自己擁有的 rclone 執行檔。

## 確認已解決

1. 瀏覽 OneDrive 遠端中的幾個資料夾，包括一個檔案很多的資料夾。
2. 在第二個窗格中開啟公司遠端。在 **Home** 分頁中按一下 **Copy**，選擇公司帳戶上的一個測試資料夾作為來源，個人 OneDrive 上的一個資料夾作為目的地，然後執行 **Dry run**。預覽會列出將要複製的內容；按一下 **Run**。
3. 查看 **Transfer** 分頁。工作完成後，**Completed at** 欄會顯示結束時間。

<RvCta title="修好遠端一次，就能在帳戶之間複製" subtitle="RcloneView 將個人與公司 OneDrive 並排顯示，不必先下載到電腦即可在兩者之間複製。" bullets={["與 rclone CLI 使用相同的 rclone.conf", "每次複製前以 Dry run 預覽", "以 Job Scheduling（PLUS）每晚執行"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 避免再次發生

- **保留一份可用遠端的副本。** 使用 **Export remotes to a file…** 匯出，它屬於 Remote Import & Export（PLUS — 包含在 14 天免費試用中；此功能另有 7 天試用）。只有在打算分享檔案時才開啟 **Leave out passwords and tokens**。日後在另一台電腦新增遠端時，匯入該檔案即可，不必重新設定。
- **複製前先預覽。** Dry run 是免費的；每次變更工作的來源或目的地時都使用它。
- **排程執行。** Job Scheduling（PLUS）可在工作對話方塊的 **Scheduling** 步驟中設定每天執行複製。請參閱 [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)。

## 仍無法解決？

收集記錄：**Settings** > **Embedded Rclone** > 開啟 **Enable rclone Logging**，將 **Log level** 設為 `DEBUG`，按一下 **Restart Embedded Rclone**，重新新增遠端，然後使用 **Open log folder** 找到檔案。在 [RcloneView 論壇](https://forum.rcloneview.com)張貼前，請移除權杖與 ID。

## FAQ

**OneDrive for Business 也會有這個問題嗎？** 論壇測試者在個人遠端失敗時仍可建立 Business 遠端。Business 帳戶有其自己的錯誤；請參閱相關指南中的 "Need admin approval" 文章。

**編輯 rclone.conf 會影響我的檔案嗎？** 不會。該檔案只儲存連線資訊，不會動到你的 OneDrive 內容。

**瀏覽器顯示錯誤，從未出現登入完成。** 那麼失敗的是權杖步驟，而非磁碟機查詢。請先檢查帳戶，再參閱 [invalid_grant 指南](https://rcloneview.com/support/blog/onedrive-invalid-grant-aadsts-token-revoked-fix-rcloneview)。

## 哪些免費，哪些需要 PLUS

- New Remote、Remote Manager、**Where are my remotes saved?** 與 Terminal：免費。
- 手動執行的 Copy 與 Sync 工作、Dry run、Job History：免費。
- Job Scheduling：PLUS。
- Remote Import & Export：PLUS（FREE 版有 7 天試用）。
- PLUS 功能包含在 14 天免費試用中。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

兩個帳戶都連線後，就可以在兩者之間移動檔案：[要離職了？將公司 OneDrive 檔案複製到個人 OneDrive](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview) 會帶你完成這項工作。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源：** [rclone 論壇：OneDrive config 403 Forbidden](https://forum.rclone.org/t/onedrive-config-403-forbidden/54161) · [rclone 論壇：OneDrive wizard fails to fetch me/drives](https://forum.rclone.org/t/onedrive-wizard-fails-to-fetch-me-drives-for-some-accounts/54170) · [rclone OneDrive 文件](https://rclone.org/onedrive/) · [Microsoft Graph：Get Drive](https://learn.microsoft.com/en-us/graph/api/drive-get?view=graph-rest-1.0)

---

**相關指南：**

- [在 RcloneView 中新增與管理遠端儲存](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [要離職了？將公司 OneDrive 檔案複製到個人 OneDrive](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview)
- [連線 OneDrive for Business 時出現 "Need admin approval" — 以管理員同意或自建應用程式解決](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)
- [將 rclone 遠端搬到新電腦：匯入 / 匯出遠端](https://rcloneview.com/support/blog/move-rclone-remotes-to-a-new-pc-import-export-rcloneview)

<CloudSupportGrid />
