---
slug: fix-linux-system-tray-icon-missing-rcloneview
title: "修復 Linux 上消失的系統匣圖示 — 恢復 RcloneView 的背景存取"
authors:
  - alex
description: "Linux 上看不到 RcloneView 系統匣圖示？檢查 AppIndicator 函式庫、桌面的系統匣支援以及 Start minimized 設定，找回系統匣與掛載。"
keywords:
  - rcloneview 系統匣圖示 消失 linux
  - linux 系統匣圖示 不顯示
  - libayatana-appindicator3
  - libappindicator3 linux
  - rcloneview start minimized linux
  - rclone gui 系統匣 linux
  - appindicator 系統匣圖示 修復
  - rcloneview linux 疑難排解
  - linux 背景雲端同步
tags:
  - RcloneView
  - troubleshooting
  - tips
  - linux
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 修復 Linux 上消失的系統匣圖示 — 恢復 RcloneView 的背景存取

> 當 RcloneView 的系統匣圖示在 Linux 上沒有出現時，原因幾乎總是缺少指示器函式庫、桌面不支援系統匣，或是某種設定組合把視窗隱藏了。

RcloneView 的系統匣圖示負責許多工作。透過它，你可以查看已掛載的磁碟機、切換掛載、開始新的掛載，並在工作持續於背景執行時重新開啟主視窗。在 Linux 上，系統匣圖示依賴 AppIndicator 堆疊與 D-Bus，而不是單一通用的 API，因此在精簡桌面上全新安裝後，有時完全看不到圖示。以下的修復方法只需幾分鐘，而且不會動到你的遠端或工作。

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## 安裝 RcloneView 所需的 AppIndicator 函式庫

RcloneView 是一款 Flutter 桌面應用程式。在 Linux 上，它需要 GTK+ 3.0、正在執行的 X11 或 Wayland 顯示伺服器，以及用於系統匣的指示器函式庫：**libayatana-appindicator3-1** 或 **libappindicator3-1**。若兩者皆無，主視窗仍可開啟，但系統匣圖示沒有地方可以註冊。

使用發行版的套件管理員安裝其中一個套件，然後完全結束 RcloneView 並重新啟動。從 [rcloneview.com](https://rcloneview.com/src/download.html) 下載的 .deb 與 .rpm 套件是直接安裝的，並不經過套件庫，因此即使應用程式本身順利安裝，在精簡系統上仍可能缺少相依套件。RcloneView 的測試基準是 Ubuntu 22.04 LTS。在其他發行版上，請在該發行版自己的套件庫中確認指示器套件的名稱。

<img src="/support/images/en/blog/new-remote.png" alt="在 Linux 桌面上執行的 RcloneView 主視窗" class="img-large img-center" />

## 確認你的桌面確實會顯示系統匣圖示

部分桌面環境與視窗管理員預設不會顯示 AppIndicator 圖示，需要先啟用系統匣擴充功能、面板小程式或狀態列模組。如果其他應用程式的系統匣圖示也不見了，問題出在桌面工作階段，而不是 RcloneView。請啟用你所用環境的指示器或 status-notifier 支援，登出後重新登入，再重新啟動 RcloneView。

快速測試：如果主視窗能開啟，而且你可以從 **Mount Manager** 使用掛載，代表應用程式本身正常，只是缺少系統匣。

<img src="/support/images/en/howto/rcloneview-basic/mount-from-mount-manager.png" alt="系統匣圖示無法使用時從 Mount Manager 管理掛載" class="img-large img-center" />

## 留意「Start minimized」陷阱

在 Settings > General 中，**Start minimized** 會讓 RcloneView 直接啟動到系統匣，**Launch at login** 則會在登入時自動啟動。如果系統匣圖示無法出現，同時使用這兩個設定會讓應用程式看起來從未啟動，因為它在沒有視窗也沒有圖示的狀態下執行。請從應用程式選單啟動 RcloneView。若仍然沒有出現視窗，請在系統匣正常運作前關閉 **Start minimized**。同樣地，在系統匣缺失期間，請啟用 **Quit on close**，讓關閉按鈕真正結束應用程式，而不是把它藏到你碰不到的地方。

<img src="/support/images/en/howto/rcloneview-basic/job-history.png" alt="在 RcloneView 中查看 Job History 以確認背景工作已執行" class="img-large img-center" />

## 確認背景工作仍在執行

無論系統匣圖示是否顯示，工作都會持續執行。開啟 **Job History**，確認最近的執行以 Completed 狀態結束。如果支援請求需要記錄檔，請在 Settings > Embedded Rclone 中啟用 rclone 記錄，並將記錄層級設為 DEBUG。

## 開始使用

1. 從 [rcloneview.com](https://rcloneview.com/src/download.html) **下載 RcloneView**。
2. 安裝 libayatana-appindicator3-1 或 libappindicator3-1，並確認 GTK+ 3 桌面工作階段正在執行。
3. 啟用桌面的系統匣或指示器支援，然後重新啟動 RcloneView。
4. 只有在系統匣圖示出現之後，才重新開啟 **Start minimized**。

RcloneView 可在 Windows、macOS 與 Linux 上透過一個視窗掛載並同步 90 多個供應商，而系統匣讓這一切只需輕點一下。

---

**相關指南：**

- [系統匣與背景同步 — 在 RcloneView 中讓雲端工作持續執行](https://rcloneview.com/support/blog/system-tray-background-sync-rcloneview)
- [在 Debian Linux 上使用 RcloneView — 雲端儲存同步與備份](https://rcloneview.com/support/blog/rcloneview-debian-linux-cloud-sync)
- [在 Linux Mint 上安裝並使用 RcloneView 進行雲端同步](https://rcloneview.com/support/blog/rcloneview-linux-mint-cloud-sync)

<CloudSupportGrid />
