---
slug: synology-auto-block-ip-rclone-sign-in-failures-rcloneview
title: "Synology 封鎖了你的 IP?停止反覆的 rclone 登入失敗 — 解除封鎖、修正、重新連線"
authors:
  - kai
description: "rclone 反覆登入失敗後,Synology 封鎖了你的 IP?在 DSM 中解除封鎖,在 RcloneView 中更正已儲存的密碼,並防止再次發生。"
keywords:
  - Synology 封鎖了你的 IP?停止反覆的 rclone 登入失敗
  - Synology 自動封鎖 IP 位址
  - Synology 解除封鎖 IP 位址
  - rclone Synology 登入失敗
  - rclone SFTP unable to authenticate Synology
  - Synology 允許清單 IP
  - NAS 封鎖備份電腦
  - rclone 密碼錯誤 IP 被封鎖
  - RcloneView Synology NAS
tags:
  - RcloneView
  - synology
  - nas
  - sftp
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Synology 封鎖了你的 IP?停止反覆的 rclone 登入失敗 — 解除封鎖、修正、重新連線

:::tip[快速解答]

- 暫停所有仍在使用舊密碼的程式,在 DSM 的封鎖清單中移除你電腦的 IP 位址,然後在 RcloneView 中透過 **Edit Remote** 更正密碼。
- 共五個步驟,不需要終端機。你需要 DSM 管理員帳號和另一台裝置,因為被封鎖的電腦可能無法開啟 DSM。
- 對於 SFTP、FTP、WebDAV 和 SMB 遠端,RcloneView 1.6 或更新版本在密碼被拒絕一次後就會停止,不會繼續累積失敗次數。此保護功能免費。

:::

星期五有人變更了辦公室 Synology 的密碼。到了星期一,夜間備份失敗,備份電腦打不開共用資料夾,而其他人都能正常使用,唯獨從這台電腦看 NAS 像是當機了。NAS 沒有問題。它收到舊密碼的次數太多,於是封鎖了傳送密碼的電腦。

<!-- truncate -->

## 為什麼一個舊密碼會讓電腦被封鎖

DSM 的自動封鎖功能會封鎖在設定分鐘數內登入失敗超過設定次數的 IP 位址。它涵蓋 SSH、FTP、SMB、WebDAV 以及 DSM 本身等([Synology 知識中心](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection),截至 2026 年 12 月)。

