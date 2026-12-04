---
slug: move-rclone-remotes-to-a-new-pc-import-export-rcloneview
title: "把 rclone 遠端搬到新電腦：匯入 / 匯出遠端 — 逐步教學"
authors:
  - robin
description: "用 RcloneView 的匯入 / 匯出遠端功能把 rclone 遠端搬到新電腦：讀取 rclone.conf、處理名稱衝突，只在需要的地方重新登入。"
keywords:
  - 把 rclone 遠端搬到新電腦
  - rclone 匯入匯出遠端
  - 將 rclone 設定搬到另一台機器
  - 把 rclone.conf 複製到新電腦
  - RcloneView Import remotes from a file
  - 新筆電 rclone 遠端 Google Drive OneDrive S3
  - 不含密碼與權杖匯出 rclone 遠端
  - rclone 設定檔位置
  - empty token found rclone config reconnect
  - RcloneView Remote Manager 匯入
tags:
  - RcloneView
  - rclone
  - migration
  - feature
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 把 rclone 遠端搬到新電腦：匯入 / 匯出遠端 — 逐步教學

:::tip[快速解答]

- 從舊機器取得 `rclone.conf`（從 RcloneView 匯出，或複製 rclone CLI 使用的檔案），然後在新電腦上開啟 **Remote Manager** 並選擇 **Import remotes from a file…**。
- 共四個步驟，新電腦上不需要終端機。需要 RcloneView 1.7 或更新版本，並能存取舊機器上的檔案。
- 匯入與匯出屬於 Remote Import & Export（PLUS，有自己的 7 天試用）。**Undo a recent import** 與 **Where are my remotes saved?** 免費。

:::

你多年來一直在命令列使用 rclone：一個使用自建用戶端 ID 的 Google Drive 遠端、一個工作用的 OneDrive 遠端、一個存放封存資料的 Amazon S3 儲存貯體。現在桌上多了一台新電腦，你不想把 `rclone config` 再走三遍，也不想之後才發現複製過來的檔案造成 "empty token found"。本指南一次搬移所有遠端，並準確指出哪裡仍需要登入。

<!-- truncate -->

## 新功能

Windows、macOS 與 Linux 上的 RcloneView 1.7 或更新版本新增了 Remote Import & Export（PLUS — 包含在 14 天免費試用中，FREE 版也有自己的 7 天試用）：在 **Remote Manager** 中新增一個工具提示為 "Back up or restore remotes" 的選單。它可以讀取任何 rclone 設定檔，與你已有的遠端比較，並讓你逐一決定如何處理。它也能把遠端寫出到檔案，並可選擇不包含密碼與權杖。由於 RcloneView 使用與 rclone CLI 相同的 `rclone.conf` 格式，只用 CLI 的機器上的檔案也能像從 RcloneView 匯出的檔案一樣匯入。

## 開始之前

