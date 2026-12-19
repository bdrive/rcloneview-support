---
slug: icloud-drive-on-windows-or-linux-copy-files-out-rcloneview
title: "在 Windows 或 Linux 上 iCloud 儲存空間已滿？把 iCloud Drive 檔案複製到另一個雲端 — OneDrive 或 Google Drive"
authors:
  - morgan
description: "iCloud 儲存空間已滿，而你用的是 Windows 或 Linux？用 RcloneView 把 iCloud Drive 檔案複製到 OneDrive 或 Google Drive，核對後再釋放 iCloud 空間。"
keywords:
  - 在 Windows 或 Linux 上 iCloud 儲存空間已滿 把 iCloud Drive 檔案複製到另一個雲端
  - 把 iCloud Drive 複製到 OneDrive
  - 把 iCloud Drive 複製到 Google Drive
  - 在 Linux 上使用 iCloud Drive
  - 不裝 Windows 版 iCloud 在 Windows 上使用 iCloud Drive
  - rclone iclouddrive 遠端
  - 不額外購買也能釋放 iCloud 空間
  - 把檔案移出 iCloud Drive
  - iCloud Drive rclone 2FA 設定
tags:
  - RcloneView
  - cloud-migration
  - onedrive
  - google-drive
  - windows
  - linux
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 在 Windows 或 Linux 上 iCloud 儲存空間已滿？把 iCloud Drive 檔案複製到另一個雲端 — OneDrive 或 Google Drive

:::tip[快速解答]

- 在 RcloneView 的 **Terminal** 分頁中連接一次 iCloud Drive（Apple ID 密碼 + 2FA 驗證碼），透過瀏覽器登入新增 OneDrive 或 Google Drive，然後執行一個從 iCloud Drive 到新雲端的 **Copy** 工作。
- 共七個步驟，設定約 15 分鐘，另加複製本身的時間。需要把 iPhone 放在身邊接收 2FA 驗證碼；rclone 的 iCloud Drive 後端屬於實驗性。
- 連接雲端、Copy、Dry Run、Folder Compare 和 Job History 都是免費的。每週自動重新執行複製需要 Job Scheduling（PLUS），包含在 14 天免費試用中。

:::

你的 iPhone 提示 iCloud 儲存空間已滿。你在 OneDrive 或 Google Drive 中已經有空間，不想購買更大的 iCloud 方案。但你的電腦執行的是 Windows 或 Linux，無法在 iCloud Drive 和其他雲端之間拖放。本指南介紹如何從這台電腦移動檔案，並在刪除 iCloud 中的任何內容之前進行核對。

<!-- truncate -->

## 開始之前

