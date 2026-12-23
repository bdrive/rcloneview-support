---
slug: two-personal-onedrive-accounts-on-one-phone-rcloneview
title: "不必登出,在一支手機上開啟兩個個人 OneDrive 帳戶 — 使用 RcloneView Mobile"
authors:
  - casey
description: "不必登出,在一支手機上開啟兩個個人 OneDrive 帳戶:在 RcloneView Mobile 中把每個帳戶新增為獨立的雲端,iPhone 和 Android 皆免費。"
keywords:
  - "不必登出,在一支手機上開啟兩個個人 OneDrive 帳戶"
  - "一支手機上的兩個個人 OneDrive 帳戶"
  - "Android 第二個個人 OneDrive 帳戶"
  - "iPhone 多個 OneDrive 帳戶"
  - "OneDrive 應用程式只能有一個個人帳戶"
  - "不登出切換 OneDrive 帳戶"
  - "一支手機上的兩個 Microsoft 帳戶"
  - "一個應用程式中的兩個 Google Drive 帳戶"
  - "RcloneView Mobile OneDrive"
tags:
  - RcloneView
  - mobile
  - onedrive
  - multi-cloud
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 不必登出,在一支手機上開啟兩個個人 OneDrive 帳戶 — 使用 RcloneView Mobile

:::tip[快速解答]