- 新電腦上已安裝 RcloneView 1.7 或更新版本（[下載頁面](https://rcloneview.com/src/download.html)）。
- 能存取舊機器，或在 USB 隨身碟或可存取的資料夾中有其 `rclone.conf` 的副本。
- 新電腦連線的是 **Embedded Rclone**（預設）。RcloneView 連線到外部 rclone 時無法使用匯入。
- 如果舊設定使用設定密碼加密，需要先移除該密碼（見步驟 1）。
- 大約十分鐘，另外每個你選擇重新授權的 OAuth 遠端需要一次瀏覽器登入。

## 步驟 1 — 從舊機器取得 rclone.conf

選擇符合舊機器的路徑。

**路徑 A — 舊機器執行 RcloneView 1.7 或更新版本**

1. 開啟 **Remote** 分頁並點選 **Remote Manager**。
2. 點選工具提示為 "Back up or restore remotes" 的選單按鈕，選擇 **Export remotes to a file…**。
3. 決定是否開啟 **Leave out passwords and tokens**。開啟後對話方塊會把檔案標為 "Safe to share"，但在新電腦上每個 OAuth 遠端都需要重新登入。關閉時檔案包含可用的權杖，因此請像對待密碼一樣對待它，搬移完成後刪除。
4. 把檔案儲存到新電腦可以讀取的位置。

現在你應該能在所選資料夾中看到匯出的檔案。

<img src="/support/images/en/captures/windows/remote-import-export-win-dark-01.png" alt="Windows 上的 RcloneView：Remote Manager 上方的 Export remotes 視窗，Leave out passwords and tokens 已開啟並標為 Safe to share" class="img-large img-center" />

**路徑 B — 舊機器只有 rclone CLI**

1. 在舊機器上執行 `rclone config file`。如 [rclone 文件](https://rclone.org/docs/#config-string)所述，它會輸出設定檔的位置。
2. 把該 `rclone.conf` 複製到 USB 隨身碟或共用資料夾。
3. 如果設定有設定密碼（rclone 每次執行指令前都會詢問），先在 `rclone config` 中透過 `s) Set configuration password` 移除它，然後重新複製。RcloneView 不會匯入加密的設定檔。

現在你應該有一個純文字 `rclone.conf`，以 `[gdrive]` 和 `type = drive` 這樣的行開頭。

## 步驟 2 — 在新電腦上開啟匯入

1. 在新電腦的 RcloneView 中開啟 **Remote** 分頁並點選 **Remote Manager**。
2. 點選工具提示為 "Back up or restore remotes" 的選單按鈕。
3. 選擇 **Import remotes from a file…**，並選取步驟 1 的 `rclone.conf`。

現在你應該看到一份清單，把檔案中的每個遠端分為新增、相同或 "Same name, different settings"。

## 步驟 3 — 處理名稱衝突

全新的電腦上所有遠端都顯示為新增，無需做決定。如果你已經手動新增過一兩個遠端，有些名稱會衝突。

1. 對每個標為 "Same name, different settings" 的遠端，點選 **See what's different**。差異檢視會隱藏機密資訊，因此在共用螢幕上檢視也很安全。
2. 從三個選項中選擇一個：
   - **Keep mine** — 保留這台電腦上的遠端不變。
   - **Use imported** — 以檔案中的版本取代它。
   - **Keep both** — 保留你的遠端，並在旁邊新增匯入的遠端。
3. 確認匯入。

現在你應該在 **Remote Manager** 中看到匯入的遠端以卡片形式顯示，可以在檔案總管窗格中開啟。

## 步驟 4 — 在權杖被排除的地方重新登入

憑證隨檔案一起匯入的遠端可以直接開啟。其餘的：

1. 在 **Remote Manager** 中，點選 Google Drive 或 OneDrive 卡片上的 **Edit**。
2. 重新驗證遠端，並完成該帳戶的瀏覽器登入。對於 Google Drive，請保留檔案帶來的 `client_id` 與 `client_secret`，以便繼續使用自建用戶端 ID。如果遠端沒有用戶端 ID，RcloneView 會顯示附有 **How to create your own client ID** 連結的提示。
3. 對於 Amazon S3，檢查 **Access Key ID** 與 **Secret Access Key** 欄位，填入空白的值。

現在你應該能開啟每個遠端並列出其資料夾。

## 確認是否成功

- 在檔案總管窗格中開啟每個遠端。看得到資料夾清單就表示憑證有效。
- 不確定 RcloneView 使用的是哪個檔案？同一選單中的 **Where are my remotes saved?**（免費）會顯示並複製 `rclone.conf` 的路徑。
- 匯入了錯誤的檔案？**Undo a recent import**（免費）會還原 RcloneView 在匯入前保存在安全儲存區中的快照。

<RvCta title="一次匯入搬移所有遠端" subtitle="RcloneView 讀取你已有的 rclone.conf，顯示差異，並讓你不必回答 rclone config 提示即可逐一保留、取代或複製遠端。" bullets={["Import remotes from a file (PLUS)", "Undo a recent import 免費", "與 rclone CLI 相同的 rclone.conf"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 更進一步

遠端只是設定的一半。已儲存的工作另外存放，接下來搬移它們。在 **Job Manager** 中，舊機器上的 **Export** 會把工作儲存為 `rclone_jobs_~.json` 檔案，新電腦上的 **Import** 會載入它們。這屬於 Job Import & Export（PLUS，同樣有 7 天試用；1.7 之前免費）。如果遠端名稱維持不變，匯入的工作會指向正確的遠端。

## 失敗時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| 匯入拒絕該檔案 | 設定使用設定密碼加密 | 在舊機器上移除密碼，重新複製。參見[解決 rclone 設定密碼錯誤](https://rcloneview.com/support/blog/fix-rclone-config-password-errors-rcloneview) |
| 選單中無法使用匯入 | RcloneView 連線到了外部 rclone | 在 **Settings** > **Rclone Connections** 中切換回 Embedded Rclone |
| `empty token found - please run "rclone config reconnect gdrive:"` | 權杖被排除在檔案之外，或從未寫入 | 點選遠端上的 **Edit** 並重新登入（步驟 4） |
| 舊遠端的 Google 登入失敗 | 遠端使用了舊的或已刪除的用戶端 ID | 建立新的用戶端 ID：[逐步教學](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview) |
| 匯入的遠端取代了你想保留的遠端 | 衝突時選擇了 **Use imported** | 執行 **Undo a recent import**，再次匯入並選擇 **Keep both** |

## 常見問題

**能不能直接把 rclone.conf 複製到位？** 可以。rclone 論壇的回答正是如此：安裝 rclone，執行 `rclone config file`，把舊檔案放到該路徑（[討論串](https://forum.rclone.org/t/how-to-move-rclone-to-a-new-pc-the-remote-drive-isnt-changing/34244)）。匯入補上了直接複製所缺少的：與現有遠端的差異比對、逐一遠端的選擇以及復原。

**複製過來的權杖會一直有效嗎？** 不一定。rclone 論壇上有使用者[回報](https://forum.rclone.org/t/move-rclone-config-to-another-machine/33472)複製的 Google Drive 遠端在新機器上無法使用，建議的解決方法是 `rclone config reconnect`。如果搬移後某個遠端失敗，請從 **Edit** 重新登入。

## 哪些免費，哪些需要 PLUS

- Import remotes from a file / Export remotes to a file：PLUS（Remote Import & Export，7 天試用）。
- Undo a recent import 與 Where are my remotes saved?：免費。
- Remote Manager、Edit Remote 與瀏覽遠端：免費。
- Job Import & Export：PLUS（7 天試用）。
- Send to Mobile：免費。

PLUS 功能包含在 14 天免費試用中。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

遠端就位後，請備份新的設定本身：[備份、還原與搬移 RcloneView 設定](https://rcloneview.com/support/blog/config-backup-restore-migrate-rcloneview)介紹如何為下一次搬移保留副本。

你的手機也可以使用相同的遠端：**Remote** 分頁中的 **Send to Mobile** 透過 QR 碼把它們傳給 RcloneView Mobile，免費 App 可讓你瀏覽並在 68 個雲端之間傳輸，PLUS 增加串流、同步、照片備份與釋放空間。可在 [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) 或 [App Store](https://apps.apple.com/app/id6773249753) 取得，並查看 [RcloneView Mobile 能做什麼](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 與 Linux 上免費。

**來源：** [rclone：設定檔位置](https://rclone.org/docs/#config-string) · [rclone 論壇：Move rclone config to another machine](https://forum.rclone.org/t/move-rclone-config-to-another-machine/33472) · [rclone 論壇：How to move rclone to a new PC](https://forum.rclone.org/t/how-to-move-rclone-to-a-new-pc-the-remote-drive-isnt-changing/34244)

---

**相關指南：**

- [在 RcloneView 中新增與管理遠端儲存](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [使用加密的 Rclone 設定檔](https://rcloneview.com/support/tutorials/use-encrypted-rclone-config)
- [備份、還原與搬移 RcloneView 設定 — 完整指南](https://rcloneview.com/support/blog/config-backup-restore-migrate-rcloneview)
- [為 rclone 建立自己的 Google Drive 用戶端 ID — 逐步教學（2026）](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)

<CloudSupportGrid />
