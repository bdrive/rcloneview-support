---
slug: cloudflare-r2-gui-client-mac-windows-linux-rcloneview
title: "適用於 Mac、Windows 和 Linux 的 Cloudflare R2 GUI 用戶端 — 瀏覽、掛載和上傳儲存貯體"
authors:
  - casey
description: "將 RcloneView 當作 Mac、Windows 和 Linux 上的 Cloudflare R2 GUI 用戶端：用 API 權杖連接、瀏覽儲存貯體、將其掛載為磁碟機，並調整大型上傳。"
keywords:
  - 適用於 Mac、Windows 和 Linux 的 Cloudflare R2 GUI 用戶端
  - Cloudflare R2 GUI 用戶端
  - Cloudflare R2 桌面應用程式
  - 瀏覽 Cloudflare R2 儲存貯體
  - 將 Cloudflare R2 掛載為磁碟機
  - Cloudflare R2 檔案管理員
  - rclone Cloudflare R2 GUI
  - Cloudflare R2 SignatureDoesNotMatch rclone
  - 上傳大型檔案到 Cloudflare R2
tags:
  - RcloneView
  - cloudflare-r2
  - object-storage
  - s3-compatible
  - mount
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 適用於 Mac、Windows 和 Linux 的 Cloudflare R2 GUI 用戶端 — 瀏覽、掛載和上傳儲存貯體

:::tip[快速解答]

- RcloneView 透過 rclone 的 S3 後端連接 Cloudflare R2：在表單中填入 R2 API 權杖的 Access Key ID、Secret Access Key 和你的帳戶端點，儲存貯體就會在檔案瀏覽器中開啟。
- 在 Windows、macOS 或 Linux 上共五個步驟，約 10 分鐘。你需要一個已啟用 R2 的 Cloudflare 帳戶、一個 API 權杖和你的 Account ID。不需要終端機，也不需要 `rclone config` 提示。
- 瀏覽、上傳、掛載儲存貯體以及依工作調整上傳都免費。啟動時自動掛載（PLUS）和使用 Job Scheduling（PLUS）的排程上傳是付費附加功能。

:::

你把靜態資源、模型檢查點或每晚的資料庫傾印傳到 R2，Cloudflare 主控台處理單一檔案還可以，但處理含 4,000 個檔案的資料夾就很慢。CLI 也能用，但你只想看到儲存貯體、拖進拖出檔案、開啟物件，而不必寫參數。

<!-- truncate -->

## 開始之前

- **一個已啟用 R2 的 Cloudflare 帳戶**，以及至少一個儲存貯體。
- **你的 Account ID**，顯示在 Cloudflare 主控台中儲存貯體的 **Settings** 分頁的 **S3 API** 下。
- **RcloneView 1.7 或更新版本。** Windows：x64 安裝程式。macOS：12.7 或更新版本，支援 Intel 和 Apple Silicon。Linux：具備桌面環境（X11 或 Wayland）和 GTK 3 的 x86_64 或 aarch64。在 Linux 上掛載需要 FUSE（建議 fuse3）。
- **約 10 分鐘。** 大部分時間用在第 1 步建立權杖。

## 第 1 步 — 建立 R2 API 權杖

