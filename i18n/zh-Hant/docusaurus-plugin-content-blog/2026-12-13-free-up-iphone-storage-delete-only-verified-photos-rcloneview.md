---
slug: free-up-iphone-storage-delete-only-verified-photos-rcloneview
title: "釋放 iPhone 儲存空間又不遺失相片：只刪除已在雲端驗證的相片 — 使用 RcloneView Mobile"
authors:
  - steve
description: "釋放 iPhone 儲存空間又不遺失相片：RcloneView Mobile 先備份到 OneDrive、Dropbox 或 S3，再只刪除與雲端副本核對一致的相片。"
keywords:
  - 釋放 iPhone 儲存空間又不遺失相片
  - 備份後安全刪除 iPhone 相片
  - iPhone 儲存空間已滿 相片備份 OneDrive
  - 將 iPhone 相片備份到 Dropbox 再刪除
  - 刪除前驗證 iPhone 相片備份
  - RcloneView Mobile Free up space iPhone
  - 不訂閱 iCloud 備份 iPhone 相片
  - 用自己的雲端備份家庭相片
  - 最近刪除 30 天 iPhone 備份
tags:
  - RcloneView
  - mobile
  - ios
  - backup
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 釋放 iPhone 儲存空間又不遺失相片：只刪除已在雲端驗證的相片 — 使用 RcloneView Mobile

:::tip[快速解答]

- 用 **Media Backup** (PLUS) 把相機膠卷備份到 OneDrive、Dropbox 或 S3 儲存桶，然後執行 **Delete backed-up photos from phone** (PLUS)：它只移除與雲端副本一致的項目，並將其放入「最近刪除」保留 30 天。
- 在 iPhone 上六個步驟，不需要電腦。先確認 iCloud 照片是否開啟：若已開啟，在 iPhone 上刪除也會在 iCloud 中刪除。
- 兩項功能都需要 PLUS：在 App 內購買，或從 RcloneView Desktop 帶過來。取得：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

iPhone 顯示「儲存空間幾乎已滿」，而裡面幾乎都是孩子們五年來的相片：生日、第一次走路、用 4K 拍的學校表演。你想把這些相片放進一個已經在付費的雲端，例如家庭版 Microsoft 365 的 OneDrive 或工作用的 Dropbox，然後從手機上刪除，而且絕不能發生刪掉的相片其實從未上傳的情況。

<!-- truncate -->

## 開始之前

