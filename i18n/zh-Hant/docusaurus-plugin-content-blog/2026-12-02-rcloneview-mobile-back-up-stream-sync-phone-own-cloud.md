---
slug: rcloneview-mobile-back-up-stream-sync-phone-own-cloud
title: "RcloneView Mobile:用你自己的雲端備份、串流和同步手機"
authors:
  - kai
description: "RcloneView Mobile 可備份手機照片、串流媒體,並與 Google Drive、OneDrive、Amazon S3 或你的 NAS 同步資料夾 — 支援 68 種雲端,無需帳戶。"
keywords:
  - RcloneView Mobile
  - 將手機備份到自己的雲端
  - 手機照片備份到 Google Drive
  - 在手機上串流雲端影片
  - 手機與 Amazon S3 同步
  - 手機備份到 Synology NAS
  - 適用於 Android 和 iPhone 的 rclone 應用程式
  - RcloneView Photo Backup
  - 將 rclone 遠端匯入手機
tags:
  - RcloneView
  - mobile
  - android
  - ios
  - backup
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# RcloneView Mobile:用你自己的雲端備份、串流和同步手機

> 把手機裡的照片、影片和資料夾放進你已經付費並自行掌控的儲存空間 — 不需要指令,也不需要新帳戶。

大多數手機備份應用程式都會把你推向它們自己的雲端。RcloneView Mobile 則正好相反:它不需要中介伺服器、不需要登入,直接與 68 種雲端通訊,包括 Google Drive、OneDrive、Amazon S3 以及你自己的 NAS。如果你從未設定過雲端備份,本指南將說明這款應用程式能做什麼,以及如何在幾分鐘內完成第一次備份。

**取得 RcloneView Mobile** ("RcloneView: Photo Backup"):[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

<!-- truncate -->

## 兩種方式連接你的雲端

兩種方式都免費。**Add manually** 會開啟 "Add a cloud" 選擇器,分為 Frequently used、Object Storage、File Servers、Cloud Drives 和 Wrappers。Google Drive 和 OneDrive 透過瀏覽器登入;Amazon S3 需要輸入存取金鑰;Synology NAS 可以從 File Servers 新增,例如透過 SFTP 或 WebDAV。

<img src="/support/images/en/captures/ios/add-cloud-picker-ios-dark-01.png" alt="iPhone 上的 RcloneView Mobile:帶有 Frequently used 和 Object Storage 分組的 Add a cloud 選擇畫面" class="img-phone img-center" />

如果你已經在電腦上使用 RcloneView,**Import from Desktop** 會更快。在桌面版選擇 **Send to Mobile**,用 "Start QR Scan" 掃描 QR 碼並輸入 6 位數 PIN。QR 碼經過加密,60 秒後失效,且不經過任何伺服器。憑證保存在 iOS Keychain 或 Android Keystore 中。

<img src="/support/images/en/captures/ios/qr-import-desktop-ios-dark-01.png" alt="iPhone 上的 RcloneView Mobile:帶有 Start QR Scan 按鈕的 Import from Desktop 步驟畫面" class="img-phone img-center" />

在免費版中,你可以在每個已連接的雲端中瀏覽、上傳、下載、重新命名和刪除檔案。

## 自動備份照片和影片

**Media Backup**(PLUS)會將新的和既有的照片、影片上傳到你選擇的一個雲端資料夾。設定時會詢問 "Where do we back up?",接著選擇資料夾結構 — 預設為 "Year / Month folders"。檔案保持原始格式(HEIC 不會被轉換),應用程式絕不會刪除雲端檔案。

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="iPhone 上 RcloneView Mobile 的 Media Backup:選擇照片和影片的備份位置" class="img-phone img-center" />

預設設定會保護你的數據流量:"Only on Wi-Fi" 為開啟,"Minimum battery" 為 30%。在 Android 上,備份以前景服務執行;在 iPhone 上,由 iOS 決定應用程式何時可以在背景工作,因此大部分上傳會在應用程式開啟時進行。項目在雲端驗證後,**Free up space**(PLUS,在 Android 上需要 Android 11+)只會從手機中移除相符的副本。

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="iPhone 上 RcloneView Mobile 的備份規則:Only on Wi-Fi 和最低電量 30%" class="img-phone img-center" />

## 無需下載即可串流

**Streaming**(PLUS)可直接從雲端播放影片、音樂和照片 — 例如 OneDrive 上的旅遊影片或 S3 上的音樂資料夾 — 而不需要把檔案儲存到手機。支援續播位置、字幕和背景音訊。

<img src="/support/images/en/captures/ios/video-player-ios-dark-01.png" alt="iPhone 上的 RcloneView Mobile 直接從 NAS 播放影片,附字幕和音訊控制" class="img-phone img-center" />

## 保持資料夾同步

**Sync tab**(PLUS)可在雲端與雲端之間,或手機與雲端之間執行資料夾工作。選擇 **Backup**(目的地永不刪除)或 **Sync**(目的地與來源一致),並在第一次執行前查看 "Preview changes"。排程可以使用 "Notify me",它會傳送一則提醒,點一下即可執行。"Run automatically" 會自動開始工作:在 Android 上按設定時間執行;在 iPhone 上由 iOS 決定何時執行,若一小時內無法執行,你會收到一則點一下即可執行的通知。

<img src="/support/images/en/captures/ios/sync-new-job-schedule-ios-dark-01.png" alt="iPhone 上的 RcloneView Mobile:為 Sync 工作選擇 Manual only、Notify me 或 Run automatically" class="img-phone img-center" />

## 開始使用

1. 從 [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) 或 [App Store](https://apps.apple.com/app/id6773249753) **安裝 RcloneView: Photo Backup**。
2. 手動新增你的雲端,或透過一個 QR 碼從 RcloneView Desktop 匯入所有遠端 — 一個 PLUS 授權即可同時用於兩個應用程式。
3. 啟用 PLUS:在 Android 上使用授權金鑰,或從桌面版以 QR 匯入;在 iPhone 上也可以在應用程式內完成。
4. 開啟 Media Backup,選擇目的地資料夾,開始你的第一次備份。

你手機裡的回憶將保存在你選擇的雲端中,並依你喜歡的方式整理好。

---

**相關指南:**

- [如何將 Google 相簿備份到外接硬碟或 NAS — Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)
- [如何使用 RcloneView 備份、遷移和管理 Rclone 設定](https://rcloneview.com/support/blog/backup-migrate-rclone-config-rcloneview)
- [透過 GUI 在 Synology NAS 上使用 rclone:無需 SSH](https://rcloneview.com/support/blog/rcloneview-synology-rclone-gui)

<CloudSupportGrid />