1. 在 Cloudflare 主控台中開啟 **R2 Object Storage** → **Overview**，點擊 **API Tokens** 旁的 **Manage**。
2. 點擊 **Create API Token**，並為其命名，例如 `rcloneview-laptop`。
3. 選擇權限。**Admin Read & Write** 可以列出和建立儲存貯體。**Object Read & Write** 將權杖限制為在你選擇的儲存貯體中讀取、寫入和列出物件（[Cloudflare R2 文件](https://developers.cloudflare.com/r2/api/tokens/)，截至 2026 年 12 月）。
4. 點擊 **Create API Token**，然後複製 **Access Key ID** 和 **Secret Access Key**。密鑰只會顯示一次。

現在你應該有三個值：Access Key ID、Secret Access Key，以及端點 `https://<ACCOUNT_ID>.r2.cloudflarestorage.com`。在 EU 管轄區建立的儲存貯體改用 `https://<ACCOUNT_ID>.eu.r2.cloudflarestorage.com`（[Cloudflare R2 資料位置](https://developers.cloudflare.com/r2/reference/data-location/)，截至 2026 年 12 月）。[Cloudflare R2 憑證指南](https://rcloneview.com/support/howto/cloud-storage-setting/cloudflare-r2-credential)展示了每個主控台畫面。

## 第 2 步 — 在 RcloneView 中新增 R2 遠端

1. 在 **Remote** 分頁中點擊 **New Remote**，選擇 **Cloudflare R2**。**Add Cloudflare R2** 表單會開啟，**provider** 已設為 **Cloudflare**。
2. 輸入 **Remote name**，例如 `R2`。
3. 將金鑰 ID 貼到 **access_key_id**，將密鑰貼到 **secret_access_key**。
4. 在 **endpoint** 中輸入你的帳戶端點。

<img src="/support/images/en/captures/macos/new-remote-s3-r2-mac-dark-01.png" alt="macOS 版 RcloneView 中的 Add Cloudflare R2 表單：Remote name 為 Cloudflare R2，provider 為 Cloudflare，空白的 access_key_id 和 secret_access_key 欄位、endpoint 下拉選單、Show advanced options，以及 Cancel 和 Add Remote 按鈕" class="img-large img-center" />

5. 如果你的權杖使用 **Object Read & Write**，請點擊 **Show advanced options**，並將 rclone 的 `no_check_bucket` 選項設為 `true`。rclone 文件指出，物件層級的權杖可能需要此設定才能正常上傳（[rclone S3 文件](https://rclone.org/s3/)）。進階清單中也有 rclone 的其他 S3 後端選項，例如 `upload_concurrency`（預設 4）和 `force_path_style`：

<img src="/support/images/en/captures/macos/new-remote-s3-r2-mac-dark-02.png" alt="顯示進階選項的 Add Cloudflare R2 表單，捲動到預設值為 4 的 upload_concurrency，位於 role_external_id 和設為 true 的 force_path_style 之間" class="img-large img-center" />

6. 點擊 **Add Remote**。

現在你應該能看到新遠端在 Explorer 窗格中開啟並列出你的儲存貯體。RcloneView 會將遠端寫入 rclone CLI 讀取的同一個 `rclone.conf`，因此在終端機執行 `rclone lsf R2:` 也看得到。關於一般的 S3 表單，請參閱 [AWS S3 與 S3 相容儲存](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3)。

## 第 3 步 — 瀏覽儲存貯體並移動檔案

1. 在左側窗格開啟 `R2`，在右側窗格開啟本機資料夾（或另一個雲端）。
2. 按兩下儲存貯體將其開啟。使用 **Object Read & Write** 權杖時，儲存貯體清單可能為空，因為該權杖無法列出儲存貯體；請在路徑列輸入 `R2:your-bucket` 並按 Enter。
3. 將檔案從右側窗格拖進儲存貯體。在不同遠端之間拖放是複製，因此來源檔案會留在原處。
4. 以滑鼠右鍵點擊任一物件可使用 **Download**、**Rename**、**Delete** 或 **Get Size**。以滑鼠右鍵點擊路徑列並選擇 **Copy Full Path (with Remote)**，即可複製供 CLI 使用的 `R2:bucket/path`。

雙窗格版面如下所示；這裡左側是 Google Drive，右側是 MEGA alias 遠端，換成 R2 和本機磁碟也一樣：

<img src="/support/images/en/captures/macos/explorer-two-pane-mac-dark-02.png" alt="深色模式下 macOS 版 RcloneView 的兩個 Explorer 窗格：左側為 Google Drive 的 Clients 資料夾，右側為 MEGA 的 Clients 資料夾，各有三個客戶資料夾" class="img-large img-center" />

現在你應該能在儲存貯體清單中看到已上傳的物件及其大小和修改日期。選取單一圖片或 PDF 會開啟預覽面板。[檔案管理指南](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage)介紹了每個右鍵操作。

## 第 4 步 — 將儲存貯體掛載為磁碟機

1. 在 Explorer 中開啟儲存貯體，點擊窗格工具列中的 **Mount** 圖示。
2. 選擇 **Standard**（"For opening and saving files, such as documents and photos"）。
3. 設定 **Mount location**：在 Windows 上選擇 **Auto** 或磁碟機代號；在 macOS 和 Linux 上選擇資料夾路徑（使用 **Browse**）。
4. 點擊 **Save and mount**。

現在你應該能在檔案總管、Finder 或 Linux 檔案管理員中看到該儲存貯體，**Mount Manager** 會將其顯示為 **Mounted**。預設快取模式 **writes** 讓編輯器可以正常儲存檔案。手動掛載是免費的；[掛載指南](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)說明了每個選項。

<RvCta title="在檔案瀏覽器中管理你的 R2 儲存貯體" subtitle="透過權杖表單連接 Cloudflare R2，拖進拖出檔案，並在 Windows、macOS 或 Linux 上將儲存貯體掛載為磁碟機。" bullets={["與 rclone CLI 使用同一個 rclone.conf", "手動掛載免費", "啟動時自動掛載（PLUS）"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 第 5 步 — 用 Copy 工作上傳大型資料夾

少量檔案用拖放就夠了。對於發行資料夾或 40 GB 的備份，請使用工作，這樣你可以得到預覽、重試和紀錄。

1. 在 **Home** 分頁中點擊 **Copy**。
2. 在 **Configure Storage** 中，選擇本機資料夾作為來源，`R2:your-bucket/backups` 作為目的地。
3. 如有需要，在 **Advanced Settings** 中設定 **Upload concurrency**。它只為此工作設定 rclone 的 `upload_concurrency`，因此你可以在連線不穩時調低它，而不必變更遠端。**Retry the entire operation if it fails this many times** 預設為 3。
4. 點擊 **Dry run**，檢查清單，然後點擊 **Run**。

現在你應該能在 **Transfer** 分頁中看到工作的進度、速度和檔案數，結束時會顯示 **Completed at** 時間。

## 檢查是否成功

1. 將本機來源資料夾放在左側窗格，R2 目的地放在右側窗格。
2. 在 **Home** 分頁中點擊 **Compare**，然後開啟 **Show left-only files** 和 **Show different files**。
3. 清單為空表示所有檔案都以相同大小抵達。在 **Job Manager** 中，該工作的歷史紀錄也會顯示 **Completed** 以及總大小和檔案數。

## 更進一步

使用 Job Scheduling（PLUS — 包含在 14 天免費試用中）讓上傳每晚執行：用 **Save to Jobs** 儲存工作，然後在工作對話框第 4 步中選擇 **Simple** 模式 → **Every day**（[工作排程與自動執行](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)）。在掛載設定中開啟 Auto mount（PLUS），每次 RcloneView 啟動時都會掛載該儲存貯體。

## 失敗時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| 小檔案上傳正常，大檔案卻出現 `SignatureDoesNotMatch ... status code: 403` | 分段上傳在傳輸途中失敗 | 調低工作中的 **Upload concurrency** 並重新執行。在 rclone 論壇上，[有使用者回報](https://forum.rclone.org/t/still-getting-the-signaturedoesnotmatch-problem-with-cloudflare-r2/41778)從 Wi-Fi 改用有線連線後問題解決。更多內容見[修正 Cloudflare R2 上傳錯誤](https://rcloneview.com/support/blog/fix-cloudflare-r2-upload-errors-rcloneview) |
| 遠端能開啟但看不到儲存貯體，或出現存取錯誤 | 權杖為 **Object Read & Write**，無法列出儲存貯體 | 在路徑列輸入 `R2:your-bucket`（第 3 步） |
| 能瀏覽但上傳因存取錯誤失敗 | 物件層級權杖未設定 `no_check_bucket` | 編輯遠端，開啟 **Show advanced options**，將 `no_check_bucket` 設為 `true` |
| 主控台中看得到的儲存貯體找不到 | 儲存貯體位於 EU 管轄區 | 將 **endpoint** 改為 `.eu.r2.cloudflarestorage.com` 位址 |
| 在 Linux 上掛載失敗 | 缺少 FUSE | 從發行版安裝 fuse3，然後重新掛載 |

## 常見問題

**可以在無頭伺服器上執行嗎？** 不行。RcloneView 是桌面 GUI。在伺服器上執行 rclone 本身，再從桌面上的 RcloneView 透過 **Rclone Connections** 連接它。

**也適用於 Amazon S3 或 Backblaze B2 嗎？** 是的。將它們分別新增為獨立的遠端，再於窗格之間複製，如[集中管理 S3、Wasabi 和 Cloudflare R2](https://rcloneview.com/support/blog/centralize-s3-wasabi-cloudflare-r2-with-rcloneview) 所示。

## 哪些免費，哪些需要 PLUS

- R2 遠端、Explorer、拖放、預覽：免費。
- 手動掛載和 Mount Manager：免費。
- 包含 Dry run、**Upload concurrency** 和 Folder Compare 的 Copy 工作：免費。
- 啟動時自動掛載：PLUS。
- Job Scheduling：PLUS。

PLUS 功能包含在 14 天免費試用中。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

要從其他物件儲存移轉過來？[將 Amazon S3 移轉到 Cloudflare R2](https://rcloneview.com/support/blog/migrate-amazon-s3-to-cloudflare-r2-rcloneview) 會把你剛新增的遠端當作目的地。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源：** [Cloudflare R2：API 權杖](https://developers.cloudflare.com/r2/api/tokens/) · [Cloudflare R2：資料位置](https://developers.cloudflare.com/r2/reference/data-location/) · [Cloudflare R2：rclone](https://developers.cloudflare.com/r2/examples/rclone/) · [rclone：Amazon S3（Cloudflare R2 章節）](https://rclone.org/s3/)

---

**相關指南：**

- [如何取得 Cloudflare R2 憑證和端點](https://rcloneview.com/support/howto/cloud-storage-setting/cloudflare-r2-credential)
- [將雲端儲存掛載為本機磁碟機](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [修正 Cloudflare R2 上傳錯誤](https://rcloneview.com/support/blog/fix-cloudflare-r2-upload-errors-rcloneview)
- [將 Amazon S3 移轉到 Cloudflare R2](https://rcloneview.com/support/blog/migrate-amazon-s3-to-cloudflare-r2-rcloneview)
- [集中管理 S3、Wasabi 和 Cloudflare R2](https://rcloneview.com/support/blog/centralize-s3-wasabi-cloudflare-r2-with-rcloneview)

<CloudSupportGrid />
