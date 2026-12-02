---
slug: email-smtp-job-notifications-rcloneview
title: "Email SMTP 工作通知——在 RcloneView 中隨時掌握同步狀態"
authors:
  - tayson
description: "使用自己的 SMTP 伺服器免費設定 RcloneView 電子郵件通知，接收同步工作完成提醒、通知多位收件人，並透過電子郵件監控無人值守的備份工作。"
keywords:
  - RcloneView email notifications
  - SMTP sync notification
  - cloud sync email alert
  - job notification SMTP
  - backup monitoring email
  - RcloneView free email notifications
  - sync completion alert
  - rclone email notification
tags:
  - RcloneView
  - feature
  - automation
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Email SMTP 工作通知——在 RcloneView 中隨時掌握同步狀態

> RcloneView 可以透過您自己的 SMTP 伺服器，將每個同步工作的結果以電子郵件寄送給您——所有授權皆可免費使用——讓您的團隊隨時掌握備份是否成功——或失敗——而無需手動檢查。

按排程執行雲端同步與備份工作只是自動化的一半，另一半則是能在不用開啟應用程式手動檢查工作紀錄的情況下，知道工作的執行結果。RcloneView 免費支援透過您自己的 SMTP 伺服器發送電子郵件通知，在工作完成的當下就將同步狀態訊息直接發送到您的收件匣；PLUS 使用者也可以改用不需 SMTP 設定的 RcloneView Email Relay 服務。這讓個人和團隊都能實際落實無人值守的備份監控。

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## 在 RcloneView 中設定 SMTP

要設定電子郵件通知，請開啟 **Settings**，切換到 **Interfaces & Notifications** 分頁，找到 **Email notifications** 區塊。開啟 **Send email when job completes**，然後選擇 **Email Service Type**：**Own SMTP Server**（預設選項，所有使用者免費）或 **RcloneView Email Relay Service**（僅限 PLUS，不需 SMTP 設定）。使用自己的伺服器時，請在 **SMTP Settings** 中填寫以下資訊：

- **SMTP host**：您電子郵件服務商的外寄郵件伺服器（例如，Gmail 為 `smtp.gmail.com`，或您組織的 Exchange/SMTP 伺服器）。
- **連接埠**：通常 STARTTLS（建議）使用連接埠 **587**，SSL 則使用連接埠 465。在大多數消費者與雲端環境中應避免使用連接埠 25，因為它經常被封鎖。
- **Username** 與 **Password / App key**：您的電子郵件登入帳號及其密碼或應用程式專用密碼。若您的 Gmail 帳戶已啟用兩步驟驗證（2FA），請使用應用程式密碼。
- **From email address**：將顯示在通知郵件上的寄件人地址。

輸入完成後，點擊 **Send test email** 發送測試郵件，確認 SMTP 連線正常運作，之後再正式依賴其進行生產環境通知。

<img src="/support/images/en/captures/macos/email-notifications-mac-dark-01.png" alt="Email notifications in RcloneView Settings with Send email when job completes turned on and Own SMTP Server selected" class="img-large img-center" />

## 新增收件人與大小門檻

在 SMTP 設定下方的 **Notification recipients** 中新增要接收通知的人員。輸入一個地址後按 Enter 或點擊 Add，即可新增多個地址。收件人清單是全域設定，而非依工作個別設定：任何工作結束時，清單上的每個地址都會收到結果郵件，主旨類似「[RcloneView] SUCCESS — …」（或 FAILED、PARTIAL、CANCELLED）。

您也可以在 **Only send email for jobs larger than** 中以 MB 或 GB 為單位設定大小；小於此大小的工作不會觸發郵件。與收件人清單相同，此門檻適用於所有工作。這對於經常執行、且經常在沒有任何變更的情況下完成的工作特別有用：您只會在真正發生重要變化時收到通知，減少通知疲勞。

<img src="/support/images/en/captures/macos/email-notifications-mac-dark-02.png" alt="SMTP settings, notification recipients, and the Only send email for jobs larger than threshold in RcloneView Settings" class="img-large img-center" />

## 電子郵件通知的使用情境

**無人值守的備份監控**是主要的使用情境。如果您排程了每晚將本機檔案備份到 Backblaze B2 的工作，並將電子郵件通知設定發送到您的個人信箱，那麼一旦工作因為網路中斷、憑證問題或磁碟已滿而失敗，您隔天早上就會收到失敗通知郵件，而不是幾週後在嘗試還原時才發現問題。

**團隊意識**同樣重要。當共用的雲端同步工作完成時——例如，每週將共用專案資料夾同步到 Amazon S3——通知整個團隊可以確認同步已是最新狀態，而不需要任何人登入 RcloneView 檢查。將每位成員的地址或團隊共用信箱加入收件人清單，所有人都能看到相同的工作結果。

<img src="/support/images/en/howto/rcloneview-basic/job-history.png" alt="Job history in RcloneView listing completed sync jobs" class="img-large img-center" />

## 開始使用

1. 從 [rcloneview.com](https://rcloneview.com/src/download.html) **下載 RcloneView**。透過您自己的 SMTP 伺服器發送電子郵件通知在 Free 授權下即可使用；Email Relay 服務與工作排程需要 PLUS（包含在 14 天免費試用中）。
2. 開啟 **Settings** → **Interfaces & Notifications**，開啟 **Send email when job completes**，並保持選取 **Own SMTP Server**。
3. 輸入您的 SMTP 主機、連接埠 587、使用者名稱、寄件地址以及密碼或應用程式金鑰，然後點擊 **Send test email** 驗證連線。
4. 在 **Notification recipients** 中新增要通知的電子郵件地址。
5. 您也可以選擇設定 **Only send email for jobs larger than**，讓通知僅在移動了大量資料時才觸發。

RcloneView 的電子郵件通知只要使用您自己的 SMTP 伺服器即可免費使用，補上了自動化備份監控的最後一塊拼圖——讓您安心確信雲端同步工作正順利執行，或在出現問題時立即獲得提醒。

---

**相關指南：**

- [使用 RcloneView 於同步完成時發送通知提醒](https://rcloneview.com/support/blog/notification-alerts-sync-complete-rcloneview)
- [使用 RcloneView 自動化每日雲端備份](https://rcloneview.com/support/blog/automate-daily-cloud-backups-with-rcloneview)
- [RcloneView Telegram 遠端控制](https://rcloneview.com/support/blog/rcloneview-telegram-remote-control)

<CloudSupportGrid />
