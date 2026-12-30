---
slug: back-up-fieldwork-photos-and-videos-from-your-phone-to-university-onedrive-rcloneview
title: "自動將田野調查的照片和影片從手機備份到大學 OneDrive — 並加以驗證"
authors:
  - kai
description: "用 RcloneView Mobile 把田野調查的照片和影片從手機備份到大學 OneDrive:依日期分資料夾、Wi-Fi 規則和完整性檢查。"
keywords:
  - 自動將田野調查的照片和影片從手機備份到大學 OneDrive
  - 田野調查照片備份
  - 將手機照片備份到大學 OneDrive
  - 手機研究資料備份
  - OneDrive 公司或學校帳號照片備份
  - 野外照片依日期資料夾雲端備份
  - 驗證手機照片備份 OneDrive
  - Need admin approval OneDrive 大學
  - RcloneView Mobile Media Backup
tags:
  - RcloneView
  - mobile
  - backup
  - onedrive
  - university
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 自動將田野調查的照片和影片從手機備份到大學 OneDrive — 並加以驗證

:::tip[快速解答]

- 在 RcloneView Mobile 中,把 **Media Backup** (PLUS) 指向大學 OneDrive 裡的一個資料夾。它會把新的照片和影片上傳到依日期劃分的資料夾,而 **Check backup integrity** (PLUS) 會將手機與雲端進行比對。
- 在手機上共四個步驟,請在出發前完成:大學帳號可能需要 IT 部門核准這個 App。在 iPhone 上,大部分上傳在 App 開啟時進行。
- 新增和瀏覽 OneDrive 免費。iPhone:App 內購買。Android:授權金鑰,或從 RcloneView Desktop 進行 QR 匯入。[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

你用手機拍攝樣方、探溝、訪談地點或儀器讀數,接連幾天,手機上的就是唯一一份。你希望把這些檔案存到大學提供的儲存空間中,依日期歸檔以便與田野筆記對應,並且在手機重新塞回濕漉漉的口袋之前,確證沒有遺漏。

<!-- truncate -->

## 出發去田野之前

- **查看你的資料管理計畫。** 田野照片能否存到雲端,取決於所屬機構如何對其分類,所以請先查看資料管理計畫,或詢問研究資料團隊。對可辨識身分的人物和敏感地點要格外小心:檔案以原始格式上傳,在 Android 上還包括內嵌的位置資訊。
- **在校園裡測試 OneDrive 登入。** 許多大學會限制哪些應用程式可以連接公司或學校帳號。如果需要 IT 部門核准,你會希望這週就知道,而不是到了田野工作站才發現。
- **了解會備份哪些內容。** Media Backup (PLUS) 涵蓋手機的整個照片圖庫,而不是單一相簿。如果必須排除個人照片,請參閱下文的「排除個人照片」。
- **為錄音另做安排。** 錄音不是照片或影片,所以 Media Backup 會略過它們。FAQ 中有一個免費的手動方法。
- **一支手機**,執行 iOS 15 或更新版本,或 Android 7.0 或更新版本,以及一份 PLUS 授權。

## 設定

### 步驟 1 — 安裝 App 並啟用 PLUS

1. 從 Google Play 或 App Store 安裝 **RcloneView: Photo Backup**。
2. 在 iPhone 上,在 App 內購買 PLUS。在 Android 上,開啟 **Settings**,在 **Register license** 中輸入電子郵件和授權金鑰,或透過從 RcloneView Desktop 進行 QR 匯入把授權帶過來。

現在你應該會在 **Settings** 中看到授權狀態,而不是 "Using RcloneView for free"。

### 步驟 2 — 連接大學 OneDrive

1. 點一下 **Add manually**,在 **Add a cloud** 選擇器中搜尋 `OneDrive`。
2. 取一個不會與私人帳號混淆的名稱,例如 `Uni OneDrive`。
3. 在 App 中開啟的 Microsoft 頁面上用大學電子郵件登入,並完成所屬機構的例行驗證。

現在你應該會在 **Home** 分頁的 "My clouds" 下看到 `Uni OneDrive`。開啟它,確認裡面是你認得的資料夾。

如果 Microsoft 顯示的是 "Need admin approval" 或 "Approval required",請就此停下。正如 Microsoft 的[同意概觀](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview)所說明的(截至 2026 年 12 月),使用者可以允許哪些應用程式由你的大學決定,App 中的任何設定都無法改變這一點。請把螢幕截圖連同[這則訊息的說明](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)一起寄給 IT 部門。如果他們拒絕,就問問他們支援哪種儲存空間:這個 App 可直接連接 68 個雲端,包括 Google Drive 和 SFTP 伺服器(例如實驗室的機器)。

### 步驟 3 — 選擇資料夾和日期配置

1. 開啟 **Media Backup** 分頁,完成介紹步驟,並允許存取你的照片和影片。
2. 在 "Where do we back up?" 下,選擇 `Uni OneDrive`。
3. 在 **Backup folder path** 中輸入專案資料夾,例如 `Fieldwork/phone-photos`,或點一下 **Browse folders** 選擇一個。點一下 **Continue**。

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile 的 Where do we back up? 畫面,選取了一個示範用 WebDAV 遠端,另有三個示範遠端、設為 media-backup 的 Backup folder path 欄位、Browse folders、路徑預覽和 Continue 按鈕" class="img-phone img-center" />

路徑欄位下方的預覽顯示檔案將存放的位置,螢幕截圖中的示範遠端會換成你自己的遠端。這個 App 只有一個備份目的地,所以請選擇應當保存專案記錄的那個帳號。

4. 在 "Folder layout" 下,選擇 **Year / Month / Day folders** 並點一下 **Continue**。

現在你應該會看到 "Backup rules" 畫面。每天一個資料夾,可以很快將照片與標有日期的筆記頁對應起來。

### 步驟 4 — 設定規則並開始

1. 如果行動數據稀少或昂貴,請在 "Backup rules" 下讓 **Only on Wi-Fi** 保持開啟(預設)。
2. 設定 **Minimum battery**。預設值為 30%;如果手機還要當 GPS 用,請調高它。
3. 保持 **Photos** 和 **Videos** 開啟。只有當你用螢幕截圖記錄 App 讀數或地圖時,才開啟 **Screenshots**。
4. 點一下 **Start backup**。

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="RcloneView Mobile 的 Backup rules 畫面,Only on Wi-Fi 開啟,Minimum battery 為 30%,Photos 和 Videos 開啟,Screenshots 關閉,並有 Start backup 按鈕" class="img-phone img-center" />

現在你應該會看到 "Looking through your media",接著是上傳進度。既有的照片也包含在內,所以請讓第一次執行在家裡完成,只把新檔案留到行程中。

## 在田野

要有備份會等待的心理準備。網路時斷時續時,它會暫停,並在符合規則後繼續;可能要等你回到城裡才能完成。在下面的檢查通過之前,請把手機上的視為唯一一份。

- **每天晚上:** 連接工作站或旅舍的 Wi-Fi,插上電源,並開啟 App。
- **在 iPhone 上:** 上傳時讓 App 保持開啟。App 何時可以在背景運作由 iOS 決定。
- **在 Android 上:** 將 App 的電池用量設為 **Unrestricted**,以免手機的電池管理功能中止備份。
- **離線數天之後:** 你可能會看到 "Backup hasn't progressed for a day"。這是提醒,不是資料遺失。

## 確認是否成功

1. 在 **Media Backup** 分頁上,確認 **Pending** 和 **Errors** 都是 0。
2. 在同一個分頁上,點一下 **Check backup integrity** (PLUS)。App 會將手機上的媒體與雲端進行比對。同一項檢查在 "Backup settings" 中名為 **Run check now**。
3. 在 **Home** 分頁上,開啟 `Uni OneDrive`,查看你記得的某一天的資料夾。

<img src="/support/images/en/captures/ios/backup-integrity-check-ios-dark-01.png" alt="完整性檢查後的 RcloneView Mobile Media backup 畫面:48 項中 48 項已完成,Pending 0,Errors 0,並顯示訊息 All items verified (48)" class="img-phone img-center" />

現在你應該會看到 "All items verified" 及項目數量。如果顯示 "Missing files detected",App 會重新上傳這些項目;請保持 Wi-Fi 連線,之後再檢查一次。對於長期專案,請在 "Backup settings" 中開啟 **Monthly auto check**。

**取得 RcloneView Mobile** ("RcloneView: Photo Backup"):[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## 排除個人照片

- **iPhone:** 當 iOS 要求照片存取權限時,只允許所選照片。接著 App 會顯示 "Only the photos you selected will be backed up",你可以用 **Change selection** 加入更多。每天的田野照片需要你自己加入。
- **兩種手機皆可:** 對不想上傳的個別項目使用 **Exclude from backup**。
- **專用裝置:** 使用一支沒有任何私人內容的專案手機,就不會有這個問題。

## iPhone 與 Android

| | iPhone | Android |
|---|---|---|
| 背景備份 | 在 iOS 允許時;大部分上傳在 App 開啟時進行 | 持續執行;在某些手機上需要將電池用量設為 **Unrestricted** |
| Live Photos | 只備份靜態影像 | — |
| 取得 PLUS | App 內購買 | 授權金鑰,或從 RcloneView Desktop 進行 QR 匯入 |

## 發生問題時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| 登入時出現 "Need admin approval" | 大學限制了可以連接的應用程式 | 請 IT 部門核准,或使用他們支援的儲存空間 |
| 在營地什麼都沒有上傳 | 沒有 Wi-Fi,或電量低於你設的最低值 | 充電並連接 Wi-Fi。只有在數據方案夠用時才關閉 **Only on Wi-Fi** |
| 上傳停止並顯示登入訊息 | 大學帳號的登入已過期 | 點一下 **Re-authenticate** 並重新登入 |
| **Errors** 下列出了項目 | 連線中斷,或雲端拒絕了該檔案 | 閱讀顯示的原因,然後點一下 **Retry** |

## FAQ

**訪談錄音怎麼備份?** 將錄音儲存或匯出到手機的檔案中,在 **Home** 分頁上開啟 `Uni OneDrive` 裡的專案資料夾,然後用 **Files** 上傳。這是免費的,但需要手動操作。

**如果我從手機上刪除照片,OneDrive 中的也會消失嗎?** 不會。App 明確寫著 "We never delete cloud files"。

**在 OneDrive 中存一份就夠了嗎?** 對於無法重新蒐集的資料,不夠。請在不依賴同一帳號的地方保留第二份,例如實驗室伺服器或另一個雲端;「下一步」中的連結介紹了一種做法。

## 哪些免費,哪些需要 PLUS

- 新增 OneDrive、瀏覽以及手動上傳檔案:免費
- Media Backup:PLUS
- Check backup integrity:PLUS

iPhone:PLUS 是 App 內購買。Android:授權金鑰,或從 RcloneView Desktop 進行 QR 匯入。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

回到辦公桌前,製作第二份副本:[將研究資料異地備份並用總和檢查碼驗證](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview)。如果你在那裡使用 RcloneView Desktop,一個 QR 碼就能把它的所有遠端帶到手機上,而且一份 PLUS 授權可用於兩個 App。

**取得 RcloneView Mobile** ("RcloneView: Photo Backup"):[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**來源:** [Microsoft:使用者同意和管理員同意](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview)

---

**相關指南:**

- [自動登入(OneDrive、Box 等)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [連接 OneDrive for Business 時出現 "Need admin approval"](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)
- [將研究資料異地備份並用總和檢查碼驗證](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview)
- [不用命令列從大學 HPC 或實驗室伺服器複製檔案](https://rcloneview.com/support/blog/copy-files-from-a-university-hpc-or-lab-server-without-the-command-line-rcloneview)

<CloudSupportGrid />
