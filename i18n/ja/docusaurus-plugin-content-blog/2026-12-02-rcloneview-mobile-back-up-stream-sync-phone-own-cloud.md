---
slug: rcloneview-mobile-back-up-stream-sync-phone-own-cloud
title: "RcloneView Mobile:自分のクラウドでスマホをバックアップ、ストリーミング、同期"
authors:
  - kai
description: "RcloneView Mobile はスマホの写真をバックアップし、メディアをストリーミングし、Google Drive、OneDrive、Amazon S3、NAS とフォルダーを同期します — 68 のクラウドに対応、アカウント不要。"
keywords:
  - RcloneView Mobile
  - 自分のクラウドにスマホをバックアップ
  - Google Drive へのスマホ写真バックアップ
  - スマホでクラウドの動画をストリーミング
  - Amazon S3 とスマホを同期
  - Synology NAS へのスマホバックアップ
  - Android と iPhone 向け rclone アプリ
  - RcloneView Photo Backup
  - rclone リモートをスマホにインポート
tags:
  - RcloneView
  - mobile
  - android
  - ios
  - backup
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# RcloneView Mobile:自分のクラウドでスマホをバックアップ、ストリーミング、同期

> スマホの写真、動画、フォルダーを、すでに料金を払って自分で管理しているストレージに保存しましょう — コマンドも新しいアカウントも不要です。

多くのスマホ向けバックアップアプリは、独自のクラウドへの保存を求めます。RcloneView Mobile はその逆です。中継サーバーもサインインもなしに、Google Drive、OneDrive、Amazon S3、自分の NAS を含む 68 のクラウドと直接やり取りします。クラウドバックアップを設定したことがない方のために、このガイドではアプリでできることと、数分で最初のバックアップを実行する方法を紹介します。

**RcloneView Mobile を入手** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

<!-- truncate -->

## 2 つの方法でクラウドを接続する

どちらの方法も無料です。**Add manually** を選ぶと "Add a cloud" ピッカーが開き、Frequently used、Object Storage、File Servers、Cloud Drives、Wrappers に分類されています。Google Drive と OneDrive はブラウザーでサインインし、Amazon S3 はアクセスキーを入力します。Synology NAS は File Servers から、たとえば SFTP や WebDAV で追加できます。

<img src="/support/images/en/captures/ios/add-cloud-picker-ios-dark-01.png" alt="iPhone の RcloneView Mobile: Frequently used と Object Storage のグループがある Add a cloud の選択画面" class="img-phone img-center" />

すでにパソコンで RcloneView を使っているなら、**Import from Desktop** のほうが速いです。デスクトップで **Send to Mobile** を選び、"Start QR Scan" で QR コードを読み取って 6 桁の PIN を入力します。QR は暗号化されていて 60 秒で失効し、どのサーバーも経由しません。認証情報は iOS Keychain または Android Keystore に保存されます。

<img src="/support/images/en/captures/ios/qr-import-desktop-ios-dark-01.png" alt="iPhone の RcloneView Mobile: Start QR Scan ボタンのある Import from Desktop の手順画面" class="img-phone img-center" />

無料版でも、接続したすべてのクラウドでファイルの閲覧、アップロード、ダウンロード、名前の変更、削除ができます。

## 写真と動画を自動でバックアップする

**Media Backup**(PLUS)は、新しい写真や動画と既存の写真や動画を、選んだ 1 つのクラウドフォルダーにアップロードします。セットアップでは "Where do we back up?" を尋ね、次にフォルダー構成を選びます — 既定は "Year / Month folders" です。ファイルは元の形式のまま保存され(HEIC は変換されません)、アプリがクラウドのファイルを削除することはありません。

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="iPhone の RcloneView Mobile の Media Backup: 写真と動画のバックアップ先を選ぶ画面" class="img-phone img-center" />

既定の設定がデータ通信量を守ります。"Only on Wi-Fi" はオンで、"Minimum battery" は 30% です。Android ではバックアップがフォアグラウンドサービスとして動作します。iPhone では、アプリがいつバックグラウンドで動作できるかを iOS が決めるため、アップロードの大半はアプリを開いている間に行われます。項目がクラウドで検証されると、**Free up space**(PLUS、Android では Android 11+)が一致するコピーだけをスマホから削除します。

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="iPhone の RcloneView Mobile のバックアップルール: Only on Wi-Fi とバッテリー残量 30% 以上" class="img-phone img-center" />

## ダウンロードせずにストリーミングする

**Streaming**(PLUS)は、ファイルをスマホに保存せずに、クラウドから直接動画、音楽、写真を再生します — OneDrive にある旅行の動画や S3 上の音楽フォルダーなどです。再開位置、字幕、バックグラウンドオーディオにも対応しています。

<img src="/support/images/en/captures/ios/video-player-ios-dark-01.png" alt="iPhone の RcloneView Mobile で NAS の動画を直接再生している画面(字幕・音声の操作つき)" class="img-phone img-center" />

## フォルダーを同期し続ける

**Sync tab**(PLUS)は、クラウド間、またはスマホとクラウドの間でフォルダージョブを実行します。**Backup**(転送先は削除されません)または **Sync**(転送先を転送元と一致させます)を選び、最初の実行前に "Preview changes" を確認してください。スケジュールには "Notify me" を使え、タップすると実行できるリマインダーが届きます。"Run automatically" はジョブを自動で開始します。Android では設定した時刻に、iPhone では実行するタイミングを iOS が決め、1 時間以内に実行できない場合はタップして実行する通知が届きます。

<img src="/support/images/en/captures/ios/sync-new-job-schedule-ios-dark-01.png" alt="iPhone の RcloneView Mobile: Sync ジョブで Manual only、Notify me、Run automatically を選ぶ画面" class="img-phone img-center" />

## はじめに

1. [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) または [App Store](https://apps.apple.com/app/id6773249753) から **RcloneView: Photo Backup をインストール**します。
2. クラウドを手動で追加するか、QR 1 つで RcloneView Desktop のすべてのリモートをインポートします — 1 つの PLUS ライセンスで両方のアプリを利用できます。
3. PLUS を有効にします。Android ではライセンスキー、またはデスクトップからの QR インポートで。iPhone ではアプリ内でも可能です。
4. Media Backup を開き、保存先フォルダーを選んで最初のバックアップを開始します。

スマホの思い出が、自分で選んだクラウドに、好きな形で整理されて保存されます。

---

**関連ガイド:**

- [Google フォトを外付けドライブや NAS にバックアップする方法 — Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)
- [RcloneView で Rclone の設定をバックアップ・移行・管理する方法](https://rcloneview.com/support/blog/backup-migrate-rclone-config-rcloneview)
- [GUI で Synology NAS 上の rclone を使う:SSH 不要](https://rcloneview.com/support/blog/rcloneview-synology-rclone-gui)

<CloudSupportGrid />
