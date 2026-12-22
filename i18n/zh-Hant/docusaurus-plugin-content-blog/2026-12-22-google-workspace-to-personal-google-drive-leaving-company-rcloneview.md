---
slug: google-workspace-to-personal-google-drive-leaving-company-rcloneview
title: "從 Workspace 到個人 Google Drive:在帳戶關閉前複製你的檔案 — 逐步教學"
authors:
  - tayson
description: "用 RcloneView 從 Workspace 複製到個人 Google Drive:在帳戶關閉前,一次執行就把可以帶走的檔案複製到自己的 Drive 和外接硬碟。"
keywords:
  - "從 Workspace 到個人 Google Drive:在帳戶關閉前複製檔案"
  - Google Workspace 到個人 Google Drive
  - 將 Google Drive 公司帳戶轉移到個人 Gmail
  - 離職 Google Drive 檔案
  - 將 Google Workspace 檔案複製到個人帳戶
  - 無法將擁有權轉移到機構外 Google Drive
  - 在兩個 Google Drive 帳戶之間移動檔案
  - Google Drive 複製到兩個目的地
  - RcloneView Google Workspace
tags:
  - RcloneView
  - google-drive
  - workspace
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 從 Workspace 到個人 Google Drive:在帳戶關閉前複製你的檔案 — 逐步教學

:::tip[快速解答]

- Google 不允許把公司檔案的擁有權交給個人帳戶,所以需要製作副本:把兩個 Google 帳戶都新增到 RcloneView,然後將可以帶走的資料夾 **Copy** 到個人 Drive;如果想多留一份,可以在同一次執行中複製到外接硬碟。
- 共六個步驟,不需要終端機。你需要雇主的同意、仍可登入的公司帳戶,以及沒有封鎖第三方應用程式的 Workspace 管理員。
- 遠端、複製到多個目的地、Dry run 和 Folder Compare 都免費。如果要在最後一天之前依排程重複複製,則需要 Job Scheduling (PLUS)。

:::

你已經提出辭呈,而公司 Drive 的某個角落裡有屬於你的東西:薪資單、證書、推薦信,以及主管同意你保留的作品集。IT 部門一旦關閉帳戶,你就再也進不去了。

<!-- truncate -->

## 為什麼不能直接變更擁有者

