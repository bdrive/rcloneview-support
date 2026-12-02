---
slug: rcloneview-asustor-nas-cloud-backup
title: "將 ASUSTOR NAS 與 RcloneView 搭配使用，實現自動雲端備份"
authors:
  - tayson
description: "ASUSTOR NAS 裝置可以在 Docker 中執行 rclone。將電腦上的 RcloneView 連線到它，即可設定排程雲端備份，並監控在 NAS 上執行的傳輸。"
keywords:
  - rcloneview asustor nas
  - asustor nas cloud backup
  - asustor docker rclone
  - asustor cloud sync alternative
  - asustor nas rclone gui
  - asustor automated backup cloud
  - asustor mount cloud storage
  - asustor nas s3 backup
  - asustor cloud file manager
  - rcloneview nas setup
tags:
  - RcloneView
  - nas
  - platform
  - backup
  - cloud-backup
  - guide
  - automation
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 將 ASUSTOR NAS 與 RcloneView 搭配使用，實現自動雲端備份

> 您的 ASUSTOR NAS 全天候運作——讓它承擔雲端備份的繁重工作吧。在 NAS 上執行 rclone，並透過電腦上的 RcloneView 管理排程備份與即時傳輸監控。

ASUSTOR NAS 裝置搭載 Intel 或 ARM 處理器，執行 ADM（ASUSTOR Data Master）作業系統，並透過 Portainer 應用程式或命令列支援 Docker。RcloneView 本身是適用於 Windows、macOS 與 Linux 的桌面應用程式，而非 Docker 映像檔，因此不會在 NAS 上執行。在 NAS 上執行的是一般的 rclone：在容器中啟動 rclone 的遠端控制常駐程式，再以 RcloneView 連線，您到 Backblaze B2、Google Drive 或 S3 的備份就會在 NAS 上執行，而您可以在熟悉的雙窗格 GUI 中管理。

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## 為何要在 NAS 上執行雲端備份

相較於在工作站上執行雲端備份，直接在 NAS 上執行有幾項優勢：

- **傳輸在 NAS 上執行**——工作啟動後，NAS 上的 rclone 會讀取並上傳資料；您的電腦只負責傳送指令並顯示進度。
- **以區域網路速度存取 NAS 資料**——上傳前不必先透過網路把檔案拉到 PC 上。NAS 直接從自己的磁碟讀取。
- **遠端儲存在 NAS 上**——連線期間新增的雲端遠端會儲存在 NAS 上的 rclone 設定中。
- **不消耗工作站資源**——將大型傳輸的 CPU 與頻寬成本轉移給 NAS。

留在電腦上的只有 RcloneView 本身。它是管理工作的 GUI，也負責啟動排程工作，因此請讓它在一台保持開機的電腦上執行。

## ASUSTOR NAS 相容性

在 Docker 中執行 rclone 需要符合以下條件的 ASUSTOR 機型：

- **Intel 架構**（x86_64）處理器：AS31、AS32、AS33、AS52、AS54、AS61、AS62、AS63、AS64、AS65、AS67、Lockerstor、Lockerstor Pro 以及 Flashstor 系列。
- **ARM 架構**處理器：Drivestor 與 Drivestor Pro 系列（AS11、AS33 ARM 版本）——請確認你的特定機型是否支援 Docker。
- **ADM 4.0 或更新版本**，並已從 App Central 安裝 Docker（Portainer）。
- 建議**至少 2 GB RAM**（若需同時進行大型傳輸，建議 4 GB 以上）。
- 一台執行 RcloneView、用來管理 NAS 的 **Windows、macOS 或 Linux 電腦**。

## 透過 Docker 在 ASUSTOR 上執行 rclone

RcloneView 是適用於 Windows、macOS 與 Linux 的桌面應用程式。它不以 Docker 映像檔的形式發行，因此在 NAS 上執行的容器是一般的 rclone，由電腦上的 RcloneView 連線。

### 步驟 1 — 從 App Central 安裝 Docker

1. 在你的 ADM 網頁介面中開啟 **App Central**。
2. 搜尋 **Portainer**（若可用，也可搜尋 Docker-CE）。
3. 安裝並啟動 Portainer 應用程式。

### 步驟 2 — 部署 rclone 容器

在 Portainer 中建立新容器，或透過 SSH 在命令列中使用 rclone 官方映像檔 `rclone/rclone` 部署，並以遠端控制模式啟動：

```bash
docker run -d \
  --name rclone-rcd \
  -p 5572:5572 \
  -v /volume1/Docker/rclone/config:/config/rclone \
  -v /volume1:/data/volume1 \
  --restart unless-stopped \
  rclone/rclone:latest \
  rcd --rc-user=<user> --rc-pass=<pass> --rc-addr=0.0.0.0:5572
```

主要磁碟區對應：

- `/volume1/Docker/rclone/config`——持久保存您的 rclone 遠端設定。
- `/volume1`——將您的 NAS 主磁碟區以 `/data/volume1` 路徑提供給 rclone，用於備份作業。

請使用強密碼，並讓 5572 連接埠僅能從區域網路存取。

### 步驟 3 — 將 RcloneView 連線至 NAS

在電腦上開啟 RcloneView，前往 **Settings > Rclone Connections > New Connection**。輸入顯示名稱、遠端位址 `http://your-nas-ip:5572`，以及上方指令中的使用者名稱與密碼。按下 **Test Connection**，儲存並連線。

<img src="/support/images/en/blog/new-remote.png" alt="RcloneView new remote setup while connected to an ASUSTOR NAS" class="img-large img-center" />

