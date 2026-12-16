---
slug: play-flac-from-dropbox-on-phone-cloud-music-player-rcloneview
title: "不用下載,在手機上播放 Dropbox 或 NAS 中的 FLAC — 使用 RcloneView Mobile"
authors:
  - alex
description: "不用下載,在手機上播放 Dropbox 或 NAS 中的 FLAC:RcloneView Mobile 直接從雲端串流音樂,並支援鎖定畫面控制。"
keywords:
  - 不用下載在手機上播放 Dropbox 或 NAS 中的 FLAC
  - 在 iPhone 上串流 Dropbox 的 FLAC
  - 在 Android 上串流 NAS 的 FLAC
  - FLAC 雲端音樂播放器
  - 在手機上播放 WebDAV 音樂
  - Synology NAS 音樂串流 App
  - RcloneView Mobile 串流
  - 播放雲端儲存中的無損音樂
  - Dropbox 音樂播放器 App
tags:
  - RcloneView
  - mobile
  - dropbox
  - nas
  - webdav
  - media
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 不用下載,在手機上播放 Dropbox 或 NAS 中的 FLAC — 使用 RcloneView Mobile

:::tip[快速解答]

- RcloneView Mobile 透過 **Streaming**(PLUS)直接播放 Dropbox 或 NAS(經由 WebDAV)中的 FLAC、MP3、M4A、AAC、OGG、Opus 與 WAV。手機上不會儲存任何內容,鎖定畫面後仍會繼續播放。
- 四個步驟:啟用 PLUS、新增 Dropbox 或 NAS、開啟音樂資料夾、點一下曲目。請準備好 Dropbox 登入資訊,或 NAS 位址、使用者與密碼。
- 新增雲端與瀏覽是免費的。Streaming 是 PLUS 功能:在 iPhone 上透過 App 內購買;在 Android 上使用授權金鑰,或從 RcloneView Desktop 進行 QR 匯入。

:::

你翻錄的 CD 以 FLAC 檔案存放在 Dropbox 或家裡的 Synology 上,好幾百 GB,手機根本裝不下。你想在火車上挑一張專輯直接播放,而不是先逐一下載檔案,之後再刪掉來騰出空間。

<!-- truncate -->

## 開始之前

- 執行 iOS 15.0 或更新版本的 iPhone,或執行 Android 7.0 或更新版本的 Android 手機。
- 來自 Google Play 或 App Store 的 **RcloneView: Photo Backup**(RcloneView Mobile 的商店名稱)。
- PLUS 授權:Streaming(PLUS)需要授權,且 App 內沒有試用。
- Dropbox:你的 Dropbox 登入資訊。
- NAS:WebDAV 位址、使用者與密碼。在 Synology 上,這是 WebDAV Server 套件;其預設 HTTPS 連接埠為 5006([Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server),截至 2026 年 12 月)。
- 依演出者或專輯分資料夾存放的音樂。App 不支援雲端內搜尋,所以你需要瀏覽到專輯。

## 設定

### 步驟 1 — 啟用 PLUS

1. 在 App 中開啟 **Settings**,前往 License Management。
2. 在 iPhone 上,於 App 內購買 "Plus Yearly" 或 "Plus Lifetime"。在 Android 上,用你的電子郵件與 16 字元金鑰使用 **Register license**;若電腦上的 RcloneView Desktop 已有 PLUS,也可以使用 **Import QR from desktop**。

現在你會在 **Settings** 的帳戶區域看到你的授權,而不是 "Using RcloneView for free"。

### 步驟 2 — 新增 Dropbox 或 NAS

