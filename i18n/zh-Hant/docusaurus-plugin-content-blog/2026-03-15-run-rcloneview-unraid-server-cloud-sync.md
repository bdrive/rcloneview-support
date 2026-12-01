---
slug: run-rcloneview-unraid-server-cloud-sync
title: "將 RcloneView 與 Unraid 搭配使用 — 為您的伺服器提供雲端備份與多雲同步"
authors:
  - tayson
description: "Unraid 讓家庭與小型企業伺服器變得簡單。將 RcloneView 連線到您的 Unraid 共享資料夾，把它們同步到雲端儲存，實現異地備份與多雲管理。"
keywords:
  - unraid cloud backup
  - unraid rclone
  - unraid cloud sync
  - unraid rcloneview
  - unraid s3 backup
  - unraid google drive
  - unraid offsite backup
  - unraid docker cloud sync
  - unraid backup solution
  - unraid multi cloud
tags:
  - RcloneView
  - nas
  - docker
  - platform
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 將 RcloneView 與 Unraid 搭配使用 — 為您的伺服器提供雲端備份與多雲同步

> Unraid 在本機儲存方面表現出色，但同位（parity）硬碟無法保護您免受火災、竊盜或勒索軟體的侵害。加入 RcloneView，透過視覺化檔案管理員將您的共享資料夾備份至雲端。

Unraid 是最受歡迎的家用與小型企業伺服器平台之一。其基於同位的儲存架構可防範硬碟故障，但僅有本機保護是不夠的。若要確保資料真正安全，您需要異地備份。RcloneView 是一款連線至 Unraid 伺服器的桌面應用程式，可為您的伺服器新增視覺化雲端管理與排程備份功能。

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## 為什麼選擇 Unraid + RcloneView？

Unraid 的 Community Apps 內含基本的 rclone 外掛，但這些外掛通常僅限命令列操作，功能也較為有限。RcloneView 提供：

- **視覺化檔案瀏覽器** — 在同一畫面中檢視您的 Unraid 共享資料夾與雲端儲存
- **70 多個雲端服務供應商** — 從您的 Unraid 伺服器連接任何雲端
- **排程備份** — 自動化異地保護
- **資料夾比對** — 驗證備份完整性
- **加密備份** — 使用 crypt 遠端保護資料隱私

## RcloneView 如何連線至 Unraid

RcloneView 是適用於 Windows、macOS 與 Linux 的桌面應用程式。它不以 Docker 映像檔或 Unraid 應用程式的形式發行，也無法在伺服器上以無介面方式執行，因此請透過以下兩種方式之一將其連線至 Unraid：

- **將共享資料夾新增為遠端（最簡單）** — 在您的電腦上執行 RcloneView，並將 Unraid 共享資料夾新增為 SMB 或 SFTP 遠端。伺服器上不需安裝任何東西。
- **在 Unraid 上執行 rclone** — 在 Unraid 的 Docker 容器中執行一般的 rclone（例如 rclone 官方映像檔 `rclone/rclone`），將共享資料夾對應為磁碟區，並以 `rclone rcd --rc-user=<user> --rc-pass=<pass> --rc-addr=0.0.0.0:5572` 啟動。在 RcloneView 中開啟 **Settings > Rclone Connections > New Connection**，輸入 `http://<unraid-ip>:5572` 及相同的使用者名稱與密碼，按下 **Test Connection** 並儲存。之後傳輸會在伺服器上執行。請讓 5572 連接埠僅能從區域網路存取。

排程工作由 RcloneView 自行啟動，因此請讓它在一台保持開機的電腦上執行（可常駐於系統匣）。

## 主要操作流程

### 將共享資料夾備份至雲端

在一側面板開啟您的 Unraid 共享資料夾，另一側開啟雲端儲存。為重要資料建立備份工作：

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="Unraid to cloud backup" class="img-large img-center" />

### 排程每晚的異地備份

設定自動備份，於伺服器閒置時每晚執行：

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="Schedule Unraid backups" class="img-large img-center" />

### 驗證備份完整性

同位機制可保護本機資料。使用資料夾比對來驗證雲端備份：

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Verify Unraid backup" class="img-large img-center" />

### 加密敏感資料

在資料離開您的伺服器之前，使用 crypt 遠端加密備份。您的雲端服務供應商永遠看不到未加密的資料。

### 多雲備份策略

備份至兩個服務供應商以獲得最大保護：

| 共享資料夾 | 主要備份 | 次要備份 |
|-------|---------------|-----------------|
| Documents | Google Drive | Backblaze B2 |
| Media | Backblaze B2 | Wasabi |
| Photos | Google Drive | S3 |
| Appdata | B2 | S3 Glacier |

## 監控您的備份

檢查工作歷程記錄，確保備份成功完成：

<img src="/support/images/en/howto/rcloneview-basic/job-history.png" alt="Monitor backup jobs" class="img-large img-center" />

## 開始使用

1. 在 Windows、macOS 或 Linux 電腦上**安裝 RcloneView**。
2. 將共享資料夾作為 SMB 或 SFTP 遠端**連線**，或透過 Rclone Connections 連線到 Unraid 上的 `rclone rcd`。
3. **在遠端管理員中新增雲端帳戶**。
4. **為重要共享資料夾建立備份工作**。
5. **使用資料夾比對進行排程與驗證**。

同位機制可防範硬碟故障，而雲端備份則能防範其他一切風險。

---

**相關指南：**

- [以 RcloneView 設定，在 Docker 中執行 Rclone](https://rcloneview.com/support/blog/run-rcloneview-docker-container-cloud-sync)
- [將 RcloneView 與 TrueNAS 搭配使用](https://rcloneview.com/support/blog/rcloneview-truenas-cloud-backup-sync)
- [將 NAS 備份至多個雲端](https://rcloneview.com/support/blog/backup-nas-to-multiple-clouds-rcloneview)

<CloudSupportGrid />