- 一支 iOS 15.0 或更新版本的 iPhone 和充電器。首次備份會上傳整個圖庫。
- 一個有足夠空間存放相片的雲端。RcloneView Mobile 可直接連接 68 個雲端；本指南以 OneDrive、Dropbox 或 Amazon S3 儲存桶為例。Google Photos 不能作為此任務的目的地，因為 Free up space (PLUS) 不支援 Google Photos 目的地。
- 一個 PLUS 授權。App 內沒有試用。
- **你的 iCloud 照片設定。** 截至 2026 年 12 月，Apple 說明開啟 iCloud 照片時，在一部裝置上刪除的相片會從登入同一 Apple 帳號的所有裝置上刪除（[Apple 支援](https://support.apple.com/en-us/108922)）。如果另一個雲端現在是這些相片的歸宿，這沒有問題。如果想保留 iCloud 中的副本，在做出決定前請不要刪除任何內容。

## 設定

### 第 1 步 — 在 iPhone 上取得 PLUS

1. 從 App Store 安裝 **RcloneView: Photo Backup**。
2. 選擇一種啟用 PLUS 的方式：透過 App 內購買 **Plus Yearly** 或 **Plus Lifetime**，或註冊既有的授權金鑰，或透過從 RcloneView Desktop 的 QR 匯入一併帶入授權（第 2 步）。

現在你應在 **Settings** 的帳戶區域看到你的授權，而不是「Using RcloneView for free」。之前在另一支 iPhone 上買過 PLUS？請使用 **Restore Purchases**。

### 第 2 步 — 連接家庭雲端

1. 在 **Home** 分頁用 **Add manually** 新增雲端：搜尋 OneDrive 或 Dropbox，並在 App 內開啟的頁面登入。若是 S3 儲存桶，請填寫存取金鑰、私密金鑰和區域。
2. 或者，如果雲端已在電腦上的 RcloneView Desktop 設定好，就在那裡點選 **Send to Mobile**，然後在 iPhone 上點 **Import from Desktop** → **Start QR Scan** 並輸入 6 位數 PIN。QR 碼有效期為 60 秒。

現在你應在「My clouds」下看到這個雲端。點一下，確認資料夾能開啟。

### 第 3 步 — 開始 Media Backup

1. 開啟 **Media Backup** (PLUS) 分頁並允許取用相片。若選擇有限取用，App 會提示「Only the photos you selected will be backed up」；點 **Change selection** 可擴大範圍。
2. 在「Where do we back up?」中選擇雲端和資料夾，例如 `Family/iPhone-Mum`。
3. 保留預設的資料夾結構 **Year / Month folders**。
4. 在「Backup rules」中，**Only on Wi-Fi** 預設開啟，**Minimum battery** 預設為 30%。包含相片和影片；截圖預設不包含，除非你開啟。
5. 點 **Start backup**。

現在你應先看到「Looking through your media」，接著項目數持續增加。HEIC 相片以 HEIC 原樣上傳，不做轉換。原況照片只會備份靜態影像。

在 iPhone 上，App 何時能在背景運作由 iOS 決定，所以大部分上傳是在 App 開啟時完成。首次執行時，請接上充電器並連上 Wi-Fi，讓 App 整夜保持開啟。

### 第 4 步 — 確認每個項目都已到達雲端

1. 在 **Media Backup** 分頁向下捲動到備份設定。
2. 點完整性檢查下的 **Run check now**。它會比較 iPhone 上的相片與雲端副本，並上傳缺少的內容。
3. 開啟 **Monthly auto check**，讓比較自動重複進行。

<img src="/support/images/en/captures/ios/backup-settings-ios-dark-02.png" alt="iPhone 上 RcloneView Mobile 的備份設定：Folder structure 設為 Year / Month、Monthly auto check 開關、Run check now、Delete backed-up photos from phone 和 Disable backup" class="img-phone img-center" />

現在你應看到「All items verified (\{count\})」。若顯示「Missing files detected」，請等上傳完成後再執行一次檢查。

## 釋放空間

### 第 5 步 — 刪除前先執行檢查

1. 在同一設定清單中點 **Delete backed-up photos from phone**。
2. 閱讀開始畫面：它會說明將檢查多少個已備份項目、每個項目都會與雲端副本比較，以及不會動到雲端。
3. 點 **Start check**。

<img src="/support/images/en/captures/ios/free-up-space-intro-ios-dark-01.png" alt="RcloneView Mobile 中 Delete backed-up photos from phone 的開始畫面：48 個已備份項目將與雲端副本核對，雲端保持不變，移除的項目可在 30 天內復原，並有 Start check 按鈕" class="img-phone img-center" />

在背景中，每個項目都會依雲端的雜湊值、大小以及上傳時記錄的檢查碼重新與雲端核對。只有完全一致的項目才會被列出。

### 第 6 步 — 檢視後再移除

1. 查看摘要：項目數量及其占用的空間，依月份分組。
2. 查看被排除的項目及原因。「Original is only in iCloud」表示 iPhone 上沒有完整的原始檔，因此 App 不會提供移除。「Edited — the original wasn't backed up」會把你編輯過的相片留在手機上。原況照片預設被排除；包含它們會失去動態部分。
3. 點 `Remove {count} ({size})`。

<img src="/support/images/en/captures/ios/free-up-space-review-ios-dark-01.png" alt="RcloneView Mobile 中的檢查結果：列出 48 個可移除項目，約 136 MB，相片依月份分組且全部選取，並有 Remove 48 (136 MB) 按鈕" class="img-phone img-center" />

## 確認是否成功

1. 在 iOS 的設定 App 中再次查看 iPhone 的可用空間。
2. 開啟照片 App 的 **最近刪除** 相簿：移除的項目會在那裡保留 30 天。
3. 在 RcloneView Mobile 的 **Home** 分頁開啟雲端並進入本月的資料夾。副本都在那裡；Free up space 從不刪除雲端檔案。

**取得 RcloneView Mobile** ("RcloneView: Photo Backup")：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone 與 Android

| | iPhone | Android |
|---|---|---|
| Free up space | 可用 | Android 11 或更新版本 |
| 移除項目的去處 | 照片「最近刪除」，30 天 | 系統垃圾桶以及 App 自有的 **Trash**，30 天 |
| 背景備份 | iOS 允許時；主要在 App 開啟時 | 以前景服務持續執行 |
| 取得 PLUS | App 內購買、授權金鑰，或從 Desktop QR 匯入 | 授權金鑰，或從 RcloneView Desktop QR 匯入 |

## 失敗時

| 症狀 | 原因 | 解決方式 |
|---|---|---|
| 「Media backup is a PLUS feature」 | 這支 iPhone 沒有 PLUS | 在 App 內購買、使用 **Restore Purchases**，或從 Desktop 匯入 |
| 一整夜備份幾乎沒有進展 | App 被關閉；iOS 只會偶爾在背景執行它 | 接上充電器和 Wi-Fi 並讓 App 保持開啟 |
| 「Backup hasn't progressed for a day」 | 備份在等待 Wi-Fi 或電量，或項目不斷失敗 | 檢查備份規則並閱讀失敗原因，然後點 **Retry** |
| 許多相片顯示為「Original is only in iCloud」 | 原始檔在 iCloud，而不在 iPhone 上 | 無需處理：這些不會被移除，因此不會遺失任何內容 |
| 列出的項目比預期少 | 有些尚未與雲端副本一致 | 先 **Run check now**，再次 **Start check** |

## 常見問題

**這會從我的雲端刪除相片嗎？** 不會。備份只會複製，釋放空間時也從不動到雲端副本。

**我伴侶的 iPhone 使用同一個 iCloud 帳號，會怎樣？** 開啟 iCloud 照片時，移除的相片會從該 Apple 帳號的所有裝置上消失，所以請先討論好。

**可以只選某些相簿嗎？** 沒有依相簿選擇。使用有限相片取用時，只會備份你選擇的相片。

## 哪些免費，哪些需要 PLUS

- 新增 OneDrive、Dropbox 或 S3，從 Desktop QR 匯入，瀏覽與下載：免費
- 含完整性檢查的 Media Backup：PLUS
- Delete backed-up photos from phone (Free up space)：PLUS

在 iPhone 上，PLUS 透過 App 內購買取得；在 Android 上，用授權金鑰或從 RcloneView Desktop QR 匯入來啟用。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

也要保護好雲端副本：[家中的 3-2-1 備份](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)介紹如何從電腦把第二份副本放到 NAS 上。如果你也使用 RcloneView Desktop，可以用一個 QR 碼匯入它的所有遠端，一個 PLUS 授權即可涵蓋兩個 App。

**取得 RcloneView Mobile** ("RcloneView: Photo Backup")：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**來源：** [Apple 支援 — 開啟 iCloud 照片時刪除相片](https://support.apple.com/en-us/108922)

---

**相關指南：**

- [自動登入 (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [RcloneView Mobile：用自己的雲端備份、串流與同步手機](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Google 儲存空間已滿？把新的手機相片持續備份到另一個雲端](https://rcloneview.com/support/blog/stop-paying-for-google-one-back-up-phone-photos-elsewhere-rcloneview)
- [家中的 3-2-1 備份：一台 NAS 加一個雲端，從桌面端設定](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