1. 在導覽畫面點一下 **Add manually**,或之後從 **Home** 分頁開啟 **Add a cloud** 選擇器。
2. Dropbox 可從清單中選取,或在搜尋框輸入 `Dropbox`,然後登入。登入頁面會在 App 內的瀏覽器中開啟。
3. NAS 請在 "Frequently used" 下選擇 **WebDAV**。輸入 **Remote name**(例如 `Home NAS`)、**Url**(例如 `https://192.168.1.20:5006`,即 NAS 位址與 WebDAV 連接埠)、**User** 與 **Pass**,然後點一下 **Save and verify**([rclone WebDAV](https://rclone.org/webdav/))。

現在你會在 **Home** 分頁的 "My clouds" 下看到新的遠端。

已經在 RcloneView Desktop 中使用 Dropbox 或 NAS?請改選 **Import**:在電腦上按一下 **Send to Mobile**,然後在 App 中點一下 **Start QR Scan** 並輸入 6 位數 PIN。QR 會在 60 秒後失效,桌面版的 PLUS 授權也會一併帶入。

### 步驟 3 — 開啟音樂資料夾

1. 在 **Home** 分頁點一下該遠端。
2. 逐層點進專輯資料夾,例如 `Music` › `Artist` › `Album`。可在清單與格狀檢視之間切換,依 **Name** 排序以保持曲目順序。

現在你會看到專輯的 `.flac` 檔案及其大小。

<img src="/support/images/en/captures/ios/file-browser-nas-root-ios-dark-01.png" alt="RcloneView Mobile 檔案瀏覽器,顯示名為 Home NAS WebDAV 的 WebDAV NAS 遠端根目錄,列出五個資料夾:Documents、Encrypted、Music、Photos 與 Videos" class="img-phone img-center" />

截圖中的遠端是名為 Home NAS WebDAV 的示範 WebDAV 伺服器;你的清單會顯示你自己的 NAS 或 Dropbox 資料夾。

### 步驟 4 — 點一下曲目播放

1. 點一下第一個 FLAC 檔案。rclone 從雲端取得檔案的同時開始播放;不會寫入任何內容到手機儲存空間。
2. 使用 **Next track**、**Shuffle** 或 **Repeat**(全部或單曲)播放資料夾中其餘的曲目。
3. 鎖定手機。音訊會繼續播放,鎖定畫面 / Now Playing 控制項可以暫停與跳過。

現在你會聽到專輯,並在鎖定畫面上看到曲目。

**取得 RcloneView Mobile**("RcloneView: Photo Backup"):[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## 為行動數據設定串流

1. 開啟 **Settings** 並捲動到 **Streaming**。
2. 如果用行動數據聽 FLAC 專輯會耗盡你的方案,請開啟 **Play only on Wi-Fi**。保持關閉時,App 會改為顯示行動數據警告。
3. 保持 **Auto-play next item** 開啟,讓資料夾連續播放。
4. **Clear resume history** 會清除已儲存的播放位置。

現在你會看到三個 Streaming 選項及你的設定。

<img src="/support/images/en/captures/ios/settings-ios-dark-01.png" alt="RcloneView Mobile 的 Settings 畫面,帳戶區域顯示 PLUS Lifetime License,另有 Appearance、Language、Clear cache 0 B、Download location Files app > RcloneView,以及 Streaming 區塊:Play only on Wi-Fi 關閉、Auto-play next item 開啟與 Clear resume history" class="img-phone img-center" />

FLAC 檔案比 MP3 大,因此無損專輯每分鐘使用的數據更多。透過 `192.168.1.20` 這類家用位址連線的 NAS,只能在家中的 Wi-Fi 上串流。

## 確認是否成功

1. 完整播放一首曲目,然後用 **Next track** 跳到下一首。
2. 鎖定手機,在鎖定畫面暫停後再繼續播放。
3. 播放另一個資料夾中的第二張專輯,確認整個音樂庫都可存取。

## iPhone 與 Android

| | iPhone | Android |
|---|---|---|
| 取得 PLUS | App 內購買、授權金鑰或 QR 匯入 | 授權金鑰,或從 RcloneView Desktop 進行 QR 匯入(無 App 內購買) |
| 背景音訊 | 持續播放,支援鎖定畫面控制 | 持續播放,支援鎖定畫面控制 |
| **Download** 儲存檔案的位置 | Files app > RcloneView | Download/RcloneView |

## 失敗時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| "Streaming is a PLUS feature" | 這支手機沒有 PLUS 授權 | 啟用 PLUS(步驟 1),或使用 **Download and open** |
| "This format isn't supported" | 播放器不支援該檔案的編解碼器 | 點一下 **Download and open in another app** |
| 離開家後 NAS 無法開啟 | WebDAV **Url** 是家用網路位址 | 在家中 Wi-Fi 播放 NAS 內容,或把旅行用的專輯放在 Dropbox |
| Dropbox 要求重新登入 | 登入已過期 | 在該遠端上點一下 **Re-authenticate** |
| 使用行動數據時無法播放 | **Play only on Wi-Fi** 已開啟 | 在 **Settings** › **Streaming** 中關閉 |

## 常見問題

**可以在飛機上離線收聽嗎?** Streaming 不會為離線使用快取檔案。出發前,開啟每個檔案的 ⋯ 選單並點一下 **Download**,即可在手機上儲存一份副本(免費)。

**App 會從 Bdrive 伺服器讀取我的檔案嗎?** 不會。App 直接與 Dropbox 或你的 NAS 通訊;沒有中介伺服器,也沒有帳戶。

**可以從同一台 NAS 串流影片嗎?** 可以。Streaming(PLUS)也能播放 MP4、MKV、MOV 等影片格式,並且不用下載即可檢視照片。

## 哪些免費,哪些需要 PLUS

- 新增 Dropbox 或 NAS,以及從桌面版 QR 匯入:免費。
- 瀏覽資料夾、**Download**、**Transfers** 分頁:免費。
- 串流音樂、影片與照片:PLUS。

iPhone:透過 App 內購買取得 PLUS。Android:使用授權金鑰,或從 RcloneView Desktop 進行 QR 匯入來啟用。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

專輯能播放後,同一個 App 還能用 Media Backup(PLUS)把相機膠卷備份到 NAS:[自動將 Android 照片備份到 Synology NAS](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)。

**取得 RcloneView Mobile**("RcloneView: Photo Backup"):[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**來源:** [rclone WebDAV](https://rclone.org/webdav/) · [rclone Dropbox](https://rclone.org/dropbox/) · [Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server)

---

**相關指南:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [RcloneView Mobile:用你自己的雲端備份、串流與同步手機](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [自動將 Android 照片備份到 Synology NAS(不需要 Synology Photos)](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)
- [不卡頓的 Plex 與 Jellyfin rclone 掛載:Media Streaming 掛載](https://rcloneview.com/support/blog/media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview)

<CloudSupportGrid />
