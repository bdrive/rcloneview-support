---
slug: upload-phone-files-to-nas-or-s3-manually-free-rcloneview
title: "スマホの写真とファイルを NAS や S3 バケットにアップロード(無料) — RcloneView Mobile でステップごとに"
authors:
  - steve
description: "RcloneView Mobile でスマホの写真とファイルを NAS や S3 バケットに無料でアップロード: ストレージを追加し、ファイルを選び、Transfers で確認します。"
keywords:
  - スマホの写真とファイルを NAS や S3 バケットにアップロード(無料)
  - スマホの写真を NAS にアップロード
  - iPhone のファイルを S3 バケットにアップロード
  - S3 バケットにアップロードする Android アプリ
  - WebDAV で Synology NAS にスマホの写真をアップロード
  - スマホから Wasabi に写真をアップロード
  - 無料 S3 アップロードアプリ iPhone Android
  - RcloneView Mobile アップロード
  - スマホから NAS へのファイル転送アプリ
tags:
  - RcloneView
  - mobile
  - nas
  - s3
  - photography
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# スマホの写真とファイルを NAS や S3 バケットにアップロード(無料) — RcloneView Mobile でステップごとに

:::tip[クイックアンサー]

- NAS(WebDAV、SFTP、SMB)または S3 バケット(Amazon S3、Wasabi、その他の S3 互換ストレージ)を RcloneView Mobile に追加し、保存先フォルダーを開いてアップロードをタップし、**Photos & videos**、**Take photo**、**Files** のいずれかを選びます。
- 5 ステップです。NAS のアドレス・ユーザー・パスワード、またはバケットのアクセスキー・シークレットキー・エンドポイントを用意してください。アカウント不要、間に入るサーバーもありません。
- 手動アップロードと **Retry** 付きの **Transfers** タブは Free です。カメラロール全体の自動バックアップは Media Backup(PLUS)です。

:::

ロケで撮影し、スマホでベストショットを選びます。写真を数枚、クリップをいくつか、カメラから Files アプリに移した RAW ファイルかもしれません。その元ファイルを自宅の NAS と外部の S3 バケット、自分で管理する 2 か所に置きたい。移すだけのためにサブスクリプションアプリは使いたくありません。

<!-- truncate -->

## 始める前に

- iOS 15.0 以降の iPhone、または Android 7.0 以降の Android スマホ。
- **NAS 用:** スマホから届くファイルサービスと、共有フォルダーへの書き込み権限を持つユーザー。Synology なら [WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server) パッケージ、SFTP、SMB が使えます。
- **バケット用:** バケットに書き込めるアクセスキー ID とシークレットアクセスキー、およびバケットのリージョンとエンドポイント。
- 初回設定は約 5 分。その後は毎回 3 タップでアップロードできます。

## 設定する

### ステップ 1 — RcloneView Mobile をインストール

1. Google Play または App Store から **RcloneView: Photo Backup** をインストールします。
2. 開きます。サインアップはありません。オンボーディング画面に **Import**、**Add manually**、**Maybe later** が表示されます。

オンボーディング画面「Your desktop, in your hand.」が表示されるはずです。

すでに RcloneView Desktop に NAS とバケットを登録していますか? **Import** をタップし、パソコンの **Remote** タブで **Send to Mobile** をクリックして QR を読み取り、6 桁の PIN を入力します。QR は 60 秒で期限切れになります。両方のリモートが一度に届くので、ステップ 4 に進んでください。

### ステップ 2 — NAS を追加

1. **Add manually** をタップします。**Add a cloud** ピッカーはアプリの 68 クラウドをカバーし、「Frequently used」「Object Storage」「File Servers」「Cloud Drives」「Wrappers」のグループで開きます。
2. 「File Servers」で NAS が提供するプロトコルをタップします。ここでは WebDAV を使います。
3. フォームに入力します。
   - **Remote name:** `My NAS`
   - **Url:** `https://` と WebDAV Server パッケージで設定したポートを含む NAS のアドレス。`https://nas.example.com:port` の形式
   - **User** と **Pass:** 共有フォルダーに書き込める NAS ユーザー
