---
slug: smb-attempted-logon-is-invalid-nas-fix-rcloneview
title: "連線 NAS 時 SMB 出現 \"The attempted logon is invalid\" — 修正使用者、密碼或網域"
authors:
  - robin
description: "NAS 上的 SMB 錯誤 \"The attempted logon is invalid\" 表示伺服器拒絕了使用者、密碼或網域。在 RcloneView 中找出填錯的欄位並更正。"
keywords:
  - '連線 NAS 時 SMB "The attempted logon is invalid"'
  - 'couldn''t connect SMB response error'
  - 'rclone SMB 驗證錯誤'
  - 'rclone SMB bad username or authentication information'
  - 'STATUS_LOGON_FAILURE NAS'
  - 'rclone SMB 網域 WORKGROUP'
  - 'Synology SMB 登入失敗'
  - 'SMB 共用在 Windows 可用但在 rclone 無法使用'
  - 'RcloneView SMB 遠端'
tags:
  - RcloneView
  - smb
  - nas
  - synology
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 連線 NAS 時 SMB 出現 "The attempted logon is invalid" — 修正使用者、密碼或網域

:::tip[快速解答]

- NAS 有回應,但拒絕了登入。開啟 **Edit Remote**,在 **user** 中填寫 NAS 帳號,在 **pass** 中重新輸入真正的密碼;除非你的 NAS 已加入 Windows 網域,否則把 **domain** 改回 `WORKGROUP`。
- 共四個步驟。請準備好 NAS 的使用者名稱和密碼,並備妥管理員登入資訊,以防需要修改帳號本身。
- 本文的修正步驟全部免費,包括防止 RcloneView 反覆傳送被拒密碼的保護功能。

:::

你正在把 NAS 加入 RcloneView,想在雲端再存一份其中的資料夾。位址沒錯,共用資料夾在 Windows 或 Finder 中也能正常開啟,可是連線還是以登入錯誤收場。這樣範圍就縮小了:網路是通的,三個登入欄位中有一個與 NAS 的預期不符。

<!-- truncate -->

## "The attempted logon is invalid" 是什麼意思

rclone 是 RcloneView 內部的引擎,它給出的完整訊息如下:

```
couldn't connect SMB: response error: The attempted logon is invalid. This is either due to a bad username or authentication information.
```

後半句是伺服器自己的答覆。Microsoft 將這段文字列為狀態碼 `0xC000006D`,即 `STATUS_LOGON_FAILURE`([Microsoft NTSTATUS 值](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-erref/596a1078-e883-4972-9bbc-49e60bebca55),截至 2026 年 12 月)。因此不必再檢查網路線、防火牆和 445 連接埠:該位址上的機器收到了你的登入要求,並拒絕了它。

這個錯誤會在你開啟遠端時出現,也會在掛載或工作嘗試使用它時出現。在 RcloneView 1.6 或更新版本中,窗格會顯示 **Sign-in failed**、原因,以及 **Edit Remote** 和 **Retry** 按鈕。

有兩則相似的訊息,解決方法不同:

- "The user account has been automatically locked because too many invalid logon attempts…" 表示帳號已被鎖定。請先在 NAS 上解除鎖定。
- "The specified share name cannot be found on the remote server" 表示登入成功,但路徑中的共用名稱有誤。

## 原因與解決方法