即使沒有人碰鍵盤,備份工具也可能達到這個次數。rclone 預設會對失敗的同步嘗試 3 次([rclone 文件](https://rclone.org/docs/)),之後指令碼或排程工作又會從頭再來。

從 1.6 版開始,RcloneView 的處理方式不同:它只檢查一次密碼登入,如果 NAS 拒絕,就停止連線並告訴你。從 1.7 版開始,從 Mount Manager 或工作視窗啟動的掛載和工作也會提供同樣的 **Edit Remote** 和 **Retry** 按鈕。

## 開始之前

- **一個 DSM 管理員帳號**,或擁有該帳號的人。
- **另一台裝置**,IP 位址要不同,例如辦公室的另一台電腦,用來開啟 DSM。
- 備份所用的**目前 NAS 使用者名稱和密碼**。
- **被封鎖電腦的 IP 位址**,可在其網路設定中查看。如果透過網際網路連線,NAS 看到的則是你辦公室或家裡的公用位址。
- **RcloneView 1.7 或更新版本**,安裝在 Windows、macOS 或 Linux 電腦上。它是透過網路存取 NAS 的桌面應用程式,不需要安裝在 Synology 上。

## 步驟 1 — 停止所有仍在使用舊密碼的程式

如果先解除封鎖,下一次嘗試可能會讓你立刻回到清單中。

1. 在 RcloneView 的 **Transfer** 分頁中,取消與這台 NAS 相關的執行中工作。
2. 在 **Remote** 分頁中開啟 **Mount Manager**,卸載指向這台 NAS 的磁碟機。
3. 暫停同一台電腦上會登入 NAS 的 rclone 指令碼、排程工作和其他同步工具。
4. 如果被封鎖的是公用位址,請對該網路連線下的每台裝置都這樣做。它們共用一個位址,任何一台都可能觸發封鎖。

現在這台電腦上應該沒有任何程式在嘗試連線到 NAS。

## 步驟 2 — 從 DSM 封鎖清單中移除你的 IP 位址

以下步驟依據 Synology 官方的 DSM 7 說明頁面:

1. 在另一台裝置上,以管理員身分登入 DSM。
2. 前往 **Control Panel** > **Security** > **Protection**。
3. 點擊 **Allow/Block List**,開啟 **Block List** 分頁。
4. 選擇你電腦的 IP 位址,然後點擊 **Remove**。

現在清單中應該沒有你的位址了。另外看一下 **Enable block expiration**:在 **Unblock after (days)** 中填入數值後,以後的封鎖會在相應天數後自行解除。

如果你的位址不在清單中,則原因不是自動封鎖。請改看[修正 SFTP 連線遭拒和逾時錯誤](https://rcloneview.com/support/blog/fix-sftp-connection-refused-timeout-rcloneview)。

## 步驟 3 — 找出密碼被拒絕的遠端

1. 在 RcloneView 的 **Remote** 分頁中,點擊 **Remote Manager**。
2. 尋找在本應顯示儲存空間圖表的位置顯示 **Sign-in failed** 的卡片。

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-02.png" alt="RcloneView 的 Remote Manager,三個正常的遠端顯示儲存空間圖表,SFTP 遠端 Office NAS 顯示鎖頭圖示和 Sign-in failed" class="img-large img-center" />

3. 點擊該卡片上的 **Open** 查看原因。Explorer 窗格會顯示 rclone 的訊息,下方有 **Edit Remote** 和 **Retry**。

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-01.png" alt="RcloneView 的 Explorer 窗格,Office NAS 顯示 Sign-in failed、訊息 ssh: unable to authenticate, attempted methods none password,以及 Edit Remote 和 Retry 按鈕" class="img-large img-center" />

這是 SFTP 的範例,具體措辭因通訊協定和伺服器而異。"Unable to authenticate" 表示 NAS 有回應,但拒絕了密碼。逾時表示它完全沒有回應,位址被封鎖時可能就是這種表現:rclone 論壇的一位使用者在主機商封鎖其 IP 後,[反映只看到逾時錯誤](https://forum.rclone.org/t/how-to-make-rclone-slow-ftp/26905)。

先不要點擊 **Retry**。密碼仍然錯誤時,這只會多一次登入失敗。

## 步驟 4 — 更正密碼

1. 點擊 **Edit Remote**(或 **Remote Manager** 中卡片上的 **Edit**)。
2. 檢查 **user**。它必須是 NAS 帳號名稱,而不是你電腦的使用者名稱。
3. 在 **pass** 中輸入新密碼。
4. 對照下表檢查 **host** 和 **port**,然後點擊 **Save**。

| 連線 | 填寫內容 | 常用連接埠 |
|---|---|---|
| SFTP | **host**:NAS 位址,例如 `192.168.1.20` | 22 |
| SMB / CIFS | **host**:NAS 位址;**domain**:`WORKGROUP`,除非你的辦公室使用其他值 | 445 |
| WebDAV | **url**:包含連接埠的完整位址,例如 `https://abc.synology.me:5006` | 在 URL 中 |

如果 DSM 使用其他連接埠,請填寫該連接埠。**Add SFTP** 表單中也有相同的欄位:

<img src="/support/images/en/captures/macos/new-remote-sftp-mac-dark-01.png" alt="RcloneView 的 Add SFTP 表單,Remote name 為 Synology SFTP,host 為 192.168.1.20,port 為 22,user 為 demo,pass 欄位為空" class="img-large img-center" />

重新開啟該遠端,如果訊息仍在顯示,則點擊 **Retry**。現在你應該能看到 NAS 資料夾。對每個帶有 **Sign-in failed** 標記的遠端重複此操作:一台 NAS 往往同時有 SFTP 遠端和 SMB 遠端,各自儲存著密碼。欄位詳情:[SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)、[WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)。

## 步驟 5 — 防止備份電腦再次被封鎖

選擇適合你辦公室的做法:

- **將電腦加入允許清單。** 在同一個 DSM 視窗中開啟 **Allow List** 分頁,點擊 **Create** > **Add IP address** 並輸入其位址。僅對使用固定位址的可信任電腦這樣做。
- **在辦公室內部使用 SMB。** Synology 表示,SMB 用戶端會自行嘗試登入,因此自動封鎖會忽略每個位址最初幾次的 SMB 失敗,並且只封鎖公用位址([同一頁面](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection))。要新增它,請點擊 **New Remote**,選擇 **SMB / CIFS**,填寫表單並點擊 **Add Remote**:

<img src="/support/images/en/captures/macos/new-remote-smb-mac-dark-01.png" alt="RcloneView 的 Add SMB / CIFS 表單,Remote name 為 Office NAS SMB,host 為 192.168.1.20,port 為 445,user 為 demo,pass 欄位為空,domain 為 WORKGROUP" class="img-large img-center" />

- **為備份設定專用的 NAS 帳號,** 這樣同事變更密碼就不會影響備份。

請保持自動封鎖開啟:它可以阻止陌生人猜測密碼。

## 確認是否成功

1. 在 Explorer 中開啟該遠端並進入一個共用資料夾。應該能列出檔案。
2. 在 **Remote Manager** 中,卡片應不再顯示 **Sign-in failed**。
3. 點擊 **Job Manager**,選擇備份工作並點擊 **Run**。然後點擊其 **History** 圖示:最近一次執行應顯示為 **Completed**。
4. 為指令碼和其他同步工具換上新密碼,逐一重新啟用。隔天再檢查一次 DSM 封鎖清單。

<RvCta title="別讓一個舊密碼把你拒於門外" subtitle="RcloneView 只檢查一次 NAS 密碼,被拒絕時就停止,並顯示需要更正的遠端。" bullets={["適用於 SFTP、FTP、WebDAV 和 SMB", "Remote Manager 中的 Sign-in failed 標記", "夜間 NAS 備份:Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 更進一步

夜間備份失敗可能好幾天都沒人注意到。想更早發現:

- 用 Job Scheduling (PLUS — 包含在 14 天免費試用中)執行 NAS 備份,這樣每次執行都會記錄在 Job History 中。屆時 RcloneView 必須處於執行狀態;請參閱 [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)。
- 將工作結果傳送到手機或收件匣。透過自己的 SMTP 伺服器傳送郵件是免費的;Remote Control (PLUS) 可在 Slack、Discord 或 Telegram 中回報工作狀態。

## 發生問題時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| 輸入新密碼後再次出現 **Sign-in failed** | 使用者名稱錯誤,或該帳號無權存取此服務 | 檢查 **user**,然後詢問管理員該帳號是否可以使用 SFTP、SMB 或 WebDAV |
| 幾分鐘內再次被封鎖 | 另一個程式或裝置仍在傳送舊密碼 | 重複步驟 1,包括共用公用位址的裝置 |
| 出現逾時,但你的位址不在封鎖清單中 | 服務已關閉,或受到防火牆或錯誤連接埠的阻礙 | 請參閱[修正 Synology NAS 偵測和連線錯誤](https://rcloneview.com/support/blog/fix-synology-nas-detection-connection-errors-rcloneview) |
| 位址已被允許,但帳號被拒絕 | DSM 另有帳號保護功能,會在登入失敗後封鎖不受信任的用戶端([Synology](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/connection_security_account)) | 管理員可以在 **Account** 分頁的 **Manage Protected Accounts** 中解除 |
| 密碼正確,但 NAS 以外的伺服器封鎖了你 | 原因是請求過多,而不是登入失敗 | 在 Settings → **Embedded Rclone** 的 **Global Rclone Flags** 中加入 `--tpslimit 1`。[上文的論壇使用者](https://forum.rclone.org/t/how-to-make-rclone-slow-ftp/26905)表示這樣設定後沒有再被封鎖,但它也會拖慢其他遠端 |

## FAQ

**這項保護是否涵蓋我在指令碼中執行的 rclone 指令?** 不涵蓋。它是 RcloneView 的功能,因此請先更新指令碼中的密碼,再重新啟用指令碼。

**使用 SSH 金鑰能避免這個問題嗎?** 對於 SFTP,金鑰會取代密碼,因此變更密碼不會再導致遠端失效。金鑰選項位於 **Show advanced options** 下;常見錯誤請參閱[修正 SFTP 公開金鑰驗證錯誤](https://rcloneview.com/support/blog/fix-sftp-public-key-authentication-errors-rcloneview)。

## 哪些免費,哪些需要 PLUS

- SFTP、SMB 和 WebDAV 遠端:免費。
- 帶有 **Edit Remote** 和 **Retry** 的登入失敗保護:免費。
- 手動執行工作、Job History 以及透過自己的 SMTP 伺服器傳送郵件:免費。
- Job Scheduling:PLUS。
- Remote Control(Slack、Discord、Telegram):PLUS。

PLUS 功能包含在 14 天免費試用中。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

接下來檢查備份本身:[Synology NAS 整合](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)介紹了從連接 NAS 到將其資料夾複製到雲端的過程。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源:** [Synology:保護(自動封鎖)](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection) · [Synology:帳號](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/connection_security_account) · [Synology:安全性與登入保護規格](https://www.synology.com/en-us/dsm/7.4/software_spec/signin_protection) · [rclone:全域旗標與重試](https://rclone.org/docs/)

---

**相關指南:**

- [Synology NAS Integration with RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [SFTP remote setup](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [將 NAS 備份到多個雲端](https://rcloneview.com/support/blog/backup-nas-to-multiple-clouds-rcloneview)
- [電子郵件 SMTP 工作通知](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
