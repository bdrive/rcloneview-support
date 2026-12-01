---
slug: rcloneview-openmediavault-nas-cloud-backup
title: "將 RcloneView 與 OpenMediaVault 搭配使用 — 為您的 DIY NAS 提供雲端備份"
authors:
  - tayson
description: "OpenMediaVault 能把任何 PC 變成 NAS。將 RcloneView 連線到您的 OMV 共用資料夾，把它們同步到雲端儲存，實現異地備份與多雲管理。"
keywords:
  - openmediavault cloud backup
  - openmediavault rclone
  - omv cloud sync
  - openmediavault s3 backup
  - omv rcloneview
  - openmediavault offsite backup
  - omv google drive
  - openmediavault docker rclone
  - diy nas cloud backup
  - omv backup solution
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

# 將 RcloneView 與 OpenMediaVault 搭配使用 — 為您的 DIY NAS 提供雲端備份

> OpenMediaVault（OMV）讓您能用平價硬體打造強大的 NAS。但僅靠本地儲存並不安全。加入 RcloneView，將您的 NAS 資料推送至雲端，實現災難復原。

OpenMediaVault 是 DIY 玩家首選的 NAS 作業系統——可執行於舊 PC、Raspberry Pi 或專用硬體上。它提供 RAID、SMB/NFS 分享以及網頁介面。但它沒有提供的，是雲端備份。RcloneView 從您的桌面電腦填補了這個缺口：它連線到您的 OMV 共用資料夾，並將其同步至 70 多個雲端服務供應商。

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## 為什麼選擇 OMV + RcloneView？

OMV 的內建功能能妥善處理本地儲存，但雲端整合功能有限。RcloneView 補足了：

- **70 多個雲端服務供應商** — Google Drive、S3、B2、Wasabi 等
- **視覺化檔案管理** — 同時瀏覽 NAS 與雲端儲存
- **排程備份** — 自動化異地保護
- **驗證** — 資料夾比對確認備份完整性
- **加密** — 使用 crypt 遠端進行私密備份

## 如何將 RcloneView 連線至 OMV

RcloneView 是適用於 Windows、macOS 與 Linux 的桌面應用程式，而非 Docker 映像檔，因此不會在 OMV 內部執行。請從以下兩種方案中擇一：

- **將共用資料夾新增為遠端（最簡單）** — 在您的電腦上執行 RcloneView，並將 OMV 共用資料夾新增為 SMB 或 SFTP 遠端。
- **在 OMV 上執行 rclone** — OMV 透過 omv-extras 外掛支援 Docker。執行 rclone 官方映像檔 `rclone/rclone`，將共用資料夾掛載為磁碟區，並以 `rclone rcd --rc-user=<user> --rc-pass=<pass> --rc-addr=0.0.0.0:5572` 啟動。接著在 RcloneView 的 **Settings > Rclone Connections > New Connection** 中輸入 `http://<omv-ip>:5572` 及相同的使用者名稱與密碼，按下 **Test Connection** 並儲存。之後傳輸會在 NAS 上執行。請讓 5572 連接埠僅能從區域網路存取。

排程工作由 RcloneView 自行啟動，因此請讓它在一台保持開機的電腦上執行。

## 主要工作流程

### 將共用資料夾備份至雲端

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="OMV to cloud backup" class="img-large img-center" />

### 排程每晚異地備份

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="Schedule OMV backup" class="img-large img-center" />

### 驗證備份完整性

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Verify OMV backup" class="img-large img-center" />

### 加密敏感資料

使用 crypt 遠端在備份資料離開您的網路之前先進行加密。

## 建議設定

| OMV 共用資料夾 | 備份目的地 | 排程 |
|-----------|-------------------|----------|
| Documents | Google Drive | 每 6 小時 |
| Photos | Backblaze B2 | 每晚 |
| Media | Wasabi | 每晚 |
| System config | B2 | 每週 |

## 快速上手

1. 在 Windows、macOS 或 Linux 電腦上**安裝 RcloneView**。
2. 將 OMV 共用資料夾作為 SMB 或 SFTP 遠端**連線** — 或在 OMV 上以 rclone 的 Docker 映像檔執行 `rclone rcd`（透過 omv-extras 安裝 Docker），並將其新增至 Rclone Connections。
3. **新增雲端帳戶**並建立備份工作。
4. **排程並驗證**。

DIY NAS，專業級雲端備份。

---

**相關指南：**

- [以 RcloneView 設定，在 Docker 中執行 Rclone](https://rcloneview.com/support/blog/run-rcloneview-docker-container-cloud-sync)
- [將 RcloneView 與 TrueNAS 搭配使用](https://rcloneview.com/support/blog/rcloneview-truenas-cloud-backup-sync)
- [將 RcloneView 與 Unraid 搭配使用](https://rcloneview.com/support/blog/run-rcloneview-unraid-server-cloud-sync)

<CloudSupportGrid />