## 連接雲端遠端

在 RcloneView 連線至 NAS 的狀態下，新增您的雲端儲存供應商：

### NAS 備份的常見設定

- **Backblaze B2** — 大型 NAS 備份的高性價比選擇，每月每 TB 6 美元。
- **Wasabi** — 固定費率的 S3 相容儲存服務，無資料傳出費用。
- **Google Drive** — 在 NAS 與 Drive 之間同步重要資料夾。
- **Amazon S3** — 具備彈性儲存等級的企業級耐用性。
- **SFTP** — 備份到遠端伺服器或第二台 NAS。

每個遠端都儲存在 NAS 上的 rclone 設定中。S3 相容服務只需要 API 金鑰。對於 Google Drive、OneDrive 等 OAuth 供應商，NAS 上沒有可供登入的瀏覽器，請依照 [不使用瀏覽器將 Google Drive 新增至外部 Rclone](https://rcloneview.com/support/howto/remote-storage-connection-settings/ec2-google-drive-connection) 新增權杖。

## 排程自動化備份

在 NAS 上執行 rclone，代表備份本身就在靠近資料的 NAS 上執行。設定方式如下：

### 建立備份任務

1. 開啟 RcloneView 的雙窗格檔案總管。
2. 將左側窗格設為 rclone 容器所看到的 NAS 資料夾（例如 `/data/volume1/Photos`）。
3. 將右側窗格設為你的雲端遠端（例如 `backblaze-b2:nas-backup/photos/`）。
4. 選擇 **Sync**（同步）以將 NAS 資料夾鏡像到雲端，或選擇 **Copy**（複製）以新增檔案而不移除已刪除的內容。
5. 將此操作儲存為具名任務。

<img src="/support/images/en/howto/rcloneview-basic/job-run-click.png" alt="Run a backup job on ASUSTOR NAS with RcloneView" class="img-large img-center" />

### 排程任務

將工作設定為自動執行（工作排程是 PLUS 功能，排程工作由 RcloneView 自行啟動，因此請讓應用程式保持執行，例如常駐於系統匣）：

- **每天凌晨 2:00** — 在使用率低的時段進行備份，避免影響 NAS 效能。
- **每週完整同步** — 在頻寬需求最低的週末進行全面同步。
- **依需求執行** — 在進行重大變更前手動觸發備份。

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="Schedule automated cloud backups on ASUSTOR NAS" class="img-large img-center" />

## 掛載雲端儲存

掛載功能在執行 RcloneView 的電腦上運作：使用內建 rclone 時，Mount Manager 會將遠端掛載為該電腦上的本機磁碟機或資料夾。這適用於：

- 不必手動下載即可**存取封存檔案**。
- 使用 Media streaming 掛載類型從雲端儲存**串流媒體**。
- 在桌面應用程式中**直接開啟雲端檔案**。

本指南不涵蓋為 NAS 應用程式將雲端儲存掛載到 NAS 檔案系統的方法。

## 監控傳輸狀態

備份任務執行時，RcloneView 的傳輸監控功能會顯示即時進度：

- 目前正在傳輸的檔案
- 傳輸速度與預估完成時間
- 錯誤與重試次數
- 已完成的檔案數量

<img src="/support/images/en/tutorials/wasabi-real-time-monitoring-transferring.png" alt="Monitor NAS cloud backup progress in RcloneView" class="img-large img-center" />

檢查任務歷史記錄，確認排程備份是否成功完成。若任務失敗（例如網路中斷、憑證過期），RcloneView 會記錄錯誤以供疑難排解。

## ASUSTOR NAS 備份的最佳實務

- **從最重要的資料開始** — 優先處理照片、文件與資料庫，媒體庫可以之後再處理。
- **在上班時段使用頻寬限制**，避免佔滿你的網路連線：在任務選項中設定 `--bwlimit 10M`。
- **在雲端儲存空間啟用版本控制**，以防範勒索軟體或意外覆寫。
- **備份您的 rclone 設定**——NAS 上的 `/volume1/Docker/rclone/config` 資料夾包含您的雲端憑證。請將它複製到另一個位置。
- **監控磁碟健康狀態** — 如果 NAS 磁碟在備份執行前就故障，雲端備份也無濟於事。請使用 ADM 的儲存空間管理員（Storage Manager）警示功能。

## 開始使用

1. 從 ASUSTOR App Central **安裝 Portainer**。
2. 使用上述磁碟區對應**部署 rclone 容器**（執行 `rclone rcd` 的 `rclone/rclone`）。
3. 在電腦上透過 Settings > Rclone Connections 將 **RcloneView 連線至 NAS**。
4. **新增您的雲端遠端**——Backblaze B2、S3、Google Drive 或任何支援的供應商。
5. 為最重要的 NAS 共用資料夾**建立並排程備份工作**。
6. **每週檢查工作紀錄**，確認一切運作順利。

您的 ASUSTOR NAS 已透過 RAID 在本機保護資料。在 NAS 上執行 rclone，並以 RcloneView 作為控制面板，即可增加真正的異地保護，而傳輸就在 NAS 本身上執行。

---

**相關指南：**

- [雲端到 NAS 橋接：備份到 Synology](https://rcloneview.com/support/blog/cloud-to-synology-nas-with-rcloneview)
- [使用 RcloneView 搭配 TrueNAS](https://rcloneview.com/support/blog/rcloneview-truenas-cloud-backup)
- [自動化每日雲端備份](https://rcloneview.com/support/blog/automate-daily-cloud-backups-with-rcloneview)

<CloudSupportGrid />
