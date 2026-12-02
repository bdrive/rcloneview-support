---
slug: create-google-drive-client-id-for-rclone-step-by-step-rcloneview
title: "為 rclone 建立你自己的 Google Drive 用戶端 ID — 逐步指南 (2026)"
authors:
  - tayson
description: "逐步為 rclone 建立你自己的 Google Drive 用戶端 ID,然後將其貼到 RcloneView 的 New Remote 或 Edit Remote 中,避免清單緩慢和 403 錯誤。"
keywords:
  - 為 rclone 建立 Google Drive 用戶端 ID
  - rclone Google Drive 用戶端 ID
  - rclone client_id client_secret
  - Google Drive OAuth 用戶端 rclone
  - rclone Google Drive 403
  - rclone 共用用戶端 ID 緩慢
  - Google Drive API 憑證 rclone
  - RcloneView Google Drive 設定
  - rclone GUI Google Drive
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

> 個人 OAuth 用戶端 ID 讓你的 Google Drive 遠端擁有自己的 API 配額,而不必與其他所有 rclone 使用者共用。

如果你已經在命令列中使用 rclone,很可能遇過 Google Drive 清單載入極慢或因 403 錯誤而失敗的情況。常見原因是 rclone 的共用用戶端 ID,其 API 配額由所有尚未設定自己用戶端 ID 的使用者共同使用。RcloneView 使用相同的 rclone 引擎和相同的 `rclone.conf`,因此解決方法完全一樣:建立一次你自己的用戶端 ID,再填入遠端即可。RcloneView 在 Windows、macOS 和 Linux 上透過一個視窗掛載並同步 90+ 個供應商,並會在 Drive 遠端仍在使用共用 ID 時提醒你。

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## 為什麼 RcloneView 會對空白的 client_id 發出提醒

在目前的 RcloneView 版本(1.7 或更新版本 — 若看不到提醒,請更新)中,當 Google Drive 遠端的 `client_id` 欄位為空白時,**New Remote** 和 **Edit Remote** 會顯示一則提示:rclone 的共用用戶端 ID 可能很慢或回傳 403。旁邊有 **How to create your own client ID** 連結,會開啟位於 `rclone.org/drive/#making-your-own-client-id` 的 rclone 官方指南。RcloneView 不附帶自己的已驗證用戶端 ID — 你建立的憑證屬於你自己的 Google 帳戶。

使用 **Media streaming** 類型建立的 Google Drive 掛載也會顯示此提示,在這種情況下,清單緩慢最先表現為播放卡頓。

<img src="/support/images/en/blog/new-remote.png" alt="RcloneView 中用於新增 Google Drive 遠端的 New Remote 對話框" class="img-large img-center" />

## 在 Google Cloud Console 中逐步操作

rclone 指南是權威參考,大致流程如下:

1. 登入 Google Cloud Console 並建立新專案(或選擇現有專案)。
2. 為該專案啟用 **Google Drive API**。
3. 設定 OAuth 同意畫面,將你自己的 Google 帳戶新增為使用者,並新增 rclone 所需的 Drive 範圍。
4. 建立類型為 **Desktop app** 的 **OAuth client ID**。
5. 複製 **client ID** 和 **client secret**。

Google 經常調整這些畫面,請以 rclone 指南中的最新用語為準,而不是舊截圖。

## 將憑證貼到 RcloneView

開啟 **Remote Manager**,選擇你的 Google Drive 遠端並點選 **Edit**,或使用 **New Remote** 新建一個。在 `client_id` 和 `client_secret` 中填入對應的值,儲存後在瀏覽器視窗中重新驗證。填寫 `client_id` 後,提示便會消失。

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="在 RcloneView 檔案總管面板中並排開啟 Google Drive 與另一個雲端" class="img-large img-center" />

不確定 RcloneView 編輯的是哪個設定檔?Remote Manager 中的 **Where are my remotes saved?** 可免費顯示 `rclone.conf` 的路徑。若要從 CLI 機器移入遠端,**Import remotes from a file**(PLUS — 包含在 14 天免費試用中;Remote Import & Export 另有獨立的 7 天試用)會逐一比較每個遠端,並讓你選擇 Keep mine、Use imported 或 Keep both。

## 安全執行大型 Drive 工作

個人用戶端 ID 消除了共用配額的瓶頸,但 Google 每天約 750 GB 的上傳限制仍然適用。RcloneView 會以「Google Drive daily upload limit reached」停止工作,而不是連續多天重試;稍後重新執行時會略過已複製的檔案。**Job Scheduling**(PLUS)可以每天重新執行複製,直到完成,而手動執行和 **Dry Run** 依然免費。

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="RcloneView 中為定期 Google Drive 複製工作設定排程的步驟" class="img-large img-center" />

<img src="/support/images/en/howto/rcloneview-basic/mount-from-remote-explorer.png" alt="從 RcloneView 遠端檔案總管掛載 Google Drive 資料夾" class="img-large img-center" />

## 開始使用

1. 從 [rcloneview.com](https://rcloneview.com/src/download.html) **下載 RcloneView**。
2. 依照 rclone 指南在 Google Cloud Console 中建立 Desktop app OAuth 用戶端。
3. 將 `client_id` 和 `client_secret` 貼到 New Remote 或 Edit Remote,然後重新驗證。
4. 瀏覽雲端硬碟,執行 Dry Run,然後開始你的複製或同步工作。

只需在 Google Cloud Console 中完成簡短設定,就能取得一個以自己配額回應的 Drive 遠端。

---

**相關指南:**

- [修正 Google Drive 403 錯誤與速率限制:RcloneView 實用指南](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview)
- [如何使用 RcloneView 備份、遷移和管理 Rclone 設定](https://rcloneview.com/support/blog/backup-migrate-rclone-config-rcloneview)
- [使用 RcloneView 在 Windows 和 macOS 上將 Google Drive 掛載為本機磁碟](https://rcloneview.com/support/blog/mount-google-drive-local-drive-rcloneview)

<CloudSupportGrid />
