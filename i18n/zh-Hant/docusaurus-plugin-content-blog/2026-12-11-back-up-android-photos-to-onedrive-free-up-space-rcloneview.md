---
slug: back-up-android-photos-to-onedrive-free-up-space-rcloneview
title: "將 Android 照片備份到 OneDrive，再安全釋放手機空間 — 只刪除已驗證的副本"
authors:
  - casey
description: "用 RcloneView Mobile 將 Android 照片備份到 OneDrive，檢查每一項後再安全釋放手機空間：只有與 OneDrive 副本相符的照片才會被刪除。"
keywords:
  - 將 Android 照片備份到 OneDrive，再安全釋放手機空間
  - 備份 Android 照片到 OneDrive
  - Android 備份後釋放手機空間
  - 安全刪除手機上已備份的照片
  - Android 照片備份 OneDrive 應用程式
  - RcloneView Mobile Free up space
  - RcloneView Mobile Media Backup OneDrive
  - Android 11 釋放照片空間
  - 手機儲存空間已滿 照片 OneDrive
tags:
  - RcloneView
  - mobile
  - android
  - onedrive
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 將 Android 照片備份到 OneDrive，再安全釋放手機空間 — 只刪除已驗證的副本

:::tip[快速解答]

- RcloneView Mobile 的 **Media Backup**（PLUS）會把 Android 上的照片和影片複製到 OneDrive 資料夾。接著 **Free up space**（PLUS）只從手機刪除與 OneDrive 副本相符的項目，並在垃圾桶保留 30 天。
- 全部在手機上完成，共七個步驟：啟用 PLUS、加入 OneDrive、執行備份、執行完整性檢查，再進行空間檢查並刪除。Free up space 需要 Android 11 或更新版本。
- 加入和瀏覽 OneDrive 是免費的。Media Backup 和 Free up space 屬於 PLUS；在 Android 上以授權金鑰或從 RcloneView Desktop 掃描 QR 匯入來啟用。

:::

手機顯示儲存空間快滿了，大部分是相機膠卷，而你已經透過 Microsoft 365 支付 OneDrive 費用。你想先把照片放進 OneDrive，再從手機刪除，不必架設伺服器，也不用擔心刪掉一張從沒上傳到雲端的照片。

<!-- truncate -->

## 開始之前

- 一支 Android 手機。Media Backup（PLUS）可在 Android 7.0 或更新版本執行；Free up space（PLUS）需要 Android 11 或更新版本。
- 一個有足夠空間容納相機膠卷的 OneDrive 帳戶（個人或公司），以及它的登入資訊。
- 兩項功能都需要的 PLUS 授權。應用程式沒有內建試用。
- 首次執行所需的時間與電力：它會上傳整個圖庫，請連上 Wi-Fi 並接上充電器後再開始。

RcloneView Mobile 直接與 OneDrive 連線，OneDrive 是它支援的 68 種雲端之一。手機和 Microsoft 之間沒有任何中介，也不需要建立 RcloneView 帳戶。

## 設定

### 步驟 1 — 安裝應用程式並啟用 PLUS

1. 從 Google Play 安裝 **RcloneView: Photo Backup**。
2. 開啟 **Settings**，進入 License Management，點選 **Register license**。輸入你的電子郵件和 16 字元的金鑰。

現在 **Settings** 應顯示「Lifetime License」或「Subscription · until \{date\}」，而不是「Using RcloneView for free」。如果 RcloneView Desktop 已經有 PLUS，步驟 2 的 QR 匯入會一併帶入授權，可以略過這一步。

### 步驟 2 — 加入 OneDrive

任選一種方式：

1. **在手機上：** 點選 **Add manually**，在「Add a cloud」中搜尋 `OneDrive`，然後在應用程式內開啟的頁面登入 Microsoft。
2. **從 RcloneView Desktop：** 如果桌面版已有 OneDrive 遠端（[新增方法](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)），在桌面版的 **Remote** 分頁點選 **Send to Mobile**。在手機上點選 **Import from Desktop** → **Start QR Scan**，輸入 6 位數 PIN，然後點選 **Import**。QR 碼 60 秒後失效。

