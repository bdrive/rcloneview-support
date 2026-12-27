---
slug: copy-files-from-a-university-hpc-or-lab-server-without-the-command-line-rcloneview
title: "不用命令列，從大學 HPC 叢集或實驗室伺服器複製檔案 — 使用 RcloneView"
authors:
  - morgan
description: "使用 RcloneView 把大學 HPC 叢集或實驗室伺服器上的檔案複製到筆記型電腦或 OneDrive：SFTP 或 SMB 設定、SSH 金鑰登入，以及拖放操作。"
keywords:
  - 不用命令列從大學 HPC 叢集或實驗室伺服器複製檔案
  - 從 HPC 叢集下載檔案到筆記型電腦
  - HPC 檔案傳輸 GUI
  - 適合研究人員的 SFTP 用戶端
  - 把實驗室伺服器檔案複製到 OneDrive
  - SSH 金鑰 SFTP 登入 GUI
  - 叢集資料傳輸節點 SFTP
  - SMB 實驗室共用檔案複製
  - RcloneView SFTP
tags:
  - RcloneView
  - sftp
  - smb
  - onedrive
  - university
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 不用命令列，從大學 HPC 叢集或實驗室伺服器複製檔案 — 使用 RcloneView

:::tip[快速解答]

- 把叢集的檔案傳輸節點作為 SFTP 遠端新增到 RcloneView（實驗室檔案共用則用 SMB），與你自己的磁碟或 OneDrive 並排開啟，然後把結果拖過去。
- 共四個步驟。請準備好：傳輸主機名稱、連接埠、使用者名稱，以及已在叢集註冊的 SSH 金鑰。複製本身不需要終端機。
- 連線、瀏覽、預覽和拖放全部免費。要依排程重複複製，需要 Job Scheduling（PLUS）。

:::

你的作業在夜裡跑完了，叢集的一個資料夾裡有 40 GB 的結果。小組會議之前你需要把圖表放到筆記型電腦上，原始輸出則要放進大學的 OneDrive。叢集指南給出的答案是 `scp` 和 `rsync`，而你更想同時看到兩個資料夾，直接拖過去。

<!-- truncate -->

## 開始之前

