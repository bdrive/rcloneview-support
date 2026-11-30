---
slug: migrate-seafile-to-koofr-rcloneview
title: "將 Seafile 遷移到 Koofr — 使用 RcloneView 傳輸檔案"
authors:
  - robin
description: "使用 RcloneView 將 Seafile 伺服器上的資料庫移到 Koofr。連接兩個遠端，以 Dry Run 預覽，進行雲端對雲端複製，並以 Folder Compare 驗證。"
keywords:
  - seafile 遷移到 koofr
  - seafile 到 koofr 傳輸
  - 從 seafile 搬移檔案
  - seafile 遷移工具
  - koofr 遷移
  - 自架遷移到雲端
  - 雲端對雲端傳輸
  - rcloneview seafile
  - rcloneview koofr
  - rclone gui seafile
tags:
  - RcloneView
  - seafile
  - koofr
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 將 Seafile 遷移到 Koofr — 使用 RcloneView 傳輸檔案

> 透過一個可以預覽、監控並驗證的工作，將 Seafile 資料庫複製到 Koofr，在一個視窗中讓自架的 Seafile 伺服器退役。

自己架設 Seafile 能帶來掌控權，但也代表要替伺服器更新修補、留意磁碟、測試備份。許多小型團隊都會走到這一步：像 Koofr 這樣的託管服務更為合理。Seafile 沒有內建匯出到其他雲端的功能，因此常見做法是先把所有內容下載到工作站，再重新上傳。RcloneView 同時連接兩個服務，並透過 rclone 在兩者之間複製檔案，因此遷移以單一雲端對雲端工作完成。

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## 將 Seafile 與 Koofr 連接為遠端

開啟 Remote 分頁並點選 **New Remote**。選擇 Seafile，輸入伺服器位址與帳戶憑證。接著使用你的 Koofr 帳戶資訊新增 Koofr。RcloneView 內建 rclone 執行檔，因此不需要另外安裝 rclone。

並排開啟兩個 Explorer 面板，左側為 Seafile，右側為 Koofr。每個 Seafile 資料庫都會顯示為頂層資料夾。開始之前，在資料庫上按右鍵並選擇 **Get Size**，將其總大小與 Koofr 帳戶的可用空間比較。

<img src="/support/images/en/blog/new-remote.png" alt="在 RcloneView 中新增 Seafile 與 Koofr 遠端" class="img-large img-center" />

## 規劃複製工作並以 Dry Run 預覽

遷移請使用 **Copy** 工作。它只會把檔案新增到 Koofr，不會刪除那裡的任何內容。只有在 Koofr 需要完全鏡像 Seafile（包含刪除）時，才選擇 **Sync**。

在 Job Manager 中，將一個 Seafile 資料庫設為來源，將一個 Koofr 資料夾設為目的地。如果你的團隊依賴空資料夾結構作為範本，請開啟 **Create empty directories**。在 Step 3 中，篩選器可以避免雜亂檔案進入新帳戶。像 `.git/` 這樣的自訂規則會略過程式碼儲存庫資料夾，**Max file age** 則會把過時的封存留在原處。

在實際傳輸之前執行 **Dry Run**。設想一家工程顧問公司，有 400 GB 資料分散在十幾個 Seafile 資料庫中。Dry Run 會列出工作將複製的每個檔案，讓團隊在投入數小時傳輸之前確認資料夾配置。

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="在 RcloneView 中從 Seafile 到 Koofr 的雲端對雲端複製" class="img-large img-center" />

## 執行傳輸並追蹤進度

啟動工作，並在 Transferring 分頁中查看進度、速度與檔案數量。為每個資料庫建立一個工作。如果某次執行發生錯誤，只需重新執行該資料庫，其他資料庫不受影響。Job History 會記錄每次執行的狀態、總大小與檔案數，為你提供一份可與團隊分享的遷移記錄。

<img src="/support/images/en/tutorials/wasabi-real-time-monitoring-transferring.png" alt="在 RcloneView 中監控從 Seafile 到 Koofr 的傳輸" class="img-large img-center" />

## 關閉 Seafile 之前以 Folder Compare 驗證

在停用伺服器之前，開啟 **Compare**，一側放 Seafile 資料庫，另一側放 Koofr 資料夾。篩選僅存在於左側的檔案與不同的檔案，找出未送達的內容，然後使用 **Copy right** 補齊缺漏。如果遷移期間仍有人在 Seafile 中工作，請重新執行 Copy 工作。只有新增或變更的檔案會被傳輸。

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="在 RcloneView 中遷移後比較 Seafile 與 Koofr 資料夾" class="img-large img-center" />

## 開始使用

1. 從 [rcloneview.com](https://rcloneview.com/src/download.html) **下載 RcloneView**。
2. 將你的 Seafile 伺服器與 Koofr 帳戶新增為遠端。
3. 為每個 Seafile 資料庫建立一個 Copy 工作，並逐一以 Dry Run 檢查。
4. 執行工作，然後在關閉 Seafile 之前以 Folder Compare 確認結果。

複製、比較與同步都包含在 FREE 授權中，因此你可以在讓伺服器下線之前執行並驗證整個遷移。

---

**相關指南：**

- [管理 Seafile 儲存空間 — 使用 RcloneView 同步與備份檔案](https://rcloneview.com/support/blog/manage-seafile-cloud-sync-backup-rcloneview)
- [管理 Koofr 儲存空間 — 使用 RcloneView 同步與備份檔案](https://rcloneview.com/support/blog/manage-koofr-cloud-sync-backup-rcloneview)
- [將 Box 遷移到 Koofr — 使用 RcloneView 傳輸檔案](https://rcloneview.com/support/blog/migrate-box-to-koofr-rcloneview)

<CloudSupportGrid />