- **你的 Apple ID 密碼，以及一台已登入該 ID 的 iPhone、iPad 或 Mac。** rclone 使用一般的 Apple ID 密碼加 2FA 驗證碼登入，不接受 App 專用密碼（[rclone iCloud Drive 文件](https://rclone.org/iclouddrive/)，截至 2026 年 12 月）。
- **開啟 "Access iCloud Data on the Web"。** 在 iPhone 上開啟 設定 > [你的名稱]（Apple 帳號）> iCloud，勾選 **Access iCloud Data on the Web**。如果你使用了進階資料保護，請閱讀步驟 2 中的說明。
- **一個有足夠可用空間的 OneDrive 或 Google Drive 帳號**，用來存放要移動的內容。
- Windows（x64）或 Linux（x86_64 或 ARM64）上的 **RcloneView 1.7 或更新版本**。在 Linux 上，RcloneView 需要桌面工作階段（X11 或 Wayland）和 GTK+ 3。
- **清楚要移動什麼。** 在我們的範例中，一個家庭的 `Scans` 和 `Kids School` 資料夾佔用了 200 GB 方案中的 140 GB，它們將被移到 OneDrive。

:::caution iCloud Drive 是實驗性的 rclone 後端
rclone 將 iCloud Drive 列為 Tier 4 "experimental"（[rclone support tiers](https://rclone.org/tiers/)，截至 2026 年 12 月）：當 Apple 變更其服務時，它可能失效或發生變化。刪除任何內容之前請先核對副本（步驟 7）。此後端需要 rclone v1.69 或更新版本；RcloneView 內建的版本更新。
:::

## 步驟 1 — 開啟 Terminal 分頁

Apple 登入在設定過程中會要求輸入 2FA 驗證碼，所以 iCloud Drive 遠端是用 `rclone config` 建立的，而不是透過表單（[iCloud Drive 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)）。RcloneView 的內建 Terminal 可以執行它，無需另外安裝 rclone。

1. 啟動 RcloneView。
2. 點選視窗底部的 **Terminal** 分頁。

現在你應該能在 RcloneView 中看到命令提示字元。輸入 `rclone` 和一個空格，會列出可用的命令。

<img src="/support/images/en/howto/rcloneview-basic/terminal/terminal-bottom.png" alt="底部面板中選取 Terminal 分頁的 RcloneView 視窗" class="img-large img-center" />

## 步驟 2 — 建立 iCloud Drive 遠端

1. 在 Terminal 中輸入 `rclone config` 並按 Enter。
2. 輸入 `n` 選擇 **New remote**，並取一個簡短的名稱，例如 `icloud`。
3. 在 `Storage>` 處輸入 `iclouddrive`。
4. 如果 rclone 詢問 `service`，按 Enter 保留預設值 `drive`（iCloud Drive）。
5. 在 `apple_id>` 處輸入你的 Apple ID 電子郵件。選擇 `y` 自行輸入密碼，並輸入兩次。
6. 在 `Edit advanced config?` 處回答 `n`。
7. 在 `config_2fa>` 處輸入 iPhone 上顯示的六位數驗證碼。也可以輸入 `sms` 透過簡訊取得驗證碼。
8. 用 `y` 確認，然後用 `q` 離開選單。

```
rclone config
n                 # New remote
name> icloud
Storage> iclouddrive
apple_id> you@icloud.com
config_2fa> 123456
```

立即檢查：

```
rclone lsd icloud:
```

現在你應該能看到 iCloud Drive 最上層資料夾的清單。

**開啟了進階資料保護（ADP）？** rclone 的文件表示支援 ADP，但在 2FA 步驟之後，Apple 可能會要求你在受信任的裝置上核准登入。請核准。如果 `rclone lsd` 出現 "Missing PCS cookies from the request" 錯誤，表示核准未完成：開啟 **Access iCloud Data on the Web**，核准提示，然後執行 `rclone config reconnect icloud:`。

## 步驟 3 — 在 RcloneView 中檢查遠端

1. 在 **Remote** 分頁上，點選 **Remote Manager**。
2. 在清單中找到 `icloud` 遠端。

現在你應該能看到它和其他遠端排在一起。像其他雲端一樣在 Explorer 窗格中開啟它，瀏覽一兩個資料夾。

<img src="/support/images/en/howto/Remote Storage Connection Settings/Connect using CLI/add-icloud-verify-step2.png" alt="RcloneView Remote Manager 中列出了用 rclone config 建立的 iCloud Drive 遠端" class="img-large img-center" />

## 步驟 4 — 新增 OneDrive 或 Google Drive

1. 點選 **+ New Remote**。
2. 在 **Provider** 分頁中，選擇 **Microsoft OneDrive** 或 **Google Drive**。
3. 輸入名稱（例如 `onedrive`），略過 **Options**，點選 **Save**。
4. 在開啟的瀏覽器視窗中登入帳號並允許存取。

現在你應該能在 Explorer 窗格中看到新遠端的資料夾。完整流程請參閱[自動登入（OneDrive、Box …）](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)。

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-01.png" alt="Windows 上的 RcloneView New Remote 對話方塊，列出雲端儲存供應商以及 all、personal、s3_compatible、servers、virtual 和 business 分類分頁" class="img-large img-center" />

對於 Google Drive，當遠端使用 rclone 的共用用戶端 ID 時，RcloneView 會顯示提示。如果要大量搬移，請先依照[使用你自己的 Google Drive 用戶端 ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)操作。

## 步驟 5 — 設定 Copy 工作，而不是 Sync

這次搬移請使用 **Copy**。Copy 只會向目的地新增檔案。單向 Sync 會讓目的地與來源保持一致，因此會刪除 iCloud 中不存在的目的地檔案。

**Sync** 對話方塊在第一步就會對此發出警告：

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Windows 上 RcloneView 的 Sync 對話方塊位於 Configure Storage 步驟，來源為 Google Drive，目的地為 MEGA 別名，並顯示同步可能刪除目的地資料夾中現有資料的警告" class="img-large img-center" />

1. 在左側 Explorer 窗格中開啟 `icloud:`，在右側窗格中開啟目的地資料夾（例如 `onedrive:iCloud-Archive`）。
2. 在 **Home** 分頁上點選 **Copy**。
3. 在 **Configure Storage** 中檢查來源和目的地資料夾，並輸入 **Job Name**，例如 `icloud-to-onedrive`（僅限字母、數字、`-` 和 `_`）。
4. 還想在 Google Drive 中保留第二份副本？點選 **Add Destination** 並選擇一個 Google Drive 資料夾。這種 1:N 複製是免費的。
5. **Advanced Settings** 保持預設。在 **Filtering Settings** 中，如果大型影片檔案要放到別處，可以用 **Max file size** 略過它們。

現在你應該能在 **Configure Storage** 步驟中看到兩個資料夾都已填好。

## 步驟 6 — 先用 Dry Run 預覽，再執行

1. 點選 **Dry run**。RcloneView 會列出將要複製的內容，但不移動任何檔案。
2. 點選 **See details** 查看清單：資料夾是否正確，有沒有意外的內容。
3. 在預覽中點選 **Run**。它會完全依照你預覽的工作執行。
4. 如果之後想在 **Job Manager** 中再次執行，請點選 **Save to Jobs**。

現在你應該能在底部的 **Transfer** 分頁中看到複製進度。每個檔案都會經過你的電腦，所以在工作結束前請讓電腦保持喚醒並連線。

<RvCta title="從 Windows 電腦移出 iCloud Drive 檔案" subtitle="RcloneView 在自帶的 Terminal 中完成 iCloud Drive 登入，然後在視窗中複製、預覽和核對檔案，無需 rclone 命令。" bullets={["用於 rclone config 的內建 Terminal", "複製前的 Dry Run 預覽", "用 Job Scheduling（PLUS）每週重新執行"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 步驟 7 — 檢查是否成功

在三項檢查全部通過之前，不要刪除 iCloud 中的任何內容。

1. **Job History**：開啟 **Job Manager**，點選 `icloud-to-onedrive` 旁邊的 **History** 圖示，確認該次執行的 **Status** 為 **Completed**，且 **Files** 數量看起來正確。
2. **Folder Compare**：在左側開啟 `icloud:Scans`，在右側開啟 `onedrive:iCloud-Archive/Scans`，然後在 **Home** 分頁上點選 **Compare**。開啟 **Show left-only files** 和 **Show different files**。清單為空表示全部已到達。如果出現檔案，選取它們並點選 **Copy →**。
3. **抽查**：在 OneDrive 網頁版中開啟幾個檔案，尤其是大型 PDF 和最新的檔案。

然後釋放空間：在 iPhone（「檔案」App）或 iCloud.com 上從 iCloud Drive 刪除已移走的資料夾。

## 更進一步

新檔案會不斷從 iPhone 進入 iCloud Drive。在已儲存工作的 **Scheduling** 步驟中開啟 Job Scheduling（PLUS — 包含在 14 天免費試用中）：使用 **Simple** 模式並選擇 **Every week**，會重新執行 Copy，只複製新增或變更的檔案。屆時 RcloneView 必須處於開啟狀態。如果想在沒有 SMTP 伺服器的情況下每次執行後收到郵件，請加入 RcloneView Email Relay（PLUS）；使用你自己的 SMTP 伺服器時，郵件通知是免費的。

## 失敗時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| `Missing PCS cookies from the request` (HTTP 423) | 進階資料保護的核准未完成，或網頁存取已關閉 | 開啟 **Access iCloud Data on the Web**，在 iPhone 上核准提示，執行 `rclone config reconnect icloud:` |
| `rclone config` 中沒有 `iclouddrive` | RcloneView 連接的是低於 v1.69 的外部 rclone | 更新該 rclone，或在 Settings 分頁 → **Rclone Connections** 中切回內建 rclone |
| 密碼正確但登入失敗 | 使用了 App 專用密碼 | 使用一般的 Apple ID 密碼加 2FA 驗證碼 |
| 幾週後遠端停止運作 | 根據 [rclone 文件](https://rclone.org/iclouddrive/)，信任權杖有效期為 30 天（截至 2026 年 12 月） | 在 Terminal 中執行 `rclone config reconnect icloud:` 並輸入新的 2FA 驗證碼 |
| "Google Drive daily upload limit reached" | Google 每天 750 GB 的上傳限制（[Google](https://support.google.com/a/answer/172541)，截至 2026 年 12 月） | 隔天再次執行工作，已複製的檔案會被略過 |

更多 iCloud Drive 錯誤，請參閱[修正 iCloud Drive 同步錯誤](https://rcloneview.com/support/blog/fix-icloud-drive-sync-errors-rcloneview)。

## 常見問題

**在 Mac 上也能這樣做嗎？** 可以，在 macOS 版 RcloneView 中步驟相同。

**我的 iPhone 照片也會一起過來嗎？** 透過這個遠端不會。iCloud Drive 和 iCloud Photos 是不同的服務，在 RcloneView 中 iCloud Photos 是一個獨立的唯讀 Beta 遠端。新照片請參閱「下一步」。

## 免費功能與需要 PLUS 的功能

- New Remote、Terminal 分頁和 Remote Manager：免費。
- Copy 工作、1:N 目的地、Dry Run 和 Job History：免費。
- Folder Compare（基本）：免費。
- Job Scheduling：PLUS。
- 使用你自己的 SMTP 伺服器的郵件通知：免費。RcloneView Email Relay：PLUS。

PLUS 功能包含在 14 天免費試用中。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

iCloud Drive 檔案移出後，接下來填滿 iCloud 的將是 iPhone 上的新照片。RcloneView Mobile 可以把它們直接備份到你自己的雲端：在 68 個雲端之間瀏覽和傳輸是免費的；串流、同步、照片備份和釋放空間屬於 PLUS。**取得 RcloneView Mobile**（「RcloneView: Photo Backup」）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)。另請參閱 [RcloneView Mobile：備份、串流和同步你的手機](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源：** [rclone: iCloud Drive](https://rclone.org/iclouddrive/) · [rclone: Support tiers](https://rclone.org/tiers/)

---

**相關指南：**

- [iCloud Drive（使用 CLI 連接）](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)
- [建立 Sync 工作](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [iCloud 儲存空間已滿？把新的 iPhone 照片備份到你自己的雲端](https://rcloneview.com/support/blog/icloud-storage-full-back-up-new-iphone-photos-own-cloud-rcloneview)
- [檢查並驗證雲端檔案完整性](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)
- [郵件 SMTP 工作通知](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
