---
slug: sftp-no-supported-methods-remain-nas-fix-rcloneview
title: "SFTP \"unable to authenticate ... no supported methods remain\" — NAS 與伺服器的解決方法"
authors:
  - morgan
description: "SFTP 顯示 unable to authenticate, no supported methods remain？先看錯誤中的方括號，再到 RcloneView 修正 NAS 的密碼或 SSH 金鑰。"
keywords:
  - 'SFTP "unable to authenticate ... no supported methods remain"'
  - 'ssh handshake failed unable to authenticate'
  - 'attempted methods none password'
  - 'attempted methods none publickey'
  - 'rclone SFTP no supported methods remain'
  - 'Synology SFTP 登入失敗'
  - 'rclone SFTP key_file'
  - 'NAS SFTP 密碼或 SSH 金鑰'
  - 'RcloneView SFTP 登入失敗'
tags:
  - RcloneView
  - sftp
  - nas
  - synology
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# SFTP "unable to authenticate ... no supported methods remain" — NAS 與伺服器的解決方法

:::tip[快速解答]

- 伺服器有回應，但拒絕了您的登入。請看 "attempted methods" 後面方括號中的字：`password` 表示密碼被拒絕，`publickey` 表示金鑰被拒絕，只有 `none` 則表示伺服器不接受您設定的登入方式。
- 在 RcloneView 中開啟 **Edit Remote**，更正 **user** 和 **pass**，或改用金鑰檔案，然後重新開啟遠端。修正密碼不需要終端機。
- SFTP 遠端和登入失敗保護都是免費的。

:::

您正透過 SFTP 將電腦連線到 NAS，以便把其中的資料夾複製到雲端。位址正確，NAS 也開著，卻還是得到一長行以 "no supported methods remain" 結尾的訊息。用同樣的資料重試沒有用，而且在 NAS 上還可能讓您的電腦被封鎖。

<!-- truncate -->

## "unable to authenticate ... no supported methods remain" 是什麼意思

完整的訊息如下：

```text
NewFs: couldn't connect SSH: ssh: handshake failed: ssh: unable to authenticate, attempted methods [none password], no supported methods remain
```

SFTP 在 SSH 上運作，這一行來自 RcloneView 內部的引擎 rclone。您的電腦已經連到伺服器，所以主機和連接埠確實通往一個 SSH 服務。失敗的是登入：遠端能提供的每種方式都已用盡。