現在應會在 **Home** 分頁的「My clouds」下看到 OneDrive。開啟一次，確認登入有效。

### 步驟 3 — 選擇 OneDrive 資料夾

1. 開啟 **Media Backup** 分頁，完成介紹畫面，並允許存取照片和影片。
2. 在「Where do we back up?」下選擇你的 OneDrive 遠端。
3. 設定備份資料夾，例如 `Pictures/phone-backup`，讓備份與其他裝置放進 OneDrive 的內容分開。

現在應會看到 OneDrive 已選取，預覽中顯示完整路徑。

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile 的 Where do we back up? 畫面：已選取示範遠端 Home NAS WebDAV，列出其他示範遠端，備份資料夾為 media-backup，並顯示目的地路徑預覽" class="img-phone img-center" />

截圖是在 iPhone 上以示範遠端拍攝的；你的清單會顯示 OneDrive。一支手機只能備份到一個目的地。

### 步驟 4 — 選擇版面與規則，然後開始

1. 在「Folder layout」下保留 **Year / Month folders**（建議）。
2. 在「Backup rules」下保持 **Only on Wi-Fi** 開啟，**Minimum battery** 為 30%。保持 **Photos** 和 **Videos** 開啟。
3. 點選 **Start backup**。

現在應會先看到「Looking through your media」，接著是上傳計數。檔案以原始格式上傳：HEIC 仍是 HEIC，RAW+JPG 成對的檔案都會上傳。

讓應用程式在背景繼續執行。Android 會以前景服務讓它持續執行，但部分手機廠商的省電功能會停止它：應用程式提示時，把應用程式的電池用量設為 **Unrestricted**。

## 確認是否成功

在這項檢查通過之前，不要釋放任何空間。

1. 在 **Media Backup** 分頁上，等待計數顯示全部完成且錯誤為 0。
2. 在「Check backup integrity」下點選 **Run check now**。應用程式會比對手機上的媒體與 OneDrive 副本，並重新上傳缺少的項目。
3. 在 **Home** 分頁開啟 OneDrive，瀏覽到本月的資料夾。

現在應會看到「All items verified (\{count\})」。「Missing files detected」表示檢查找到缺漏並正在上傳；完成後請再執行一次。

<img src="/support/images/en/captures/ios/media-backup-done-ios-dark-01.png" alt="RcloneView Mobile Media Backup 已完成：DONE 48/48 items，Done 48、Pending 0、Errors 0，備份規則和 Check backup integrity 卡片" class="img-phone img-center" />

同時開啟 **Monthly auto check**，比對就會自動定期重複。

**取得 RcloneView Mobile**（「RcloneView: Photo Backup」）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## 釋放手機空間

### 步驟 5 — 執行空間檢查

1. 在 **Media Backup** 分頁開啟 **Delete backed-up photos from phone**。
2. 點選 **Start check**。

應用程式會再次將每張照片和每段影片與 OneDrive 副本核對，依據雲端的雜湊值、檔案大小以及上傳時記錄的檢查碼。只有通過核對的項目才會列為可刪除。

### 步驟 6 — 檢視將被刪除的內容

1. 閱讀摘要：可刪除的項目數量和它們佔用的空間。
2. 查看被排除的項目及原因，例如「Edited — the original wasn't backed up」或「Saved with another original (such as RAW) that wasn't backed up」。這些項目會留在手機上。

<img src="/support/images/en/captures/ios/free-up-space-review-ios-dark-01.png" alt="RcloneView Mobile 釋放空間檢視畫面：48 items can be removed，約 136 MB，驗證列 Verified by cloud hash 0 · by size 48，已選照片的每月格狀檢視和 Remove 48 (136 MB) 按鈕" class="img-phone img-center" />

