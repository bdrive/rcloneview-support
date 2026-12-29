---
slug: google-drive-on-linux-mount-sync-without-official-client-rcloneview
title: "2026 年在 Linux 上使用 Google Drive:不需官方用戶端也能掛載和同步"
authors:
  - jay
description: "不需官方用戶端,在 Linux 上使用 Google Drive:在 RcloneView 中連線,掛載到檔案管理員,並同步一個資料夾供離線使用,逐步說明。"
keywords:
  - "2026 年在 Linux 上使用 Google Drive:不需官方用戶端也能掛載和同步"
  - "Linux 上的 Google Drive"
  - "Google Drive Linux 用戶端"
  - "Linux 掛載 Google Drive"
  - "Linux 同步 Google Drive"
  - "Google Drive Linux GUI"
  - "rclone GUI Linux Google Drive"
  - "Linux Google Drive 離線資料夾"
  - "rclone Google Drive 自己的 client ID"
  - "Linux 自動掛載 Google Drive"
tags:
  - RcloneView
  - linux
  - google-drive
  - mount
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 2026 年在 Linux 上使用 Google Drive:不需官方用戶端也能掛載和同步

:::tip[快速解答]

- Google 沒有為 Linux 桌面提供 Drive 應用程式。在 RcloneView 中連接 Drive,把它掛載成資料夾來處理日常檔案,再用同步作業取得需要離線使用的資料夾。
- 共五個步驟。你需要一個 Google 帳號、X11 或 Wayland 桌面工作階段、GTK+ 3 和 FUSE。只有安裝套件時才會用到終端機。
- 掛載、單向同步和 Dry Run 免費。開機時掛載屬於 Auto mount (PLUS),定時同步屬於 Job Scheduling (PLUS)。

:::

你把桌面換成了 Linux,文件卻還在 Google Drive 裡。開單一檔案用瀏覽器就夠了,但你希望在檔案管理員和每個儲存對話方塊裡都能用 Drive,還想要一個在沒有訊號的火車上也能開啟的專案資料夾。

<!-- truncate -->

## 開始之前