rclone 可以用密碼、金鑰檔案或 ssh-agent 登入（[rclone SFTP 文件](https://rclone.org/sftp/)，截至 2026 年 12 月）。方括號列出了它嘗試過的方式。我們用 rclone 1.76 和測試伺服器確認了每種情況：

| 方括號中的內容 | 發生了什麼 | 前往 |
|---|---|---|
| `[none password]`，後面有時還有 `keyboard-interactive` | 送出了密碼，但被拒絕 | 步驟 2 和 3 |
| `[none publickey]` | 提供了金鑰，但被拒絕 | 步驟 4 |
| `[none]` | 伺服器不接受您設定的方式，例如在只接受金鑰的伺服器上使用密碼 | 步驟 4 |

`none` 一定會出現。它是詢問伺服器接受哪些方式的第一個請求。

## 原因與解決方法

| 原因 | 如何檢查 | 解決方法 |
|---|---|---|
| 密碼錯誤或已過時 | 用同一帳號登入 NAS 網頁 | 在 **pass** 中重新輸入（步驟 2） |
| 使用者名稱錯誤 | **user** 顯示的是您電腦的使用者名稱 | 輸入 NAS 帳號名稱（步驟 2） |
| 該帳號無權使用 SFTP | 其他帳號可以連線 | 在 NAS 上允許它（步驟 3） |
| 伺服器只接受金鑰 | 方括號顯示 `[none]` | 新增金鑰檔案（步驟 4） |
| 伺服器不認得您的金鑰 | 方括號顯示 `[none publickey]` | 為該帳號登錄公開金鑰（步驟 4） |
| 密碼被直接貼到 `rclone.conf` 或 Docker 檔案中 | 遠端不是在表單中建立的 | 在 **Edit Remote** 中輸入，或先用 `rclone obscure` 處理 |
| 伺服器只允許特定網路 | 在某個網路可用，在另一個網路不可用 | 請管理員允許您的位址 |

最後兩種來自真實案例。一位 Synology 使用者為 Docker 磁碟區[以 base64 編碼了密碼](https://forum.rclone.org/t/cannot-mount-sftp-volume-with-docker-compose/53016)，得到的建議是改用 `rclone obscure`。在另一個討論串中，rclone 論壇的一位使用者回報，雖然記錄指向密碼，但[在 SFTP 伺服器端允許其網路](https://forum.rclone.org/t/unable-to-connect-to-sftp-no-supported-methods-remain/52976)後錯誤就消失了。

## 逐步修正

您需要 NAS 或伺服器的帳號名稱、它的密碼或私密金鑰，以及安裝在自己電腦上的 RcloneView 1.7 或更新版本。RcloneView 是透過網路連線的桌面應用程式，請不要安裝在 NAS 上。

### 步驟 1 — 閱讀訊息，先不要按 Retry

1. 在 Explorer 窗格中開啟 SFTP 遠端。密碼被拒絕時會顯示 **Sign-in failed**，下方是 rclone 的訊息。
2. 記下方括號中的字。

現在您應該會在訊息下方看到 **Edit Remote** 和 **Retry**。

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-01.png" alt="RcloneView 的 Explorer 窗格開啟 SFTP 遠端 Office NAS，顯示 Sign-in failed、訊息 ssh: unable to authenticate, attempted methods none password, no supported methods remain，以及 Edit Remote 和 Retry 按鈕" class="img-large img-center" />

用同一個密碼每重試一次，就多一次登入失敗。失敗次數過多時，Synology 的自動封鎖（Auto Block）功能會封鎖該 IP 位址（[Synology](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection)，截至 2026 年 12 月）。RcloneView 1.6 及更新版本只檢查一次密碼，被拒絕後就會停止。同一台電腦上的其他工具可能會繼續嘗試，請先暫停它們。

### 步驟 2 — 更正使用者名稱和密碼

1. 按一下 **Edit Remote**。
2. 檢查 **user**。rclone 預設填入您電腦的使用者名稱，而它往往不是 NAS 帳號。
3. 清空 **pass** 並手動輸入密碼。複製的密碼結尾可能帶有空格。
4. 檢查 **host** 和 **port**。SFTP 的預設值是 `22`，但 NAS 可能使用自訂連接埠。
5. 儲存變更並重新開啟遠端。

現在您應該能看到 NAS 的資料夾。這些欄位與 **Add SFTP** 表單中的相同：

<img src="/support/images/en/captures/macos/new-remote-sftp-mac-dark-01.png" alt="RcloneView 的 Add SFTP 表單，Remote name 為 Synology SFTP，host 為 192.168.1.20，port 為 22，user 為 demo，空白的 pass 欄位說明為 SSH password, leave blank to use ssh-agent，並有 Show advanced options 連結" class="img-large img-center" />

如需建立新連線，請依照 [SFTP 設定指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)操作。

### 步驟 3 — 在 NAS 上允許該帳號使用 SFTP

如果密碼在 NAS 網頁上有效，在這裡卻無效，請檢查該帳號的權限。在 Synology DSM 7 上：

1. 前往 **Control Panel** > **File Services** > **FTP**，找到 SFTP 區段。**Enable SFTP service** 應已勾選，連接埠應與遠端一致。
2. 前往 **Control Panel** > **User & Group**，選取該帳號並按一下 **Edit**。
3. 確認該帳號未被停用，而且其應用程式權限允許 SFTP。如果帳號屬於多個群組，請查看是否有拒絕（Deny）：[在 Synology 上，拒絕優先於允許](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_user_create)。

現在您應該可以用 **Retry** 開啟遠端。如果是 Linux 伺服器，請向管理員詢問 `PasswordAuthentication` 和 `AllowUsers`。前者用來開啟或關閉密碼登入，後者限制誰可以登入（[sshd_config 手冊](https://man.openbsd.org/sshd_config)）。

### 步驟 4 — 另一種方法：改用金鑰登入

當方括號顯示 `[none]` 或 `[none publickey]` 時使用此方法。

1. 確認 **公開** 金鑰（`.pub` 檔案）已在伺服器上為 **user** 中的帳號登錄。Synology 的[金鑰組教學](https://kb.synology.com/en-us/DSM/tutorial/How_to_log_in_to_DSM_with_key_pairs_as_admin_or_root_permission_via_SSH_on_computers)以管理員帳號為例說明做法。該過程需要使用終端機。
2. 在 **Edit Remote** 中清空 **pass**，然後按一下 **Show advanced options**。
3. 在 `key_file` 中輸入 **私密** 金鑰的完整路徑，例如 `C:\Users\you\.ssh\id_rsa` 或 `~/.ssh/id_rsa`。
4. 儲存變更並重新開啟遠端。

現在您應該能看到資料夾。如果訊息變成 "no key found"，表示路徑指向了 `.pub` 檔案或不是金鑰的檔案。

如果您的金鑰有密碼片語，請在 `key_file_pass` 中輸入。[rclone 文件](https://rclone.org/sftp/)（截至 2026 年 12 月）表示，較新 OpenSSH 格式的密碼片語保護金鑰無法使用，但在我們用 rclone 1.76 進行的測試中可以開啟。如果您的金鑰被拒絕，請將它載入電腦的 ssh-agent，並讓 **pass** 和 `key_file` 留空。在 Windows 上，rclone 支援的代理程式只有 PuTTY 的 Pageant。

## 確認已修正

1. 開啟遠端並進入一個共用資料夾，應能列出檔案。
2. 在 **Remote** 分頁中開啟 **Remote Manager**。密碼被拒絕的遠端，會在其他遠端顯示儲存空間的位置帶有 **Sign-in failed** 標記。您的遠端應該不再有這個標記。

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-02.png" alt="RcloneView 的 Remote Manager，MEGA、Google Drive 和 Home NAS 顯示儲存空間用量圓環，SFTP 遠端 Office NAS 顯示鎖頭圖示和需要留意的 Sign-in failed 標記" class="img-large img-center" />

3. 將一個小檔案複製到 NAS，再複製回來。這可以證明該帳號既能讀取也能寫入。

<RvCta title="看清 NAS 拒絕登入的原因" subtitle="RcloneView 直接顯示 rclone 的訊息，旁邊就是 Edit Remote 按鈕，而且密碼被拒絕一次後就會停止。" bullets={["SFTP、FTP、WebDAV 和 SMB 遠端", "在同一個表單中使用金鑰檔案或密碼", "在 Windows、macOS 和 Linux 上免費"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 下次如何預防

- **為複製另外建立一個 NAS 帳號。** 這樣變更您自己的密碼就不會讓遠端失效。
- **變更密碼後更新每個遠端。** 同一台 NAS 的 SFTP 遠端和 SMB 遠端各自保存一份密碼。
- **失敗時收到通知。** 如果您用 Job Scheduling (PLUS — 包含在 14 天免費試用中) 在夜間複製 NAS，也請開啟電子郵件通知。使用自己的 SMTP 伺服器時免費。Remote Control (PLUS) 會將工作狀態傳送到 Slack、Discord 或 Telegram。

## 仍未解決？

1. 在設定中開啟 **Embedded Rclone**，勾選 **Enable rclone Logging**。
2. 將 **Log level** 設為 **DEBUG**，然後重新啟動內建的 rclone。
3. 開啟一次遠端，然後按一下 **Open log folder**。
4. 移除主機名稱和使用者名稱，並將 "handshake failed" 前後的幾行張貼到 [forum.rcloneview.com](https://forum.rcloneview.com)。

也可以索取伺服器本身的記錄。其中通常記載了拒絕登入的原因，而用戶端看不到這些內容。

## FAQ

**同樣的登入資料在 WinSCP 中可用，為什麼這裡不行？** 請比較兩個應用程式送出的內容：使用者名稱、連接埠，以及 WinSCP 是否使用了已儲存的金鑰。也請確認兩者在同一台電腦上執行，因為只允許特定位址的伺服器會對兩台機器有不同的處理。

**已經連上了，但 rclone 指令在我的 Synology 上出現奇怪的失敗，為什麼？** 路徑請以斜線開頭，例如 `rclone lsd "Synology SFTP:/"`。[rclone 文件](https://rclone.org/sftp/)將 Synology 列為需要開頭 `/` 的伺服器。

**"connection refused" 是同一個問題嗎？** 不是。那種情況下登入根本沒有開始。請參閱[修正 SFTP 連線被拒絕和逾時錯誤](https://rcloneview.com/support/blog/fix-sftp-connection-refused-timeout-rcloneview)。

## 哪些免費，哪些需要 PLUS

- 使用密碼或金鑰的 SFTP 遠端：免費。
- 登入失敗保護、**Edit Remote** 和 **Retry**：免費。
- 透過自己的 SMTP 伺服器傳送電子郵件通知：免費。
- Job Scheduling：PLUS。
- Remote Control（Slack、Discord、Telegram）：PLUS。

PLUS 功能包含在 14 天免費試用中。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

NAS 已經連上，就把它用起來：[Synology NAS 整合](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)介紹了如何將其資料夾複製到雲端。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源（截至 2026 年 12 月）：** [rclone: SFTP](https://rclone.org/sftp/) · [Synology: SFTP](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_ftp_sftp) · [Synology: 保護（自動封鎖）](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection) · [OpenSSH: sshd_config](https://man.openbsd.org/sshd_config)

---

**相關指南：**

- [SFTP 遠端設定](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [Synology 封鎖了您的 IP？解除、修正、重新連線](https://rcloneview.com/support/blog/synology-auto-block-ip-rclone-sign-in-failures-rcloneview)
- [在家實現 3-2-1 備份：一台 NAS 加一個雲端](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