| 原因 | 如何檢查 | 解決方法 |
|---|---|---|
| 密碼錯誤或已過期 | 用同一帳號登入 NAS 的網頁 | 在 **pass** 中重新輸入(步驟 2) |
| **user** 為空,或填的是電腦的使用者名稱 | 查看 **user** 欄位;留空時 rclone 會使用目前的使用者名稱([rclone SMB](https://rclone.org/smb/)) | 填寫 NAS 帳號名稱 |
| **domain** 不相符 | 看看是否填了 `localhost`、電腦名稱或以前公司的網域 | 設為 rclone 的預設值 `WORKGROUP`,或你真正的 Windows 網域 |
| `rclone.conf` 中的密碼是手動寫入的 | 你或某個指令碼編輯過該檔案 | 在表單中重新輸入密碼,而不是在檔案中 |
| 該帳號無權使用 SMB | 同樣的登入在 Windows 或 Finder 中也失敗 | 在 NAS 上允許該帳號使用 SMB(步驟 4) |
| 嘗試在沒有登入資訊的情況下連線 | **user** 和 **pass** 都為空 | 使用帳號;如需訪客存取,填寫 `guest` 並將密碼留空 |

## 逐步修正

RcloneView 是一款透過網路存取 NAS 的桌面應用程式。以下步驟在你的電腦上進行,而不是在 NAS 上。

### 步驟 1 — 開啟被拒絕的遠端

1. 在 **Remote** 分頁中點擊 **Remote Manager**。
2. 找到標有 **Sign-in failed** 的卡片。如果你有多個 NAS 遠端,這裡能看出是哪個登入被拒絕。

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-02.png" alt="RcloneView 的 Remote Manager,其中 MEGA、Google Drive 和 Home NAS 卡片帶有用量環形圖,Office NAS 卡片顯示鎖頭圖示和 Sign-in failed" class="img-large img-center" />

3. 點擊 **Open**,在 Explorer 窗格中查看原因,然後點擊 **Edit Remote**。

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-01.png" alt="RcloneView 的 Explorer 窗格,顯示鎖頭圖示、Sign-in failed、登入被拒絕的原因,以及 Edit Remote 和 Retry 按鈕" class="img-large img-center" />

螢幕截圖中是一個 SFTP 遠端。SMB 遠端的畫面相同,只是 SSH 文字的位置會顯示上面的登入訊息。

現在你應該能看到該遠端的設定。其他開啟方式請參閱[新增和管理遠端儲存空間](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)。

### 步驟 2 — 更正 user、pass 和 domain

以下是 SMB 遠端的欄位,這裡以新增遠端的表單為例:

<img src="/support/images/en/captures/macos/new-remote-smb-mac-dark-01.png" alt="RcloneView 的 Add SMB / CIFS 表單,Remote name 為 Office NAS SMB,host 為 192.168.1.20,port 為 445,user 為 demo,pass 欄位為空,domain 為 WORKGROUP,並有 Add Remote 按鈕" class="img-large img-center" />

1. **host**:只填 NAS 的位址或名稱,例如 `192.168.1.20`。不要包含 `smb://`、反斜線和共用名稱。
2. **port**:`445`,除非你在 NAS 上改過。
3. **user**:在 NAS 上建立的帳號,例如 `backup`。只有當 NAS 上存在名稱和密碼都相同的帳號時,Windows 或 Mac 的使用者名稱才有效。
4. **pass**:清空後輸入真正的密碼。不要貼上 `rclone.conf` 中經過混淆的值。
5. **domain**:使用本機帳號的家用或小型辦公室 NAS 填 `WORKGROUP`。如果 NAS 已加入 Windows 網域,則填寫該網域的名稱。
6. 點擊 **Save**。

現在你應該回到 RcloneView,登入資訊已更新。

rclone 論壇上的兩則回報,原因分別是密碼和網域。一位使用者發現自己的密碼[在設定檔中沒有經過 obscure 處理](https://forum.rclone.org/t/authentication-error-if-i-try-to-connect-an-smb-server/43061),而 rclone 需要的正是那種形式。另一位使用者最初使用 `domain = localhost`,在 Windows 中能開啟共用資料夾,在 rclone 中卻不行,最後[表示原因是網域問題](https://forum.rclone.org/t/smb-share-working-in-windows-but-not-rclone/47320)。

### 步驟 3 — 在 RcloneView 之外嘗試同一登入

如果登入仍被拒絕,請查明問題出在帳號還是遠端。

- **Windows:** 開啟命令提示字元,把下面這行換成你自己的位址、共用和帳號後執行。`*` 會讓 Windows 詢問密碼([Microsoft: net use](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/gg651155%28v=ws.11%29),截至 2026 年 12 月)。

```
net use \\192.168.1.20\backup * /user:backup
```

- **macOS:** 在 Finder 中選擇 **Go** > **Connect to Server**,輸入 `smb://192.168.1.20`,並用同一帳號登入([Apple: 連接伺服器](https://support.apple.com/guide/mac-help/connect-mac-shared-computers-servers-mchlp1140/mac),截至 2026 年 12 月)。

請親自輸入登入資訊,不要以已經開啟的共用資料夾為準:那個視窗可能用的是另一個已儲存的帳號。

如果這次登入成功,請回到步驟 2,逐字核對 **user** 和 **domain**。如果這裡也失敗,請繼續步驟 4。

### 步驟 4 — 在 NAS 上檢查帳號

在執行 DSM 7 的 Synology 上(選單截至 2026 年 12 月),以管理員身分操作:

1. 前往 **Control Panel** > **File Services**,確認已勾選 **Enable SMB service**([Synology: SMB 設定](https://kb.synology.com/en-us/DSM/help/SMBService/smbservice_smb_settings))。
2. 前往 **Control Panel** > **Application Privileges**,選擇 SMB 並點擊 **Edit**。該帳號應為 **Allow**;使用者或群組上的 **Deny** 優先權更高([Synology: 應用程式權限](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/application_appprivilege))。
3. 如果不確定密碼,請為該帳號設定新密碼,然後重複步驟 2。

在其他品牌的 NAS 上,檢查同樣的三點:SMB 服務已開啟、帳號處於啟用狀態、帳號獲准使用 SMB。

## 確認已修正

1. 重新開啟該遠端,如果訊息仍在畫面上,則點擊 **Retry**。
2. 最上層應以資料夾形式列出 NAS 的共用。進入其中一個,確認能看到檔案。
3. 在 **Remote Manager** 中,**Sign-in failed** 標記應已消失。
4. 從 NAS 複製一個小檔案到本機資料夾。如果登入成功但某個共用打不開,表示該帳號沒有那個共用的權限。

<RvCta title="查看是哪個 NAS 登入被拒絕" subtitle="RcloneView 會顯示 NAS 拒絕密碼的原因,並帶你到需要更正的欄位。" bullets={["只檢查一次,隨後停止重新連線", "SMB、SFTP、FTP 和 WebDAV 遠端", "在 Windows、macOS 和 Linux 上免費"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 下次如何預防

- **建立一個僅用於備份的 NAS 帳號。** 這樣,變更你自己的密碼就不會再讓遠端失效。
- **變更密碼後更新每一個遠端。** 一台 NAS 可能同時有 SMB 遠端和 SFTP 遠端,各自儲存著密碼。
- **在執行失敗時收到通知。** 如果你用 Job Scheduling (PLUS — 包含在 14 天免費試用中)把 NAS 複製到雲端,凌晨 2 點不會有人盯著。請開啟電子郵件通知:使用自己的 SMTP 伺服器是免費的,而 RcloneView Email Relay (PLUS) 不需要設定 SMTP。

如果 NAS 在多次登入失敗後不再回應,那是另一個問題:請參閱 [Synology 封鎖了你的 IP?](https://rcloneview.com/support/blog/synology-auto-block-ip-rclone-sign-in-failures-rcloneview)

## 仍未解決?

1. 前往 Settings > **Embedded Rclone**,勾選 **Enable rclone Logging**。
2. 將記錄層級設為 **DEBUG**,然後點擊 **Restart Embedded Rclone**。這會停止執行中的掛載和傳輸。
3. 開啟一次 SMB 遠端以重現錯誤。
4. 點擊 **Open log folder**,尋找包含 `couldn't connect SMB` 的那一行。

把那一行、你的 NAS 型號和 **domain** 的值張貼到 [RcloneView 論壇](https://forum.rcloneview.com)。請先刪除使用者名稱和位址。

## FAQ

**共用資料夾在 Windows 中能開啟,為什麼這裡不行?** Windows 可能使用已儲存的認證或另一個網域登入。請把它使用的帳號與遠端中的 **user** 和 **domain** 進行比較。

**可以改用 SFTP 或 WebDAV 嗎?** 可以,只要 NAS 提供這些服務。兩者在 RcloneView 中都免費,而且沒有會填錯的 **domain** 欄位:[SFTP 設定](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)。

## 哪些免費,哪些需要 PLUS

- SMB、SFTP 和 WebDAV 遠端:免費。
- 帶有 **Edit Remote** 和 **Retry** 的登入失敗保護:免費。
- 透過自己的 SMTP 伺服器傳送電子郵件通知:免費。
- Job Scheduling 和 RcloneView Email Relay:PLUS。

PLUS 功能包含在 14 天免費試用中。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

共用資料夾能開啟後,就為它們再存一份副本:[在家實現 3-2-1 備份](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)介紹了從 NAS 遠端到雲端副本的過程。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源:** [Microsoft: NTSTATUS 值](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-erref/596a1078-e883-4972-9bbc-49e60bebca55) · [rclone: SMB](https://rclone.org/smb/) · [Synology: SMB 設定](https://kb.synology.com/en-us/DSM/help/SMBService/smbservice_smb_settings) · [Synology: 應用程式權限](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/application_appprivilege)

---

**相關指南:**

- [Synology NAS 整合:自動偵測、設定和檔案傳輸](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [在 RcloneView 中新增和管理遠端儲存空間](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [在家實現 3-2-1 備份:一台 NAS 加一個雲端](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [將 SFTP 和 SMB 掛載為本機磁碟機](https://rcloneview.com/support/blog/mount-sftp-smb-local-drive-rcloneview)

<CloudSupportGrid />
