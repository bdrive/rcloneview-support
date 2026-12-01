---
slug: migrate-jottacloud-to-proton-drive-rcloneview
title: "將 Jottacloud 遷移到 Proton Drive — 使用 RcloneView 傳輸檔案"
authors:
  - jay
description: "使用 RcloneView 將 Jottacloud 遷移到 Proton Drive:連接兩個遠端,用 Dry Run 預覽,雲端對雲端複製,並用 Folder Compare 驗證每個資料夾。"
keywords:
  - Jottacloud 遷移到 Proton Drive
  - Jottacloud 到 Proton Drive 傳輸
  - Jottacloud Proton Drive 遷移
  - RcloneView Proton Drive
  - RcloneView Jottacloud
  - 雲端對雲端遷移
  - 從 Jottacloud 移動檔案
  - 隱私雲端儲存遷移
  - rclone GUI Proton Drive
tags:
  - RcloneView
  - jottacloud
  - proton-drive
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 將 Jottacloud 遷移到 Proton Drive — 使用 RcloneView 傳輸檔案

> 以雲端對雲端的方式將 Jottacloud 封存移到 Proton Drive,複製前先預覽,複製後逐一檢查每個資料夾。

許多決定整合到 Proton Drive 的 Jottacloud 使用者,最後會把所有內容下載到筆電再重新上傳——這個過程很慢,而且一遇到網路不穩就會中斷。RcloneView 將 Jottacloud 和 Proton Drive 並排連接,並在兩者之間直接執行傳輸,讓你在一個視窗中規劃、預覽和驗證遷移。RcloneView 在 Windows、macOS 和 Linux 上,透過一個視窗即可掛載並同步 90 多個供應商。

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## 將 Jottacloud 和 Proton Drive 連接為遠端

開啟 **Remote** 分頁並點選 **New Remote**,先新增 Jottacloud,依照帳戶提示操作。接著新增 Proton Drive:它使用你的 Proton 電子郵件和密碼,如果帳戶啟用了雙重驗證,也可選擇輸入 2FA 驗證碼。Proton Drive 支援需要 rclone v1.69 或更新版本——RcloneView 內建的 embedded rclone 符合此要求,你可以在底部列查看版本。

> **Proton Drive 注意事項：** Proton Drive 的 rclone 後端仍處於實驗階段（experimental）。當 Proton 更新其服務時，它可能會失效或發生變化，因此請為重要檔案另存一份副本，並在依賴某次傳輸之前先檢查結果（例如使用 Compare）。

<img src="/support/images/en/blog/new-remote.png" alt="Adding Jottacloud and Proton Drive remotes in RcloneView" class="img-large img-center" />

儲存兩個遠端後,在兩個 Explorer 面板中開啟它們。對 Jottacloud 的最上層資料夾使用 **Get Size**,查看需要搬移的資料量,並在 Proton Drive 中建立一個目的地資料夾,例如 `Jottacloud-Import`,讓遷移的內容與既有內容分開。

## 使用 Dry Run 預覽遷移

在 Home 分頁中點選 **Sync**。在 Step 1 中,選擇一個 Jottacloud 資料夾作為來源,選擇 Proton Drive 資料夾作為目的地,並為工作取一個清楚的名稱,例如 `jotta-to-proton-photos`。保持單向方向("Modifying destination only"),讓 Jottacloud 維持原狀,作為你的備用副本。

正式執行之前,先使用 **Dry Run**。它會列出將被複製的檔案以及目的地上將被刪除的檔案,而不做任何變更。對於一個包含 300 GB 照片和掃描文件的家庭封存,你可以在這裡發現意料之外的資料夾,或排除過多內容的篩選條件。

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="Cloud-to-cloud transfer from Jottacloud to Proton Drive in RcloneView" class="img-large img-center" />

## 調整並執行傳輸

在 Step 2(Advanced Settings)中,如果遇到錯誤或速度變慢,可考慮降低檔案傳輸數與 equality checker 數;RcloneView 建議對較慢的後端使用 4 個或更少的 equality checker。將 **Retry the entire operation if it fails this many times** 保留為預設值 3,這樣暫時性的錯誤不會使工作結束。Step 3 可讓你略過 `.tmp` 檔等雜項,或依大小限制檔案。

執行工作並在 **Transferring** 分頁中查看進度。大型資料庫拆分為多個工作(每個最上層資料夾一個)會更容易管理,這樣每個工作完成後都能單獨檢查。

<img src="/support/images/en/tutorials/wasabi-real-time-monitoring-transferring.png" alt="Monitoring Jottacloud to Proton Drive transfer progress in RcloneView" class="img-large img-center" />

## 使用 Folder Compare 和 Job History 進行驗證

每個工作完成後,開啟 **Compare**,左側放 Jottacloud 資料夾,右側放 Proton Drive 資料夾。篩選僅存在於左側的檔案和不同的檔案,找出尚未抵達的內容,然後使用 **Copy right** 補齊缺漏。**Job History** 會記錄每次執行的狀態、大小和檔案數,為遷移留下紀錄。

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Comparing Jottacloud and Proton Drive folders after migration in RcloneView" class="img-large img-center" />

## 開始使用

1. 從 [rcloneview.com](https://rcloneview.com/src/download.html) **下載 RcloneView**。
2. 透過 **New Remote** 將 Jottacloud 和 Proton Drive 新增為遠端。
3. 為每個最上層資料夾建立單向 Sync 工作,並用 **Dry Run** 預覽。
4. 執行工作,然後用 **Folder Compare** 和 **Job History** 確認結果。

一次遷移一個資料夾,在所有比較結果都沒有差異之前,保持 Jottacloud 原狀。

---

**相關指南:**

- [使用 RcloneView 管理 Proton Drive 檔案與雲端同步](https://rcloneview.com/support/blog/manage-proton-drive-cloud-sync-rcloneview)
- [將 pCloud 遷移到 Proton Drive — 使用 RcloneView 傳輸檔案](https://rcloneview.com/support/blog/migrate-pcloud-to-proton-drive-rcloneview)
- [修復 Jottacloud 同步錯誤 — 使用 RcloneView 排解並解決](https://rcloneview.com/support/blog/fix-jottacloud-sync-errors-rcloneview)

<CloudSupportGrid />