- **沒有官方應用程式可等。** Google 的系統需求列出電腦版 Drive 支援 Windows 和 macOS,對 Linux 則寫著:"The desktop version isn't available"(電腦版無法使用)([Google Drive 說明](https://support.google.com/drive/answer/2375082),截至 2026 年 12 月)。
- **64 位元 Linux 桌面**,x86_64 或 aarch64,執行 X11 或 Wayland,並裝有 GTK+ 3。RcloneView 是圖形應用程式,無法在沒有顯示器的伺服器上執行。
- **用於掛載的 FUSE。** 建議使用 `fuse3` 套件。
- **RcloneView 1.7 或更新版本。** 它內含 rclone,不需另外下載。
- **一個用來掛載的空資料夾**,例如 `~/GoogleDrive`。

掛載和同步解決的是不同的問題,請依資料夾分別決定:

| 你想要… | 使用 | 檔案所在位置 |
|---|---|---|
| 開啟、編輯和儲存整個 Drive 中的檔案 | 掛載 | 在 Google Drive 中,開啟時取得 |
| 在沒有網路時處理某個資料夾 | 同步作業,Drive → 電腦 | 磁碟上的完整副本 |
| 在 Drive 中保留本機資料夾的副本 | 同步或複製作業,電腦 → Drive | 磁碟和 Drive 中都有 |

## 步驟 1 — 安裝 RcloneView

1. 從[下載頁面](https://rcloneview.com/src/download.html)取得適合你系統的套件:Debian 和 Ubuntu 用 `.deb`,Fedora 和 RHEL 用 `.rpm`,其他發行版用 `.AppImage`。
2. 在下載資料夾中開啟終端機,執行對應的那一行:

```bash
# Debian, Ubuntu and relatives
sudo dpkg -i rclone_view-*-linux-*.deb

# Fedora, RHEL and relatives
sudo rpm -i rclone_view-*-linux-*.rpm

# AppImage
chmod +x RcloneView-*.AppImage && ./RcloneView-*.AppImage
```

3. 如果缺少 `fuse3`,請從發行版自己的套件中安裝。

現在你應該會看到 RcloneView 視窗。沒有 AUR、Snap、Flathub 或 apt 套件庫的套件。Linux 版本也不會自行更新,所以新版本請回到下載頁面取得。

## 步驟 2 — 用自己的 client ID 連接 Google Drive

1. 在 **Remote** 分頁中點擊 **New Remote**,搜尋 `google`,然後選擇 **Google Drive**。
2. 輸入 **Remote name**,例如 `GDrive`。
3. 閱讀上方的提示。沒有 `client_id` 時,遠端會使用 rclone 的共用 client ID,可能很慢,或因 403 錯誤而失敗。
4. 點擊 **Show advanced options**,把你自己的值貼到 **client_id** 和 **client_secret**。還沒有這些值?**How to create your own client ID** 會開啟 rclone 的說明,[我們的指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)展示了 Google Cloud 的每個畫面。
5. 點擊 **Add Remote**,在開啟的瀏覽器中登入 Google,並允許存取。

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="RcloneView 中的新增 Google Drive 對話方塊,顯示關於 rclone 共用 client ID 的提示、How to create your own client ID 連結、Remote name 欄位和 Show advanced options" class="img-large img-center" />

現在你應該會在 Explorer 窗格中看到 Drive 資料夾。(這裡的截圖來自 Windows;Linux 上的對話方塊欄位相同。)

這兩個欄位留空也能連線,但不要把日常使用建立在這之上。截至 2026 年 12 月,[rclone 的文件](https://rclone.org/drive/#making-your-own-client-id)表示共用 client ID 正在停用,並要求使用者建立自己的。而 [rclone 作者 2026 年 11 月的貼文](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)則說,Google 不會停用它,而是從 2027 年 4 月 1 日起對它嚴格限速。

## 步驟 3 — 把 Google Drive 掛載成資料夾

1. 在 **Remote** 分頁中點擊 **Mount Manager**,然後點擊 **New mount**。
2. 選擇 `GDrive`。路徑留空代表整個「我的雲端硬碟」,或點擊 **Browse** 選擇一個資料夾。
3. 選擇 **Standard** 卡片,這個類型用於開啟和儲存檔案。
4. 把 **Mount location** 設為你的空資料夾,例如 `/home/you/GoogleDrive`。
5. 讓 **Cache mode** 維持預設值 `writes`,然後點擊 **Save and mount**。

現在你應該會看到 Mount Manager 中該列變為 **Mounted**。點擊 **⋯** › **Open folder** 即可在檔案管理員中開啟它。其他選項請見[掛載指南](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)。

## 步驟 4 — 同步一個資料夾供離線工作

掛載需要網路連線。要在火車上處理的專案,請在磁碟上保留一份真實的副本。

1. 為它建立一個新的空資料夾,例如 `~/Offline/Thesis`。同步會讓目的地與來源一致,並刪除目的地中多餘的檔案,所以絕不要指向一個裝有其他檔案的資料夾。
2. 在 **Home** 分頁中點擊 **Sync**。
3. 在 **Configure Storage** 中,用資料夾圖示把 **Source** 設為 Drive 資料夾,把 **Destination** 設為新的本機資料夾。
4. 讓 **Sync direction** 維持在 **Modifying destination only**。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="RcloneView 的 Sync 對話方塊位於 Configure Storage,來源為 Google Drive,目的地為第二個遠端,已選擇 Modifying destination only,並顯示同步可能刪除目的地資料的警告" class="img-large img-center" />

5. 點擊 **Next**,然後點擊 **Dry run**。檢查將傳輸和刪除多少檔案。首次執行到空資料夾時,不應有任何檔案被刪除。
6. 在預覽中點擊 **Run**。
7. 要重複使用這項設定,點擊 **Save to Jobs** 並命名,例如 `thesis-offline`。

現在你應該會在 **Transfer** 分頁中看到檔案陸續到達。截圖中的目的地是另一個雲端;製作離線副本時,你的目的地是本機資料夾。

你在離線副本中所做的編輯不會傳回去。下一次同步會用 Drive 的版本覆寫它們,所以請透過掛載儲存變更,或另外執行一個從電腦到 Drive 的複製作業。**Bidirection** 會合併兩邊,但它仍是 Beta,不要把唯一的副本交給它。[Copy vs Sync vs Move](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview) 比較了各種作業類型。

## 步驟 5 — 重新開機後恢復掛載

手動啟動的掛載在重新開機後就會消失。**Auto mount** (PLUS — 包含在 14 天免費試用中)會重新啟動它:

1. 在 **Mount Manager** 中,開啟 `GDrive` 列的 **⋯** › **Edit**,並開啟 **Auto mount**。
2. 在 **Settings** › **General** 中開啟 **Launch at login**。如果只想要系統匣圖示,再加上 **Start minimized**。

現在你應該會看到 `GDrive` 在 **Auto** 欄中已標記。下次登入後,RcloneView 啟動完成,資料夾裡就會出現內容。使用免費授權時,請從系統匣圖示的 **Mount** 選單自行啟動掛載。

## 檢查是否成功

1. 從任何應用程式把一個小文字檔儲存到 `~/GoogleDrive`。等幾秒鐘,然後開啟 drive.google.com:檔案就在那裡。
2. 開啟 **Job Manager**,點擊已儲存作業旁的 **History** 圖示。從 Job Manager 執行後,**Status** 顯示為 **Completed**,並附有檔案數和總大小。
3. 關閉 Wi-Fi,開啟 `~/Offline/Thesis` 中的一個檔案。它會從你的磁碟開啟。

<RvCta title="把 Google Drive 放進你的 Linux 檔案管理員" subtitle="RcloneView 在 Linux 桌面的一個視窗中,把 Google Drive 掛載成資料夾,並同步你需要離線使用的資料夾。" bullets={["原生 .deb、.rpm 和 AppImage 版本", "手動掛載和單向同步免費", "開機時 Auto mount (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 更進一步

- **定時更新離線副本。** 編輯已儲存的作業,在 **Scheduling** 步驟中選擇 **Simple** 和 **Every day**。這屬於 Job Scheduling (PLUS),在 RcloneView 開啟時執行。請參閱[作業排程與自動執行](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)。
- **保留會被同步取代的內容。** 在 **Advanced Settings** 中開啟 **Keep old versions** (PLUS)。被覆寫和刪除的檔案會移到帶日期的備份資料夾。

## 發生問題時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| 資料夾載入緩慢或傳回 403 | 遠端仍在使用 rclone 的共用 client ID | 加入你自己的(步驟 2)。請參閱[使用 rclone 時 Google Drive 緩慢或 403](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview) |
| 正常使用一週後出現 `invalid_grant` | 你的 Google Cloud 應用程式處於 **Testing** 狀態,登入有效期為 7 天([Google](https://support.google.com/cloud/answer/15549945),截至 2026 年 12 月) | 重新登入,或發布應用程式 |
| `"fusermount3": executable file not found in $PATH` | 缺少 `fuse3` | 安裝它並點擊 **Remount**。請參閱 [fusermount3 解決方法](https://rcloneview.com/support/blog/fusermount3-not-found-in-path-linux-mount-fix-rcloneview) |
| 掛載中的 Google 文件或試算表為 0 位元組 | rclone 在下載前無法得知其大小([rclone 文件](https://rclone.org/drive/#limitations-of-google-docs)) | 在瀏覽器中開啟 |
| 沒有系統匣圖示 | 缺少 AppIndicator 程式庫 | 安裝 `libayatana-appindicator3-1`。請參閱[修正消失的系統匣圖示](https://rcloneview.com/support/blog/fix-linux-system-tray-icon-missing-rcloneview) |

## FAQ

**離線資料夾包含 Google 文件嗎?** 預設不包含。RcloneView 的預先定義篩選器會把 Google 文件檔案排除在同步作業之外。如果在 **Filtering Settings** 中取消該篩選器,rclone 會把它們匯出為 `.docx`、`.xlsx` 等 Office 檔案,詳見[其文件](https://rclone.org/drive/#import-export-of-google-documents)。

**我已經在用 rclone,需要從頭開始嗎?** 不需要。RcloneView 使用標準的 `rclone.conf`。讀取哪個檔案由 **Settings** › **Embedded Rclone** › **Local Rclone config location** 設定。

## 哪些免費,哪些需要 PLUS

- Google Drive 遠端和 client ID 提示:免費。
- 手動掛載和 Mount Manager:免費。
- 單向同步、複製作業、Dry Run 和 Job History:免費。
- Auto mount、Job Scheduling 和 **Keep old versions**:PLUS。

PLUS 功能包含在 14 天免費試用中。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

如果經常開啟的檔案感覺緩慢,下一步可以調整掛載的快取。[重要的快取設定](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)是以 Windows 為例寫的,但欄位相同。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源:** [Google Drive 說明:系統需求](https://support.google.com/drive/answer/2375082) · [rclone:Google Drive](https://rclone.org/drive/) · [rclone 論壇:Google Drive 使用者需要採取行動](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005) · [Google:管理應用程式目標對象](https://support.google.com/cloud/answer/15549945)

---

**相關指南:**

- [將雲端儲存掛載為本機磁碟機](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [使用你自己的 Google Drive client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [讓掛載的 Google Drive 用起來像電腦版 Drive](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [Copy、Sync 與 Move 的差異](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)
- [開機自動掛載](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)

<CloudSupportGrid />
