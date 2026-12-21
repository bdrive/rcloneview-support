---
slug: you-are-already-syncing-a-personal-onedrive-on-this-computer-two-accounts-rcloneview
title: "\"You are already syncing a personal OneDrive on this computer\" — 仍然開啟第二個個人 OneDrive"
authors:
  - jay
description: "解決 \"You are already syncing a personal OneDrive on this computer\":把第二個個人 OneDrive 以獨立遠端加入 RcloneView,並掛載為磁碟機。"
keywords:
  - '"You are already syncing a personal OneDrive on this computer" - 仍然開啟第二個個人 OneDrive'
  - 一台電腦上兩個個人 OneDrive 帳戶
  - Windows 第二個個人 OneDrive 帳戶
  - OneDrive 只能一個個人帳戶
  - 將第二個 OneDrive 掛載為磁碟機代號
  - 同時開啟兩個 OneDrive 帳戶
  - rclone OneDrive 掛載 Windows
  - RcloneView OneDrive 掛載
  - OneDrive 桌面版 多個 Microsoft 帳戶
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - mount
  - windows
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# "You are already syncing a personal OneDrive on this computer" — 仍然開啟第二個個人 OneDrive

:::tip[快速解答]

- OneDrive 應用程式每位使用者只接受一個個人 Microsoft 帳戶。保持原狀,把第二個個人帳戶以獨立的 OneDrive 遠端加入 RcloneView,再掛載到另一個磁碟機代號。
- 兩個部分,大約十次點擊:第二個帳戶的瀏覽器登入,然後掛載。你需要第二個帳戶的密碼和一個空閒的磁碟機代號。不需要終端機。
- 新增遠端和手動掛載是 Free。每次應用程式啟動時自動重新掛載是 Auto mount(PLUS)。

:::

你有兩個個人 Microsoft 帳戶:也許是存有多年家庭照片的舊 Hotmail 地址,和現在使用的 Outlook.com 帳戶。OneDrive 應用程式已經在使用其中一個。當你嘗試新增第二個時,OneDrive 會顯示 "You are already syncing a personal OneDrive on this computer" 並阻止你,而切換帳戶就表示要取消第一個帳戶的連結。

<!-- truncate -->

## "You are already syncing a personal OneDrive on this computer" 是什麼意思