「Verified by cloud hash … · by size …」這一列說明每個項目是如何核對的。截圖（在 iPhone 上拍攝）來自不提供雜湊值的示範伺服器，所以那裡的 48 個項目都是依大小核對。

### 步驟 7 — 刪除並保留安全網

1. 點選 `Remove {count} ({size})`。

現在應會看到手機的可用空間增加。刪除的項目會移到 Android 系統垃圾桶和應用程式自己的 **Trash**，30 天內可以復原。OneDrive 上的副本不會被更動。

## iPhone 與 Android

| | Android | iPhone |
|---|---|---|
| Free up space | Android 11 或更新版本 | 可用；開啟 iCloud 照片時，刪除也會同步到你的其他 Apple 裝置 |
| 刪除項目的去處 | 系統垃圾桶與應用程式內 **Trash**，30 天 | 「最近刪除」，30 天 |
| 背景備份 | 前景服務；電池用量設為 **Unrestricted** | 由 iOS 決定應用程式何時執行；大部分上傳在應用程式開啟時進行 |
| 取得 PLUS | 授權金鑰，或從 RcloneView Desktop 掃描 QR 匯入 | App 內購買、授權金鑰或 QR 匯入 |

## 失敗時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| 「Media backup is a PLUS feature」 | 手機上沒有 PLUS 授權 | 使用 **Register license**，或從 RcloneView Desktop 匯入 QR |
| 公司 OneDrive 登入要求管理員核准 | 你的組織封鎖未核准的應用程式；應用程式使用 rclone 的共用 client ID 登入 | 請管理員核准（見 [連線 OneDrive for Business 時出現「Need admin approval」](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview) 中的 Path A） |
| 正常幾週後項目開始失敗 | OneDrive 登入已過期 | 在該雲端使用「Re-authenticate」，再 **Retry** |
| 螢幕關閉後上傳停止 | 電池管理暫停了應用程式 | 將電池用量設為 **Unrestricted** |
| 可刪除的項目比預期少 | 它們與雲端副本不符，或曾被編輯 | 閱讀排除原因；執行 **Run check now** 後再檢查一次 |

## 常見問題

**從手機刪除照片會一併刪除 OneDrive 上的嗎？** 不會。Free up space 只處理手機，Media Backup 從不刪除雲端檔案。

**我刪了一張想留在手機上的照片，能找回來嗎？** 可以，30 天內可從系統垃圾桶或應用程式內的 **Trash** 復原。之後，可在應用程式的檔案瀏覽器中從 OneDrive 下載。

**需要像自架照片應用程式那樣架設伺服器嗎？** 不需要。應用程式直接連到 OneDrive；家用伺服器是選用的，不是必要的。

## 哪些免費、哪些需要 PLUS

- 加入 OneDrive、從桌面版 QR 匯入、瀏覽與下載：免費。
- Media Backup 與 Check backup integrity：PLUS。
- Free up space：PLUS（Android 11+）。

iPhone：以 App 內購買取得 PLUS。Android：以授權金鑰或從 RcloneView Desktop 掃描 QR 匯入來啟用。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

相機膠卷安全存進 OneDrive 後，可以在 [RcloneView Mobile：用你自己的雲端備份、串流與同步手機](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud) 看看這個應用程式還能用這個雲端做什麼。已經在用 RcloneView Desktop？掃一次 QR 碼即可匯入所有遠端，一個 PLUS 授權同時適用兩個應用程式。

**取得 RcloneView Mobile**（「RcloneView: Photo Backup」）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

---

**相關指南：**

- [自動登入（OneDrive、Box ...）](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [RcloneView Mobile：用你自己的雲端備份、串流與同步手機](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Google 儲存空間已滿？讓新的手機照片持續備份到另一個雲端 — OneDrive、Dropbox 或 pCloud](https://rcloneview.com/support/blog/stop-paying-for-google-one-back-up-phone-photos-elsewhere-rcloneview)
- [居家 3-2-1 備份：從桌面設定 NAS 加一個雲端](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
