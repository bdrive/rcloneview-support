---
slug: watch-nas-videos-on-phone-webdav-sftp-streaming-rcloneview
title: "透過 WebDAV 或 SFTP 在手機上觀看 NAS 中的影片 — 不用下載,不用媒體伺服器"
authors:
  - alex
description: "用 RcloneView Mobile 透過 WebDAV 或 SFTP 在手機上觀看 NAS 中的影片:新增 NAS,開啟資料夾,不用下載即可串流 MKV 或 MP4。"
keywords:
  - '透過 WebDAV 或 SFTP 在手機上觀看 NAS 中的影片'
  - '將 NAS 影片串流到 iPhone'
  - '將 NAS 影片串流到 Android'
  - '手機 WebDAV 影片播放器'
  - 'SFTP 影片播放器 iPhone Android'
  - '在手機上播放 Synology NAS 中的 MKV'
  - '不用 Plex 串流 NAS 影片'
  - 'Synology WebDAV 串流 App'
  - 'RcloneView Mobile 串流'
tags:
  - RcloneView
  - mobile
  - nas
  - webdav
  - sftp
  - media
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 透過 WebDAV 或 SFTP 在手機上觀看 NAS 中的影片 — 不用下載,不用媒體伺服器

:::tip[快速解答]

- 在 NAS 上開啟 WebDAV 或 SFTP,將它加入 RcloneView Mobile,開啟資料夾並點一下影片。**Streaming**(PLUS)會直接播放,不把檔案儲存到手機。
- 共四個步驟。請準備好 NAS 的位址、連接埠、使用者名稱和密碼。除了 NAS 自己的 WebDAV 或 SFTP 服務,不需要在 NAS 上安裝其他東西。
- 新增和瀏覽 NAS 免費;不下載直接播放屬於 PLUS。可從 [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) 或 [App Store](https://apps.apple.com/app/id6773249753) 取得 App。

:::

你的電影和家庭影片都在 NAS 上,由 Plex 或 Jellyfin 提供給電視播放。但有些檔案從未進入媒體庫:昨晚剛複製過去的片段、空拍素材、一個裝著原始錄影的資料夾。你想在手機上點一下就看,而不必掃描媒體庫,也不必先複製 8 GB。

<!-- truncate -->

## 開始之前

- 執行 iOS 15.0 或更新版本的 iPhone,或執行 Android 7.0 或更新版本的 Android 手機。
- 用於 Streaming (PLUS) 的授權。沒有授權時,App 會改為提供 **Download and open**。
- 一個能讀取影片資料夾的 NAS 使用者。只是觀看的話,唯讀權限就夠了。
- 大約十分鐘,其中大部分花在 NAS 這一側。

這是檔案播放器,不是 Plex 或 Jellyfin 用戶端:它播放你點選的檔案,不顯示海報或觀看清單。媒體伺服器可以繼續同時運作。

## WebDAV 或 SFTP:選一個

兩者都可以,只需要其中一個。連接埠為 Synology 的預設值,截至 2026 年 12 月。

| | WebDAV | SFTP |
|---|---|---|
| 開啟方式(Synology) | 安裝並開啟 WebDAV Server,然後 **Settings** > **HTTP/HTTPS** > **Enable HTTPS** ([Synology](https://kb.synology.com/en-us/DSM/help/WebDAVServer/webdav_server)) | **Control Panel** > **File Services** > **FTP** > **Enable SFTP service** ([Synology](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_ftp_sftp)) |
| 預設連接埠 | 5006(HTTPS)、5005(HTTP) | 22 |
| 填寫內容 | 包含連接埠的完整位址 | 主機、連接埠、使用者、密碼 |
| 適用情況 | NAS 有附有效憑證的主機名稱 | 你在家透過 IP 位址連線,或沒有憑證 |

如果 SMB 已經在執行,它是第三個選擇:此時路徑以共用名稱開頭([rclone SMB](https://rclone.org/smb/))。

## 設定

### 步驟 1 — 啟用 PLUS

1. 開啟 **Settings**,點一下 **Account** 下方的方框。
2. 在 iPhone 上,透過 App 內購買選擇 Plus Yearly 或 Plus Lifetime。在 Android 上,輸入授權金鑰,或從 RcloneView Desktop 進行 QR 匯入。

現在你應該會在該方框中看到 **PLUS** 標記。

### 步驟 2 — 新增 NAS

1. 在 **Home** 中開啟 **Add a cloud** 選擇畫面。其中列出 App 支援的 68 個雲端;在搜尋框中輸入 `WebDAV` 或 `SFTP`。
2. 填寫一個容易辨認的 **Remote name**,例如 `My NAS`。
3. 對於 WebDAV,在 **Url** 中填寫 `https://`、NAS 名稱和連接埠,例如 `https://nas.example.com:5006`,然後填寫 **User** 和 **Pass**。
4. 對於 SFTP,在 rclone 的 `host` 欄位中填寫 NAS 位址,例如 `192.168.1.20`,然後填寫 `user`、`port` 和 `pass`([rclone SFTP](https://rclone.org/sftp/))。
5. 點一下 **Save and verify**。

<img src="/support/images/en/captures/ios/add-cloud-webdav-form-ios-dark-01.png" alt="RcloneView Mobile 的 Add WebDAV 表單,Remote name 為 My NAS,Url 為範例位址,User 為 demo,Pass 欄位仍為空,底部有 Save and verify 按鈕" class="img-phone img-center" />

現在你應該會在 **Home** 的 "My clouds" 下看到 NAS。

如果 RcloneView Desktop 中已經有你的 NAS,就可以省去輸入。在桌面版中點擊 **Send to Mobile**,用手機掃描 QR 碼,並在代碼 60 秒後過期之前輸入 6 位數 PIN。

### 步驟 3 — 點一下影片

1. 開啟 NAS 並進入資料夾,例如 `Videos`。
2. 點一下檔案。支援 MP4、MOV、M4V、MKV、AVI、WebM、TS、M2TS、WMV、FLV 和 3GP。

現在你應該會看到畫面,其下方顯示檔案所在的資料夾和大小。

<img src="/support/images/en/captures/ios/video-player-ios-dark-01.png" alt="RcloneView Mobile 正在播放名為 Home NAS WebDAV 的遠端中 Videos 資料夾裡的空拍影片 Autumn bog from above.mkv,帶有進度列、速度 1.0x、Subtitles、Audio、鎖定和全螢幕按鈕" class="img-phone img-center" />

螢幕截圖使用的是示範伺服器。畫面下方的控制項:

- **Speed**:顯示 `1.0×` 的按鈕。
- **Subtitles**:為影片使用字幕檔。
- **Audio**:檔案有多種語言時切換音軌。
- **Lock controls** 和 **Full screen**:最後兩個按鈕。

電影看到一半關閉,稍後再點一下:App 會提供附時間的 "Resume from",或 "Start over"。

### 步驟 4 — 決定使用行動數據時的行為

1. 開啟 **Settings** 並捲動到 **Streaming**。
2. 開啟 **Play only on Wi-Fi**,即可阻止影片使用你的行動數據方案。關閉時,App 會在使用行動數據播放前詢問。
3. 看影集時保持 **Auto-play next item** 開啟;想在每個檔案後停止,就將它關閉。

<img src="/support/images/en/captures/ios/settings-ios-dark-01.png" alt="RcloneView Mobile 的 Settings,Streaming 區段顯示 Play only on Wi-Fi 關閉、Auto-play next item 開啟,以及 Clear resume history" class="img-phone img-center" />

現在,出門之前你想要的播放規則已經設定好了。

## 確認是否成功

1. 播放影片一分鐘,然後把進度列拖到中間。播放應從那裡繼續。
2. 離開影片後再次開啟。"Resume from" 應顯示你停下的時間。
3. 查看 **Download location**(iPhone 上為 **Files app > RcloneView**,Android 上為 Download/RcloneView)。影片不應出現在那裡:串流的媒體只保留在記憶體中。

**取得 RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## 離家時觀看

像 `192.168.1.20` 這樣的位址只存在於你的家用網路中。要在其他地方播放,NAS 需要一個能從外部連到的位址。Synology 的[外部存取指南](https://kb.synology.com/en-us/DSM/tutorial/Quick_Start_External_Access)介紹了 DDNS 主機名稱、連接埠轉送以及相應的安全性設定。此時請使用 HTTPS 的 WebDAV 或 SFTP,不要使用一般 HTTP,並在新增 NAS 時填寫該主機名稱。能否順暢播放則受家用網路上傳速度的限制。

## iPhone 與 Android

| | iPhone | Android |
|---|---|---|
| 取得 PLUS | App 內購買 | 授權金鑰,或從 RcloneView Desktop 進行 QR 匯入 |
| **Download** 的儲存位置 | Files app > RcloneView | Download/RcloneView |

在兩者上,離開 App 後畫面都會停止,聲音會繼續。

## 發生問題時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| 密碼正確,但 WebDAV 的 **Save and verify** 失敗 | `https://` 位址是 IP,或憑證屬於另一個名稱;rclone 會同時檢查憑證和主機名稱([rclone 文件](https://rclone.org/docs/#no-check-certificate)) | 使用憑證上的主機名稱,或透過 SFTP 新增 NAS |
| "Streaming is a PLUS feature" | 這支手機沒有 PLUS 授權 | 啟用它(步驟 1),或點一下 **Download and open** |
| "This format isn't supported" | 播放器無法處理該編解碼器 | 點一下 **Download and open in another app** |
| 影片能播放,但無法往後跳轉 | 伺服器沒有回報檔案大小 | 用另一種通訊協定新增同一台 NAS |
| 在沙發上可以,在火車上不行 | 用的是家用網路位址,或 **Play only on Wi-Fi** 已開啟 | 請參閱「離家時觀看」和步驟 4 |

## FAQ

**影片會經過你們的伺服器嗎?** 不會。手機直接連線到你的 NAS,沒有中介伺服器,也沒有帳戶。

**可以儲存一部電影在飛機上看嗎?** 可以。在播放器下方或檔案選單中點一下 **Download**。這是免費的,需要占用手機空間;串流本身不會保留離線副本。

## 哪些免費,哪些需要 PLUS

- 透過 WebDAV、SFTP 或 SMB 新增 NAS:免費。
- 瀏覽、**Download** 以及在其他 App 中開啟檔案:免費。
- 串流影片、音樂與照片:PLUS。

在 iPhone 上,PLUS 是 App 內購買。在 Android 上,用授權金鑰啟用,或從 RcloneView Desktop 進行 QR 匯入。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

同一個 NAS 遠端也能播放你的音樂:[在手機上播放 Dropbox 或 NAS 中的 FLAC](https://rcloneview.com/support/blog/play-flac-from-dropbox-on-phone-cloud-music-player-rcloneview)介紹了專輯和鎖定畫面控制。如果你使用 RcloneView Desktop,一個 QR 碼就能把它的所有遠端匯入手機,一份 PLUS 授權可同時用於兩個 App。

**取得 RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**來源:** [Synology: WebDAV Server](https://kb.synology.com/en-us/DSM/help/WebDAVServer/webdav_server) · [Synology: SFTP](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_ftp_sftp) · [Synology: 外部存取](https://kb.synology.com/en-us/DSM/tutorial/Quick_Start_External_Access) · [rclone: SFTP](https://rclone.org/sftp/)

---

**相關指南:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [在手機上播放 Dropbox 或 NAS 中的 FLAC](https://rcloneview.com/support/blog/play-flac-from-dropbox-on-phone-cloud-music-player-rcloneview)
- [將手機上的照片和檔案上傳到 NAS 或 S3 儲存貯體](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [不卡頓的 Plex 與 Jellyfin rclone 掛載](https://rcloneview.com/support/blog/media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview)

<CloudSupportGrid />