當你在 OneDrive 桌面應用程式中開啟 **Settings** > **Account** > **Add an account**,並以第二個個人 Microsoft 帳戶登入時,就會出現這則訊息。沒有任何東西壞掉。截至 2026 年 12 月,Microsoft 的[新增帳戶](https://support.microsoft.com/en-gb/topic/6b5e7a12-2d19-4438-89f4-bc8f4ba74d23)頁面說明,你可以擁有多個公司或學校帳戶,「但只能有一個個人 OneDrive 帳戶」,Windows 和 Mac 都一樣。

RcloneView 不會改變 OneDrive 應用程式或這項限制。它透過 rclone 本身的 OneDrive 後端與 OneDrive 溝通,因此你新增的每個帳戶都會成為擁有獨立登入的遠端。兩個個人帳戶就是並排的兩個遠端,每個都可以掛載為自己的磁碟機。

## 原因與解決方法

| 原因 | 如何檢查 | 解決方法 |
|---|---|---|
| OneDrive 應用程式已有一個個人帳戶 | OneDrive **Settings** > **Account** 列出了個人帳戶 | 保留它。把第二個帳戶加入 RcloneView 並掛載(見下方步驟) |
| 你需要在檔案總管中同時使用兩個帳戶 | 整天在 Windows 使用者或瀏覽器分頁之間切換 | 把第二個帳戶掛載到自己的磁碟機代號,例如 `O:` |
| 你需要離線使用第二個帳戶的檔案 | 你在沒有網路的地方用筆電工作 | 掛載會依需求取得檔案。改用 Sync 作業把需要的資料夾複製到本機資料夾(見 FAQ) |
| 你只是偶爾開啟第二個帳戶 | 每月下載幾次 | 在私密瀏覽視窗開啟 onedrive.com 就夠了,不需設定 |

## 逐步解決

這些步驟依照我們的指南 [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) 和 [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)。你需要在 Windows、macOS 或 Linux 上使用 RcloneView 1.7 或更新版本;截圖來自 Windows。

### 步驟 1 — 在瀏覽器中登出第一個帳戶

1. 開啟預設瀏覽器,前往 onedrive.com。
2. 如果顯示的是 OneDrive 應用程式已在使用的帳戶,請登出。

現在你應該看到沒有預先填入帳戶的 Microsoft 登入頁面。這很重要,因為 RcloneView 會在預設瀏覽器中開啟登入,而仍處於登入狀態的瀏覽器可能會直接沿用第一個帳戶。

### 步驟 2 — 將第二個個人帳戶新增為新遠端

1. 在 RcloneView 中開啟 **Remote** 分頁,點選 **New Remote**。
2. 從供應商清單中選擇 **Microsoft OneDrive**。**personal** 分頁可以縮小清單範圍。

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-01.png" alt="Windows 上的 RcloneView New Remote 供應商清單,帶有 all、personal、s3_compatible、servers、virtual 和 business 類別分頁" class="img-large img-center" />

3. 在 **Remote name** 中輸入能區分帳戶的名稱,例如 `OneDrive-Family`。保持 **Show advanced options** 關閉。
4. 點選 **Add Remote**。瀏覽器會開啟 Microsoft 登入頁面。
5. 使用**第二個**個人帳戶登入並接受權限。

現在你應該看到 `OneDrive-Family` 在 RcloneView 的檔案總管窗格中開啟,顯示第二個帳戶的資料夾。OneDrive 應用程式中的第一個帳戶不受影響。

### 步驟 3 — 將第二個帳戶掛載到空閒的磁碟機代號

1. 在 `OneDrive-Family` 窗格中,開啟你想作為磁碟機最上層的資料夾;若要整個帳戶,則停留在根目錄。
2. 點選窗格工具列中的 **Mount folder** 圖示。掛載視窗開啟,遠端路徑已填好。
3. 選擇 **Standard** 卡片("For opening and saving files, such as documents and photos")。
4. 開啟 **Mount location**,選擇一個未被使用的代號,例如 `O:`。已被本機磁碟和其他掛載使用的代號會在清單中標示。

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-02.png" alt="Windows 上的 Mount location 下拉清單列出磁碟機代號,C: 與 D: 為本機磁碟機,M: 已被 Google Drive 掛載使用" class="img-large img-center" />

5. 在 **Volume name** 中輸入 `OneDrive Family`,讓檔案總管顯示易讀的標籤。
6. 點選 **Save and mount**。

現在你應該在檔案總管中看到 `O:`,就在一般 OneDrive 資料夾旁邊。在 macOS 和 Linux 上,**Mount location** 是資料夾路徑而不是代號;請用 **Browse** 選擇一個空資料夾。

**Cache mode** 保持預設值 `writes`。你開啟的檔案會依需求從雲端取得,你儲存的檔案會先寫入本機快取,然後再上傳。

## 確認已解決

1. 開啟 **Remote** 分頁,點選 **Mount Manager**。
2. 找到 `OneDrive-Family` 這一列。**Status** 應為 **Mounted**,**Mount point** 應顯示 `O:`。

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Windows 上的 Mount Manager 有兩列 Mounted:帶 Media streaming 標籤、位於 M: 的 Google Drive:/Music,以及位於 P: 的 Home NAS:/Family Photos" class="img-large img-center" />

截圖顯示的是另外兩個遠端;你的清單會顯示位於 `O:` 的 `OneDrive-Family`。

3. 在檔案總管中開啟 `O:`,開啟一張照片或一份文件。短暫下載後應能開啟。
4. 把一個小測試檔案儲存到 `O:`,然後以第二個帳戶登入 onedrive.com 查看。檔案應出現在那裡。

現在兩個個人帳戶都在同一台電腦上開啟:第一個在 OneDrive 應用程式中,第二個是 `O:`。

<RvCta title="一台電腦上兩個個人 OneDrive" subtitle="把每個 Microsoft 帳戶以獨立遠端加入 RcloneView,在不更動 OneDrive 應用程式的情況下把第二個帳戶掛載到磁碟機代號。" bullets={["在瀏覽器中登入 OneDrive", "手動掛載到任何空閒代號", "啟動時 Auto mount (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 下次如何避免

手動掛載在重新啟動後會消失,需要從 **Mount Manager** 或系統匣圖示重新掛載。要讓 `O:` 自動回來,請為此掛載開啟 **Auto mount**(PLUS — 包含在 14 天免費試用中):

1. 在 **Mount Manager** 中,開啟 `OneDrive-Family` 列的 ⋯ 選單並選擇 **Edit**。
2. 開啟 **Auto mount** 並點選 **Save**。

現在你應該看到該列在 **Auto** 欄中被標示。如果 RcloneView 啟動後掛載不見了,Mount Manager 會將其標為 **Disconnected**("Auto mount is on, but this is not mounted"),方便你發現。在一般設定中開啟 **Launch at login**,登入 Windows 時應用程式和掛載就會一起啟動。

## FAQ

**這會像 OneDrive 應用程式那樣把第二個帳戶的檔案同步到電腦嗎?** 不會。掛載不是離線同步:檔案留在雲端,開啟時才下載。如果需要幾個資料夾的離線副本,請建立一個從 `OneDrive-Family` 到本機資料夾的單向 Sync 作業(Free)。依排程執行該作業屬於 Job Scheduling(PLUS)。

**可以新增第三個或第四個個人帳戶嗎?** 可以。每個帳戶就是多一個擁有自己名稱和磁碟機代號的遠端。

**可以在兩個帳戶之間複製檔案嗎?** 可以。在兩個窗格中開啟兩個遠端並拖曳檔案,或建立一個 Copy 作業。

## 仍然無法解決?

如果登入或掛載失敗,請收集記錄檔:

1. 開啟 **Settings** > **Embedded Rclone**,勾選 **Enable rclone Logging**。
2. 將 **Log level** 設為 **DEBUG**,然後點選 **Restart Embedded Rclone**。
3. 重複失敗的步驟。
4. 點選 **Open log folder**,把最新的記錄檔寄到 rcloneview@bdrive.com,或把錯誤行張貼到 [RcloneView 論壇](https://forum.rcloneview.com)。

## 哪些免費,哪些需要 PLUS

- 透過 OneDrive 瀏覽器登入的 New Remote:Free。
- 手動掛載、Mount Manager 和系統匣掛載選單:Free。
- 手動執行的單向 Sync 和 Copy 作業:Free。
- 啟動時 Auto mount:PLUS。
- Job Scheduling:PLUS。

PLUS 功能包含在 14 天免費試用中。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

兩個帳戶都開啟後,你可以按資料夾把檔案從一個帳戶移到另一個。[Remote Manager](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager) 說明之後如何重新命名或編輯遠端。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源:** [Microsoft 支援:如何在 Microsoft OneDrive 中新增帳戶](https://support.microsoft.com/en-gb/topic/6b5e7a12-2d19-4438-89f4-bc8f4ba74d23) · [rclone OneDrive 後端](https://rclone.org/onedrive/)

---

**相關指南:**

- [將雲端儲存掛載為本機磁碟機](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [自動登入(OneDrive、Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [將 OneDrive 公司帳戶檔案移到個人 OneDrive](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview)
- [修正啟動時 Auto mount 無法運作](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)
- [讓掛載的 Google Drive 像 Drive for Desktop 一樣:快取設定](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)

<CloudSupportGrid />