- OneDrive 應用程式一次只接受一個個人帳戶。在 RcloneView Mobile 中,把每個 Microsoft 帳戶新增為獨立的雲端,兩個帳戶就會都留在 **Home** 分頁上並保持登入。
- 四個步驟。請準備好兩個帳戶的電子郵件地址和密碼,以及用來接收 Microsoft 安全性代碼的手機或應用程式。
- 新增兩個帳戶、瀏覽、上傳和下載都是 Free。直接從一個帳戶複製到另一個帳戶屬於 Sync 工作(PLUS)。
- 取得應用程式:[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

一個 OneDrive 用舊的 Hotmail 地址保存著家庭相片。另一個隨你現在使用的 Outlook.com 帳戶而來。每次需要「另一個」裡的檔案,你都要登出、重新登入、等待安全性代碼,然後為了切回來再全部重複一遍。

<!-- truncate -->

## 為什麼 OneDrive 應用程式要求你登出

這是應用程式的限制,不是你的帳戶有問題。截至 2026 年 12 月,Microsoft 的 [Android](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-android) 和 [iPhone](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-ios) 頁面都說明,OneDrive 應用程式「只能新增一個個人帳戶」。要開啟另一個個人帳戶,需要先登出目前的帳戶。

如果你的兩個帳戶是一個個人帳戶和一個公司或學校帳戶,就不需要本指南。OneDrive 應用程式可以同時保存這兩個帳戶並在它們之間切換。

RcloneView Mobile 不會改動 OneDrive 應用程式或你的帳戶。它直接連線到 OneDrive,並把每次登入儲存為獨立的雲端,所以兩個個人帳戶就是清單中的兩個項目。OneDrive 應用程式也可以繼續保留。

## 開始之前

- 一支 iOS 15.0 或更新版本的 iPhone,或一支 Android 7.0 或更新版本的 Android 手機。
- 兩個 Microsoft 帳戶的電子郵件地址和密碼。
- 區分兩個帳戶的辦法,例如只存在於其中一個帳戶的資料夾。

## 進行設定

### 步驟 1 — 安裝應用程式

1. 從 Google Play 或 App Store 安裝 **RcloneView: Photo Backup**。這是 RcloneView Mobile 在商店中的名稱。
2. 開啟它並點一下 **Add manually**。不需要建立 RcloneView 帳戶。

現在你應該能看到 **Add a cloud** 選擇器。

### 步驟 2 — 新增第一個 OneDrive 帳戶

1. 在搜尋方塊中輸入 `OneDrive`,或橫向滑動「Frequently used」。
2. 點一下 OneDrive。取一個能辨認帳戶的名稱,例如 `OneDrive Family`。
3. 繼續前往 Microsoft 登入頁面,它會在應用程式內的瀏覽器中開啟。用第一個帳戶登入並接受權限。

<img src="/support/images/en/captures/ios/add-cloud-picker-ios-dark-01.png" alt="RcloneView Mobile 的 Add a cloud 選擇器:搜尋方塊、Import from Desktop、Google Drive、Amazon S3、WebDAV 和 SFTP 的 Frequently used 卡片,以及 Object Storage 清單" class="img-phone img-center" />

現在你應該能在 **Home** 分頁的「My clouds」下看到 `OneDrive Family`。

### 步驟 3 — 新增第二個帳戶

1. 在 **Home** 上點一下 **+** 按鈕,再次開啟 **Add a cloud**。
2. 再次選擇 OneDrive,並取一個不同的名稱,例如 `OneDrive Personal`。
3. 在登入頁面上接受任何內容之前,先看清顯示的是哪個帳戶。如果出現的是第一個帳戶,請選擇使用其他帳戶並輸入第二個電子郵件地址。

現在「My clouds」下應顯示兩個 OneDrive 項目。新增第二個帳戶並沒有讓第一個登出。

### 步驟 4 — 開啟兩個帳戶

1. 點一下 `OneDrive Family`,找到只存在於其中的資料夾。
2. 返回 **Home**,點一下 `OneDrive Personal`,查看它自己的資料夾。

<img src="/support/images/en/captures/ios/home-cloud-list-ios-dark-01.png" alt="RcloneView Mobile 的 Home 分頁:頂端為 My device,My clouds 下有四個示範項目(Home NAS WebDAV、SFTP Server、S3 Archive 和 Encrypted NAS),以及一個加號按鈕" class="img-phone img-center" />

螢幕截圖顯示的是示範用的雲端。你的畫面會在同一位置列出兩個 OneDrive 名稱,切換帳戶只需點一下另一個名稱。

**取得 RcloneView Mobile** ("RcloneView: Photo Backup"):[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## 確認是否成功

1. 完全關閉應用程式後重新開啟。兩個項目都應不需密碼即可開啟。
2. 向其中一個帳戶上傳一個小的測試檔案:開啟資料夾,點一下上傳按鈕,然後選擇 **Photos & videos**、**Take photo** 或 **Files**。
3. 開啟 **Transfers** 分頁。檔案應出現在「Recently completed」下。
4. 確認檔案在該帳戶中,而不在另一個帳戶中。

## 把檔案從一個帳戶轉到另一個帳戶

檔案瀏覽器中的 **Move** 和 **Copy** 只在一個雲端內有效。你的兩個帳戶算作兩個雲端,所以請從下面選擇一種:

- **幾個檔案,Free:** 在第一個帳戶中開啟檔案的「⋯」選單並點一下 **Download**。然後開啟第二個帳戶,點一下上傳按鈕,選擇 **Files**,再選取剛剛儲存的檔案。檔案會經過你的手機,所以需要儲存空間,並消耗兩次數據用量。
- **整個資料夾,用 Sync 工作(PLUS):** 在 **Sync** 分頁上建立一個 **New Sync job**,以一個 OneDrive 為來源,另一個為目的地。選擇從不在目的地刪除的 **Backup**,並在執行前使用 **Preview changes**。檔案不必先儲存到手機上。

## iPhone 與 Android

| | iPhone | Android |
|---|---|---|
| **Download** 儲存位置 | Files 應用程式 > RcloneView | Download/RcloneView |
| 應用程式中的「My device」 | 僅應用程式自己的資料夾 | 授予「All files access」後可存取整個共用儲存空間 |
| 登入資訊保存位置 | iOS Keychain | Android Keystore |
| 取得 PLUS | 應用程式內購買 | 授權金鑰,或從 RcloneView Desktop 進行 QR 匯入 |

## 出錯時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| 兩個項目顯示相同的檔案 | 登入頁面沿用了第一個帳戶 | 在 **Home** 上開啟「⋯」選單,**Delete** 第二個項目,然後重複步驟 3。這只會移除連線,雲端中的檔案保持不變 |
| 某個帳戶出現「Re-authenticate」 | 該登入已過期 | 點一下它並用同一帳戶登入。另一個帳戶不受影響 |
| 無法依名稱尋找檔案 | 應用程式沒有雲端內搜尋功能 | 開啟資料夾,依 **Name** 或 **Date** 排序 |
| 「Sync is a PLUS feature」 | 你在 Free 下開啟了 **Sync** 分頁 | 只有幾個檔案時,用 **Download** 再上傳 |

## FAQ

**可以新增第三個帳戶嗎?** 可以。換一個名稱,重複步驟 3。

**兩個 Google Drive 或 Dropbox 帳戶也可以嗎?** 可以。在 **Add a cloud** 中為每個帳戶各選擇一次 Google Drive 或 Dropbox。該應用程式支援 68 個雲端,不同的服務都列在同一個清單中。

**我的檔案會經過你們的伺服器嗎?** 不會。應用程式直接與 OneDrive 通訊,沒有中間伺服器。

## 哪些免費,哪些需要 PLUS

- 新增兩個 OneDrive 帳戶,並在清單中並排開啟它們:Free。
- 上傳、**Download**、重新命名、刪除,以及在同一帳戶內移動或複製:Free。
- **Transfers** 分頁:Free。
- 兩個帳戶之間的 Sync 工作:PLUS。

iPhone:透過應用程式內購買取得 PLUS。Android:用授權金鑰啟用,或從 RcloneView Desktop 進行 QR 匯入。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

兩個帳戶都在手機上之後,在電腦上也照做:[在 PC 上開啟第二個個人 OneDrive](https://rcloneview.com/support/blog/you-are-already-syncing-a-personal-onedrive-on-this-computer-two-accounts-rcloneview)。如果兩者都已在 RcloneView Desktop 中,你可以用一個 QR 把所有遠端匯入手機,而不必重新登入,而且一個 PLUS 授權可用於兩個應用程式。

**取得 RcloneView Mobile** ("RcloneView: Photo Backup"):[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**來源:** [Microsoft 支援:在 Android 上使用 OneDrive](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-android) · [Microsoft 支援:在 iOS 上使用 OneDrive](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-ios)

---

**相關指南:**

- [自動登入(OneDrive、Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- ["You are already syncing a personal OneDrive on this computer" — 仍然開啟第二個個人 OneDrive](https://rcloneview.com/support/blog/you-are-already-syncing-a-personal-onedrive-on-this-computer-two-accounts-rcloneview)
- [將手機上的相片和檔案上傳到 NAS 或 S3 儲存貯體(免費)](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [RcloneView Mobile:用你自己的雲端備份、串流和同步手機](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)

<CloudSupportGrid />
