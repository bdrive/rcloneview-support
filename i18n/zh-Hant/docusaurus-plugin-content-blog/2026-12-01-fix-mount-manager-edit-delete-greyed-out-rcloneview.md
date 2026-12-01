---
slug: fix-mount-manager-edit-delete-greyed-out-rcloneview
title: "解決 Mount Manager 中 Edit 和 Delete 變灰的問題 — 在 RcloneView 中變更掛載設定"
authors:
  - steve
description: "RcloneView 的 Mount Manager 中 Edit 或 Delete 變灰?了解已掛載的磁碟機為何被鎖定、如何安全卸載,以及如何變更快取和磁碟機設定。"
keywords:
  - RcloneView Mount Manager
  - 掛載 編輯 變灰
  - RcloneView 無法刪除掛載
  - 變更掛載設定
  - 卸載雲端磁碟機
  - rclone 掛載設定 GUI
  - 變更 VFS 快取模式
  - 雲端磁碟機 疑難排解
  - 掛載 Open 按鈕 停用
tags:
  - RcloneView
  - troubleshooting
  - tips
  - mount
  - vfs
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 解決 Mount Manager 中 Edit 和 Delete 變灰的問題 — 在 RcloneView 中變更掛載設定

> 如果 Mount Manager 中的 Edit 或 Delete 按鈕沒有反應,表示該掛載仍處於使用中——請先卸載,變更設定,然後重新掛載。

你打開 Mount Manager,想切換某個雲端磁碟機的快取模式或為它指定另一個磁碟機代號,卻發現 **Edit** 和 **Delete** 按鈕被停用了。這並不是故障:RcloneView 會在掛載使用中時鎖定其設定。本指南將說明這條規則、安全套用變更的方法,以及 **Open** 變灰的相關情況。與僅支援掛載的工具不同,RcloneView 在 FREE 授權下也能同步和比較資料夾。

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## 按鈕為何被停用

Mount Manager 會依每個掛載的狀態顯示不同的操作。**Mounted** 項目提供 **Unmount** 和 **Open**(在檔案總管中開啟)。**Unmounted** 項目提供 **Mount**、**Edit** 和 **Delete**。因此,磁碟機掛載期間 Edit 和 Delete 會被停用,卸載期間 Open 會被停用。

這種鎖定可以防止運作中的磁碟機在檔案開啟時被變更目標、快取模式或遠端路徑。想像一位影片剪輯師正從已掛載的 `S:` 磁碟機開啟專案:在工作途中變更快取設定,可能會讓寫到一半的檔案處於不一致的狀態。

<img src="/support/images/en/howto/rcloneview-basic/mount-from-mount-manager.png" alt="Mount Manager in RcloneView showing mounted and unmounted drives" class="img-large img-center" />

## 先安全卸載,再編輯

1. 關閉正在使用該掛載磁碟機的檔案和應用程式,並等待待處理的上傳完成。在預設的 **writes** 快取模式下,最近儲存的檔案可能仍在背景上傳,因此請在卸載前給它們足夠的時間完成。
2. 在 Mount Manager 中選取該磁碟機並點選 **Unmount**。你也可以透過系統匣圖示的 Mount 選單進行切換。
3. 項目現在顯示為 Unmounted,**Edit** 和 **Delete** 變為可用。
4. 點選 **Edit**,修改所需內容,然後點選 **Save and mount**,以新設定重新掛載磁碟機。

如果因為檔案仍處於開啟狀態而導致 Unmount 失敗,請關閉佔用該檔案的應用程式(停留在掛載資料夾中的終端機也算),然後再試一次。

<img src="/support/images/en/howto/rcloneview-basic/mount-from-remote-explorer.png" alt="Mounting a cloud folder from the Remote Explorer in RcloneView" class="img-large img-center" />

## 順便值得重新檢查的設定

編輯對話框是檢查那些最常引發掛載問題的選項的好時機:

- **Cache mode** — off、minimal、writes(預設)或 full。需要隨機存取大型檔案的應用程式通常在 full 模式下表現更好。
- **Maximum cache size** — 預設留空(使用 rclone 預設值,即無限制)。如果快取佔滿了本機磁碟,請設定 `10G` 這樣的上限。
- **Folder listing cache time** — 控制資料夾清單的可信時間;如果新的雲端檔案較晚出現,請調低此值。
- **Read only** — 適用於不應被修改的封存磁碟機。
- **Mount location** — 在 Windows 上為磁碟機代號,在 macOS 和 Linux 上為自訂路徑。
- **Auto mount** — 啟動時重新掛載磁碟機(PLUS 授權)。

<img src="/support/images/en/blog/new-remote.png" alt="Reviewing remote and mount configuration in RcloneView" class="img-large img-center" />

## 何時應該使用 Delete

刪除掛載項目只會移除掛載設定——不會刪除遠端,也不會刪除你的雲端檔案。如果不再需要某個磁碟機,請先卸載再刪除該項目,讓 Mount Manager 保持整潔。你隨時可以從 Remote Explorer 重新建立它。

## 開始使用

1. 從 [rcloneview.com](https://rcloneview.com/src/download.html) **下載 RcloneView**。
2. 從 Remote 分頁開啟 **Mount Manager**,查看要變更的磁碟機狀態。
3. 關閉開啟的檔案,然後 **Unmount** 該磁碟機以解鎖 Edit 和 Delete。
4. 編輯設定並點選 **Save and mount** 以套用變更。

只要了解掛載/卸載規則,變更雲端磁碟機設定就會成為一項例行操作,而不再需要靠猜測。

---

**相關指南:**

- [解決掛載磁碟機代號衝突 — 使用 RcloneView 排解 Windows 雲端儲存問題](https://rcloneview.com/support/blog/fix-mount-drive-letter-conflict-windows-rcloneview)
- [唯讀掛載 — 使用 RcloneView 防止雲端檔案遭意外修改](https://rcloneview.com/support/blog/read-only-mount-protect-cloud-files-rcloneview)
- [開機時自動掛載 — 使用 RcloneView 讓雲端磁碟機隨時就緒](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)

<CloudSupportGrid />