4. **Save and verify** をタップします。

<img src="/support/images/en/captures/ios/add-cloud-webdav-form-ios-dark-01.png" alt="RcloneView Mobile の Add WebDAV フォーム: Remote name は My NAS、Url は https://nas.example.com/webdav、User は demo、空の Pass 欄、Advanced settings と Save and verify ボタン" class="img-phone img-center" />

**Home** タブの「My clouds」に `My NAS` が表示されるはずです。パスワードは iOS Keychain または Android Keystore に保存され、アプリはスマホに rclone.conf ファイルを置きません。

SFTP ではフォームが rclone の `host`、`user`、`pass` を求め、SMB では共有名がパスの最初のフォルダーになります([rclone SFTP](https://rclone.org/sftp/)、[rclone SMB](https://rclone.org/smb/))。

### ステップ 3 — S3 バケットを追加

1. **Add a cloud** ピッカーをもう一度開き、検索ボックスに `S3` と入力するか、「Object Storage」の下を探します。
2. 使っているプロバイダーのカードをタップします。例: Amazon S3 や Wasabi。
3. フォームに表示されるフィールドを入力します。これらは rclone の S3 オプションです([rclone S3](https://rclone.org/s3/)): `access_key_id`、`secret_access_key`、`region`、Wasabi ならバケットのリージョンの `endpoint`。2026 年 12 月時点で、Wasabi の [サービス URL 一覧](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions) は US East 1 に `s3.wasabisys.com` を挙げています。
4. 名前を付けて(例: `Offsite Bucket`)保存します。

**Home** タブで `My NAS` の隣に `Offsite Bucket` が表示されるはずです。開くと、バケットが最上位のフォルダーとして表示されます。

### ステップ 4 — 保存先フォルダーを開く

1. **Home** で `My NAS` をタップし、今回の撮影用フォルダーに移動します。例: `Photos/2026 Summer`。
2. まだない場合は **New folder** を使います。

<img src="/support/images/en/captures/ios/file-browser-photos-list-ios-dark-01.png" alt="RcloneView Mobile のファイルブラウザーで Home NAS WebDAV、Photos、2026 Summer を開き、IMG_2041 から IMG_2049 の jpg ファイルをサイズと日付、アップロードボタンとともに表示" class="img-phone img-center" />

フォルダーの内容がサイズと日付とともに表示されるはずです。スクリーンショットでは Home NAS WebDAV というデモリモートを使っています。

### ステップ 5 — ファイルをアップロード

1. アップロードボタンをタップします。保存先フォルダーと 3 つのソースを示すシートが表示されます。
2. ソースを選びます。
   - **Photos & videos** — 写真ライブラリから写真やクリップを選びます。
   - **Take photo** — 今撮影して、このフォルダーに直接アップロードします。
   - **Files** — Files アプリ(iPhone)またはファイルピッカー(Android)から文書や RAW ファイルを選びます。

<img src="/support/images/en/captures/ios/upload-source-sheet-ios-dark-01.png" alt="保存先が Home NAS WebDAV、Documents の RcloneView Mobile アップロードシートと、Photos and videos、Take photo、Files の選択肢" class="img-phone img-center" />

3. ファイルを選択して確定します。

**Transfers** タブで、アップロードが「Preparing」と「In progress」に、続いて「Recently completed」に表示されるはずです。フォルダーに同じ名前がすでにある場合、**Add numbers and continue** で両方のファイルを残せます。

### 2 つ目のコピーを作る

`Offsite Bucket` でステップ 4 と 5 を繰り返します。スマホからもう一度アップロードしてください。ファイルブラウザーの **Move** と **Copy** は 1 つのクラウド内でしか動作しないため、NAS のフォルダーをバケットにコピーすることはできません。

**RcloneView Mobile を入手** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## うまくいったか確認する

1. `My NAS` と撮影フォルダーを開きます。すべてのファイルがサイズと日付とともに一覧表示されるはずです。
2. **Transfers** タブを開きます。「Failed」の下に何も残っていないはずです。**Transfer history** はアプリを閉じた後も記録を保持します。
3. 編集者と共有したいファイルは、タップして **Get info** と **Copy path** を選びます。

## iPhone と Android

| | iPhone | Android |
|---|---|---|
| アップロードのソース | **Photos & videos**、**Take photo**、**Files** | 同じ |
| アプリ内の「My device」 | アプリ専用フォルダーのみ: Files > On My iPhone > RcloneView | 「All files access」を許可すると共有ストレージ全体 |
| **Download** の保存先 | Files アプリ > RcloneView | Download/RcloneView |
| PLUS の入手 | アプリ内課金 | ライセンスキー、または RcloneView Desktop からの QR インポート |

## うまくいかないとき

| 症状 | 原因 | 対処 |
|---|---|---|
| NAS の **Save and verify** が失敗する | URL、ポート、ユーザー、パスワードの誤り、または WebDAV/SFTP/SMB サービスがオフ | 同じアドレスを同じユーザーでパソコンから開き、フォームを直して再確認 |
| 外出先でアップロードが「Failed」になる | NAS のアドレスが自宅ネットワークでしか使えない | 自宅の Wi-Fi に戻ったら **Retry all** をタップ |
| バケットが空のまま、または開くとエラー | `region` や `endpoint` の誤り、または書き込み権限のないキー | プロバイダーのリージョン一覧からエンドポイントをコピーし、キーの権限を確認 |
| 「Re-authenticate」が表示される | クラウドのログインが期限切れ | タップして再度サインインします。リモートの設定は残ります |
| 「Media backup is a PLUS feature」 | Free で **Media Backup**(PLUS)タブを開いた | ファイルブラウザーからの手動アップロードは引き続き Free です。Media Backup(PLUS)には PLUS ライセンスが必要です |

## さらに進む

手動アップロードは厳選した撮影分に向いています。新しい写真や動画がすべて自動でスマホから出ていくようにしたいなら、**Media Backup**(PLUS)です。カメラロールの新しい項目と既存の項目を選んだ 1 つのフォルダーにコピーし、クラウドのファイルは決して削除せず、RAW+JPG のペアは両方のファイルをバックアップします。その後、**Sync** タブの Sync ジョブ(PLUS)で、そのフォルダーを NAS からバケットへクラウド間でコピーできます。

## 無料の機能と PLUS が必要な機能

- NAS や S3 バケットの追加、RcloneView Desktop からの QR インポート: Free。
- 1 つのクラウド内での閲覧、アップロード、ダウンロード、**New folder**、名前変更、移動、コピー: Free。
- **Transfers** タブ、**Retry**、**Transfer history**: Free。
- Media Backup と Sync ジョブ: PLUS。

iPhone: アプリ内課金で PLUS を購入します。Android: ライセンスキー、または RcloneView Desktop からの QR インポートで有効化します。[価格](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

撮影分が NAS とバケットに揃ったら、[RcloneView Mobile: 自分のクラウドでスマホをバックアップ、ストリーミング、同期](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)で、同じ 2 つのリモートを使ってアプリでできるほかのことを確認してください。すでに RcloneView Desktop をお使いですか? QR 1 つですべてのリモートをスマホにインポートでき、PLUS ライセンス 1 つで両方のアプリをカバーします。

**RcloneView Mobile を入手** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**出典:** [rclone S3](https://rclone.org/s3/) · [rclone SFTP](https://rclone.org/sftp/) · [rclone SMB](https://rclone.org/smb/) · [Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server) · [Wasabi サービス URL](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions)

---

**関連ガイド:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [AWS S3 と S3 互換ストレージ](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3)
- [Android の写真を Synology NAS に自動バックアップ](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)
- [RcloneView Mobile: 自分のクラウドでスマホをバックアップ、ストリーミング、同期](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [自宅での 3-2-1 バックアップ: NAS とクラウド 1 つ](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