- **傳輸主機，而不是登入節點。** 許多叢集有專門用來移動檔案的機器。例如，USC 的研究運算中心請使用者連線到 `hpc-transfer1.usc.edu` 或 `hpc-transfer2.usc.edu`（[CARC 指南](https://www.carc.usc.edu/user-guides/research-data-management/transferring-data/transferring-data-gui)，截至 2026 年 12 月）。請在你所用叢集的指南中尋找「transferring data」，記下主機和連接埠。
- **叢集接受的 SSH 金鑰。** 叢集指南會說明如何建立和註冊金鑰。這通常只需做一次，可能要用到一個指令。
- **VPN 存取** — 如果從校外無法連到伺服器，就需要它。
- **移動資料的許可。** USC 的指南要求使用者盡可能不傳輸機密資訊。在把任何內容放到筆記型電腦或雲端之前，請先查看你自己的資料規定。
- **RcloneView 1.7 或更新版本** — 安裝在你的 Windows、macOS 或 Linux 電腦上。它是從外部連線到叢集的桌面應用程式，所以不會在叢集上安裝任何東西。

### 密碼、金鑰還是 Duo？

如果可以，請使用金鑰。有些叢集每次連線都要求 Duo 之類的第二因素。傳輸工具可能會開啟多個連線，而互動式提示也許根本不會顯示給你。USC 的指南說明那裡必須使用 Duo，所以請確認你的叢集是否為 SFTP 提供金鑰登入，以及之後是否仍會提示。

## 步驟 1 — 把伺服器新增為遠端

**對於叢集或 Linux 實驗室伺服器（SFTP）：**

1. 在 **Remote** 分頁點選 **+ New Remote**，然後選擇 **SFTP**。
2. **Remote name:** 輸入一個容易辨認的名稱，例如 `Cluster`。
3. **host:** 傳輸節點，例如 `transfer.hpc.example.edu`。 **port:** `22`，除非指南給出了其他值。
4. **user:** 你的叢集使用者名稱。它可能與你的電子郵件地址不同。
5. 將 **pass** 留空。點選 **Show advanced options**，在 `key_file` 中輸入私密金鑰的路徑，例如 `C:\Users\you\.ssh\id_ed25519` 或 `~/.ssh/id_ed25519`。請選擇私密金鑰，而不是 `.pub` 檔案。
6. 點選 **Add Remote**。

如果你的金鑰有密碼片語：截至 2026 年 12 月，[rclone 的 SFTP 頁面](https://rclone.org/sftp/)說明，較新 OpenSSH 格式且受密碼片語保護的金鑰只能透過 ssh-agent 載入。這種情況下，請把金鑰載入電腦的代理程式，並將 `key_file` 和 **pass** 都留空。

**對於 Windows 類型的實驗室共用（SMB）：**

1. 點選 **+ New Remote**，然後選擇 **SMB / CIFS**。
2. 輸入 **host**、**user** 和 **pass**。**port** 保持為 `445`。
3. 如果 IT 部門給了你網域，請把 **domain** 中的 `WORKGROUP` 換成大學的網域。
4. 點選 **Add Remote**。

現在你應該看到伺服器在 Explorer 窗格中開啟。SFTP 遠端從你的主目錄開始；SMB 遠端從共用清單開始。[SFTP 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)介紹了基本欄位。

## 步驟 2 — 開啟檔案要存放的位置

1. 讓伺服器保持在右側窗格，進入你的結果資料夾。
2. **到你的電腦：** 在左側窗格開啟 **Local Disk** 分頁並選擇一個資料夾。
3. **到 OneDrive：** 在左側窗格點選 **+**，再點選 **New Remote**，然後選擇 **Microsoft OneDrive**。輸入名稱並點選 **Add Remote**。瀏覽器視窗會開啟，請用你的大學帳戶登入。
4. 為這次執行建立一個資料夾：按右鍵並選擇 **New Folder**。

現在你應該看到兩個位置並排顯示；如果儲存空間提供該資訊，窗格頂端還會顯示可用空間。

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-01.png" alt="Windows 上的 RcloneView 有兩個 Explorer 窗格：左側是含 12 張照片的 Google Drive 資料夾，右側是含 6 張照片的 SFTP 伺服器資料夾，各自帶有資料夾樹和可用空間" class="img-large img-center" />

螢幕截圖使用的是示範用 SFTP 伺服器和 Google Drive。叢集和 OneDrive 也會同樣位於這兩個窗格中。

如果 OneDrive 顯示核准訊息而不是讓你登入，表示你的大學限制了外部應用程式：請參閱[連線 OneDrive for Business 時出現「Need admin approval」](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)。

## 步驟 3 — 預覽並選取需要的內容

1. 在伺服器窗格中點選一張圖片或一個 PDF。對於不超過 50 MB 的檔案，清單旁會開啟預覽。
2. 選取要複製的檔案。**Ctrl + Click** 逐一選取，**Shift + Click** 選取一個範圍。
3. 如果要複製整個資料夾，請先在它上面按右鍵並選擇 **Get Size**，再決定是否占用筆記型電腦的磁碟。

現在你應該看到清單中所選的內容已打勾。

<img src="/support/images/en/captures/windows/file-preview-win-dark-01.png" alt="RcloneView 中選取了 SFTP 伺服器上的一張圖片，其預覽在視窗右側邊緣開啟" class="img-large img-center" />

## 步驟 4 — 把檔案拖過去

1. 把所選內容從伺服器窗格拖到目的地窗格。
2. 如果彈出視窗詢問，請確認複製。
3. 在底部的 **Transfer** 分頁中查看進度。

在兩個不同的遠端之間拖動是 **複製**，原始檔案會留在伺服器上。在同一個遠端內拖動是 **移動**，所以當兩個窗格都顯示叢集時要小心。

現在你應該在 **Transfer** 分頁看到一個 **Copy** 項目，每個檔案一列。

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-02.png" alt="拖放複製後的 RcloneView：兩個窗格都顯示 12 個檔案，Transfer 分頁列出一個標示為 Success、100% 的 Copy 工作，每個檔案一列" class="img-large img-center" />

螢幕截圖顯示的是相反方向，即從 Google Drive 複製到示範伺服器。操作方法相同：把輸入檔案或指令碼從你的電腦拖到伺服器窗格。

從叢集複製到 OneDrive 時，由你的電腦完成工作。在複製結束之前，請不要讓電腦進入睡眠；如果需要 VPN，也請保持連線。

## 確認是否成功

1. **Transfer** 分頁應顯示 **Success** 和 100%。**Failed/Canceled** 篩選器應為空。
2. 比較兩個窗格頁尾中的檔案數量和總大小。
3. 對於大型資料夾，請在兩側開啟同一個資料夾，然後點選 **Home** 分頁上的 **Compare**。**Show left-only files** 和 **Show right-only files** 會列出某一側缺少的內容（[比較資料夾內容](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)）。
4. 請在清理叢集的暫存（scratch）空間之前完成這些檢查。

<RvCta title="叢集與筆記型電腦並排顯示" subtitle="透過 SFTP 連線到傳輸節點，預覽結果，再拖到你自己的磁碟或 OneDrive。" bullets={["在表單中設定 SSH 金鑰登入", "在伺服器與雲端之間拖放", "在 Windows、macOS 和 Linux 上免費"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 更進一步

如果每天都有新結果寫入同一個資料夾，請把這次複製儲存為工作。開啟兩個資料夾，點選 **Home** 分頁上的 **Copy**，為工作命名，然後點選 **Save to Jobs**。手動執行是免費的，已存在且未變更的檔案會被略過。

要讓它不需你操作就能執行，請在工作的排程步驟中加入 **Job Scheduling**（PLUS — 包含在 14 天免費試用中）。屆時 RcloneView 必須正在執行，而且登入不能需要提示，這也是使用金鑰的另一個理由。如果你的指令碼會覆寫同名檔案，**Keep old versions**（PLUS）會把先前的副本移到帶日期的資料夾，而不是直接取代。

在排程任何工作之前，請確認你的叢集允許無人值守的傳輸。

## 失敗時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| **Sign-in failed**，並顯示「ssh: unable to authenticate」和「no supported methods remain」 | 使用者名稱或密碼錯誤、金鑰未註冊，或伺服器強制要求第二因素 | 點選 **Edit Remote**，檢查 `user` 和 `key_file`。如果叢集需要 Duo，請向其支援團隊詢問以金鑰登入的 SFTP（[更多金鑰解決方法](https://rcloneview.com/support/blog/fix-sftp-public-key-authentication-errors-rcloneview)） |
| 連線逾時 | 你在校外且未連線 VPN，或主機或連接埠不正確 | 連線 VPN，並使用文件中的傳輸節點（[逾時解決方法](https://rcloneview.com/support/blog/fix-sftp-connection-refused-timeout-rcloneview)） |
| 金鑰在別處可用，在這裡不行 | 它有密碼片語，並使用較新的 OpenSSH 格式 | 把它載入 ssh-agent，並將 `key_file` 留空 |
| 能看到主資料夾，但看不到專案資料夾 | 專案儲存空間和暫存空間通常位於主目錄之外 | 詢問完整路徑並在 Path Bar 中輸入；如果打不開，請支援團隊在你的主資料夾中建立指向它的連結 |
| 少數檔案失敗，其餘都已到達 | 你的帳戶在伺服器上無權讀取它們 | 向擁有者申請讀取權限，然後重新複製這些檔案 |

RcloneView 1.6 及更新版本只檢查一次密碼，伺服器拒絕後就會停止。它不會反覆重試，所以一次打錯不會用完你的嘗試次數並鎖定帳戶。請先修正項目，再點選 **Retry**。

## 常見問題

**可以改為在叢集上安裝 RcloneView 嗎？** 不可以。它是需要螢幕的桌面應用程式。請在你自己的電腦上執行並進行連線。

**它會檢查我連線的是真正的伺服器嗎？** 預設不會。正如[其文件](https://rclone.org/sftp/)所述，除非設定 `known_hosts_file` 選項，否則 rclone 不會驗證伺服器的主機金鑰。如果你的安全政策有此要求，請進行設定。

**可以從一台伺服器直接複製到另一台嗎？** 可以。把每台伺服器都作為遠端開啟，然後在窗格之間拖動。資料會經過你的電腦。

## 哪些免費、哪些需要 PLUS

- SFTP、SMB 和 OneDrive 遠端：免費
- Explorer、檔案預覽和拖放：免費
- Folder Compare，以及手動執行的 Copy 工作：免費
- Job Scheduling：PLUS
- Keep old versions：PLUS

PLUS 功能包含在 14 天免費試用中。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

結果已從叢集取出，現在給它們安排第二個存放處：[將研究資料異地備份並用總和檢查碼驗證](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview)。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源：** [USC CARC：使用圖形使用者介面傳輸資料](https://www.carc.usc.edu/user-guides/research-data-management/transferring-data/transferring-data-gui) · [rclone SFTP 後端](https://rclone.org/sftp/) · [rclone SMB 後端](https://rclone.org/smb/)

---

**相關指南：**

- [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [使用 RcloneView 管理檔案](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage)
- [將研究資料異地備份到 S3 或 Backblaze B2，並用總和檢查碼驗證每個檔案](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview)
- [Copy、Sync 與 Move：哪一個會刪除檔案？](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)

<CloudSupportGrid />