| 途徑 | Google 的說明 | 適合這項工作嗎? |
|---|---|---|
| Drive 共用對話方塊中的**轉移擁有權** | 使用公司或學校帳戶時,只能將擁有權轉移給機構內的人([Google 雲端硬碟說明](https://support.google.com/drive/answer/2494892)) | 不適合,Gmail 地址在機構之外 |
| 由管理員轉移檔案 | 管理員可以把離職者的檔案重新指派給機構內的其他使用者,但不能指派給外部帳戶([Google Workspace 說明](https://support.google.com/a/answer/1247799)) | 不適合,但這是團隊保留檔案的方式 |
| Google Takeout | 將你的資料匯出為封存檔([Google 帳戶說明](https://support.google.com/accounts/answer/3024190)) | 適合,前提是你願意解壓縮封存檔並重新上傳 |
| 從帳戶複製到帳戶 | 你會得到由個人帳戶擁有的新檔案 | 適合,步驟如下 |

以上均截至 2026 年 12 月。

## 開始之前

- **先取得許可。** 遵守公司政策,對拿不準的資料夾以書面詢問人資部門。客戶資料、原始碼和內部文件通常應留在公司。
- **列出可以帶走的資料夾**,例如 `Personal/Payslips` 和 `Portfolio-approved`。
- **檢查空間。** 每個 Google 帳戶最多包含 15 GB,由 Gmail、雲端硬碟和相簿共用([Google One 說明](https://support.google.com/googleone/answer/9312312),截至 2026 年 12 月)。
- **準備好 RcloneView 1.7 或更新版本**,適用於 Windows、macOS 或 Linux,並使用允許你執行此操作的電腦。

提前幾天完成,這樣還有時間檢查副本或向 IT 部門求助。檔案會經過你電腦的網路連線:RcloneView 從一個帳戶讀取,再上傳到另一個帳戶。

## 步驟 1 — 以唯讀方式連接公司帳戶

1. 在 **Remote** 分頁中,點擊 **New Remote** 並選擇 **Google Drive**。
2. 輸入 **Remote name**,例如 `WorkDrive`。
3. 點擊 **Show advanced options**,將 rclone 的 `scope` 選項設為 `drive.readonly`。rclone 將其描述為對檔案中繼資料和內容的唯讀存取([rclone 文件](https://rclone.org/drive/)),因此你在 RcloneView 中的任何操作都不會變更或刪除公司檔案。
4. 點擊 **Add Remote**,在瀏覽器中用公司帳戶登入並允許存取。

現在你應該能在 Explorer 窗格中看到公司 Drive。

**如果 Google 拒絕登入,** 很可能是管理員限制了第三方應用程式。Workspace 管理員可以封鎖應用程式存取雲端硬碟資料,也可以自訂你看到的訊息([Google Workspace 說明](https://support.google.com/a/answer/7281227))。請 IT 部門核准該應用程式,或直接把檔案交給你。

對話方塊還可能提示該遠端使用 rclone 的共用用戶端 ID。少量複製時可以將 `client_id` 留空;如果資料量大,請[建立自己的用戶端 ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)。

## 步驟 2 — 連接個人帳戶

1. 再次點擊 **New Remote**,選擇 **Google Drive**,並命名為 `MyDrive`。
2. 不要更動進階選項,這個遠端需要寫入檔案。
3. 點擊 **Add Remote**,在瀏覽器中選擇個人 Gmail 地址。如果瀏覽器直接進入公司帳戶,請先在 Google 頁面上切換帳戶,再允許存取。

現在你應該有兩個遠端。登入的詳細過程請參閱 [Auto Login 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)。

## 步驟 3 — 並排開啟兩者並檢查大小

1. 在左側窗格開啟 `WorkDrive`,在右側窗格開啟 `MyDrive`。
2. 在左側窗格中,逐一以右鍵點擊清單上的資料夾並選擇 **Get Size**。
3. 將總大小與右側窗格路徑列中顯示的可用空間進行比較。
4. 在右側窗格中按右鍵,選擇 **New Folder** 並命名,例如 `From-Work-2026`。

版面如下所示,這裡左側是 Google Drive,右側是 MEGA:

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="Windows 版 RcloneView,左側窗格為 Google Drive 資料夾,右側窗格為 MEGA 資料夾,每個路徑列都顯示可用空間" class="img-large img-center" />

Google 文件、試算表和簡報的大小無法由 rclone 預先讀取([rclone 文件](https://rclone.org/drive/)),因此請多留一些空間。

## 步驟 4 — 設定一次複製、兩個目的地

1. 在 **Home** 分頁中,點擊 **Copy**。
2. 在 **Configure Storage** 中,點擊 **Source** 旁邊的資料夾圖示,選擇清單中的一個資料夾,例如 `WorkDrive:Personal`。
3. 將 **Destination** 設為 `MyDrive:From-Work-2026/Personal`。
4. 選用:點擊 **Add Destination**,選擇外接硬碟上的資料夾。這樣一次執行就能寫入兩處。
5. 點擊 **Next**。

下圖是 **Sync** 對話方塊中的 **Configure Storage** 步驟,目的地下方有 **Add Destination**。這項工作請選擇 **Copy**:橘色警告針對的是 Sync,它會讓目的地與來源保持一致,可能刪除目的地中的檔案。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="RcloneView 的 Sync 對話方塊,處於 Configure Storage 步驟,Source 為 Google Drive,Destination 為 MEGA,顯示 Add Destination 按鈕以及同步可能刪除目的地資料的警告" class="img-large img-center" />

## 步驟 5 — 檢查篩選器,然後執行 Dry run

1. 在 **Advanced Settings** 中保留預設值,點擊 **Next**。
2. 在 **Filtering Settings** 中,查看預先定義的 **Google Docs** 篩選器。如果已勾選,這些檔案會被排除;取消勾選即可包含它們。
3. 要排除屬於公司的子資料夾,請新增自訂規則,例如 `Clients/`,它會排除所有同名資料夾。
4. 點擊 **Dry run**,再點擊 **See details**,檢查清單中是否有應當留在公司的內容。

現在你應該看到類似下面的摘要:將傳輸多少資料,以及要刪除 0 個檔案。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="RcloneView 的 Dry run 結果,顯示將傳輸 7 MB,將刪除 0 個檔案和 0 個目錄,共 10 個檔案中的 10 個,並有 See details、Cancel 和 Run" class="img-large img-center" />

Google 文件、試算表和簡報會在傳輸途中匯出,預設格式為 `docx`、`xlsx` 和 `pptx`([rclone 文件](https://rclone.org/drive/))。你會得到可編輯的檔案,但不包含原件的留言串或版本記錄。

## 步驟 6 — 執行

1. 在 Dry run 結果中點擊 **Run**。它會執行你剛剛預覽的工作。
2. 查看 **Transfer** 分頁,直到該項目顯示 **Completed at** 時間。
3. 對清單中的下一個資料夾重複步驟 4 和步驟 5,或在對話方塊中點擊 **Save to Jobs**,儲存設定以便再次執行。

現在你應該能在個人 Drive 中看到這些資料夾。

## 確認是否成功

1. 在左側開啟公司資料夾,在右側開啟其副本,然後在 **Home** 分頁中點擊 **Compare**。
2. 開啟 **Show left-only files**。列出的內容都還沒有複製過來:選取後點擊 **Copy right**。
3. 匯出的 Google 檔案可能因格式改變而顯示為差異。開啟兩三個,確認內容可以正常閱讀。
4. 對外接硬碟也做同樣的檢查。

<RvCta title="帶走屬於你自己的檔案" subtitle="在一個視窗中開啟公司和個人 Google Drive,預覽清單,並在一次執行中複製到你的 Drive 和外接硬碟。" bullets={["兩個 Google 帳戶並排顯示", "一次複製到多個目的地", "離職前重複執行:Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 更進一步

如果離職還有幾週,而獲准帶走的檔案仍在變動,可以把複製儲存為工作,讓 Job Scheduling (PLUS — 包含在 14 天免費試用中)來執行:在工作的排程步驟中選擇 **Simple** 和 **Every week**。屆時 RcloneView 必須處於執行狀態([排程指南](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution))。

重複複製會取代個人 Drive 中的舊版本。要保留舊版本,請在 **Advanced Settings** 中開啟 **Keep old versions** (PLUS);被取代的檔案會移動到帶日期的備份資料夾。

在最後一天,開啟 **Remote Manager**,對 `WorkDrive` 點擊 **Delete**。這只會移除連線,不會刪除任何檔案。

## 發生問題時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| Google 封鎖公司帳戶登入 | 管理員限制了第三方應用程式 | 請 IT 部門核准,或請他們把檔案交給你 |
| 副本中缺少文件和試算表 | 預先定義的 **Google Docs** 篩選器被勾選 | 取消勾選後重新執行 |
| 個人 Drive 已滿,上傳停止 | 免費額度已用完 | 把大型資料夾傳送到外接硬碟,或參閱 [Google 儲存空間已滿](https://rcloneview.com/support/blog/google-storage-full-move-drive-files-to-another-cloud-rcloneview) |
| "Google Drive daily upload limit reached" | Google 允許每位使用者在 24 小時內上傳 750 GB([Google Workspace 說明](https://support.google.com/a/answer/172541),截至 2026 年 12 月) | 一天後再次執行工作;已複製的檔案會被略過 |

## FAQ

**雇主能看到我做了這件事嗎?** 請假定可以。Google 管理控制台會列出存取過機構資料的第三方應用程式([Google Workspace 說明](https://support.google.com/a/answer/7281227))。

**共用雲端硬碟怎麼辦?** 其中的檔案屬於機構,因此本指南不涉及它們。

## 哪些免費,哪些需要 PLUS

- Google Drive 遠端、雙窗格 Explorer 和 **Get Size**:免費。
- 複製到多個目的地、篩選器和 Dry run:免費。
- Folder Compare 和 Job History:免費。
- Job Scheduling:PLUS。
- Keep old versions:PLUS。

PLUS 功能包含在 14 天免費試用中。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

如果想把個人 Drive 持續備份到其他位置,請參考 [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) 設定可重複執行的工作。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源:** [Google 雲端硬碟說明:將其他人設為檔案擁有者](https://support.google.com/drive/answer/2494892) · [Google Workspace 說明:以管理員身分將雲端硬碟檔案轉移給新擁有者](https://support.google.com/a/answer/1247799) · [Google Workspace 說明:控管哪些應用程式可以存取資料](https://support.google.com/a/answer/7281227) · [rclone:Google Drive](https://rclone.org/drive/)

---

**相關指南:**

- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Google 儲存空間已滿?將 Drive 檔案移動到其他雲端](https://rcloneview.com/support/blog/google-storage-full-move-drive-files-to-another-cloud-rcloneview)
- [即將離職?複製你的公司 OneDrive 檔案](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview)

<CloudSupportGrid />
