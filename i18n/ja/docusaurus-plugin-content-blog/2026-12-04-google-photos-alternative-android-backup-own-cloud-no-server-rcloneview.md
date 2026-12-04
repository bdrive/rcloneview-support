---
slug: google-photos-alternative-android-backup-own-cloud-no-server-rcloneview
title: "サーバー不要の Google Photos 代替：Android の写真を自分のクラウドへバックアップ — Backblaze B2、OneDrive、または自宅の NAS"
authors:
  - alex
description: "サーバー不要の Google Photos 代替：RcloneView Mobile が Android の写真と動画を Backblaze B2、OneDrive、または Synology NAS へ自動でバックアップします。"
keywords:
  - サーバー不要の Google Photos 代替
  - Android の写真を自分のクラウドへバックアップ
  - Android 写真 Backblaze B2 バックアップ
  - Android 写真 Synology NAS バックアップ
  - Android 写真 OneDrive バックアップ
  - Docker なしのセルフホスト写真バックアップ
  - Android 自動写真バックアップアプリ
  - RcloneView Mobile Media Backup
  - 写真バックアップの整合性チェック
  - RcloneView Photo Backup
tags:
  - RcloneView
  - mobile
  - android
  - backup
  - backblaze-b2
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# サーバー不要の Google Photos 代替：Android の写真を自分のクラウドへバックアップ — Backblaze B2、OneDrive、または自宅の NAS

:::tip[クイックアンサー]

- RcloneView Mobile をインストールし、Backblaze B2、OneDrive、または NAS を追加して **Media Backup**（PLUS）をオンにします。スマートフォンの新しい写真・動画と既存の写真・動画が、選んだフォルダーへアップロードされます。ホストするものも、Docker も、アカウントも不要です。
- アプリで 7 ステップです。クラウドのログイン情報やキーを用意し、初回は Wi-Fi で実行してください。
- クラウドの追加とファイルの閲覧は無料です。Media Backup、Check backup integrity、Free up space は PLUS です（Android：ライセンスキー、または RcloneView Desktop からの QR インポート）。
- **RcloneView Mobile を入手**（「RcloneView: Photo Backup」）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

スマートフォンは Google のストレージがいっぱいだと何度も知らせてきます。よくある逃げ道は Immich のようなセルフホストのギャラリーですが、自分でインストールして動かし続けるサーバーが必要です。あなたが求めているのはもっと小さなもの。Android スマートフォンのすべての写真と動画を、すでに管理しているストレージ、つまり Backblaze B2 のバケット、どのみち支払っている OneDrive のプラン、あるいはクローゼットの Synology NAS へ自動でコピーすることです。

<!-- truncate -->

## 始める前に

- Android 7.0 以降の Android スマートフォン。任意の最終ステップ Free up space（PLUS）には Android 11+ が必要です。
- バックアップ先 1 つとそのログイン情報：
  - **Backblaze B2：** Application Key ID と Application Key（[取得方法](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)）。
  - **OneDrive：** Microsoft アカウント。サインインはアプリ内のブラウザーで行います。
  - **Synology NAS：** SFTP または WebDAV を有効にし、ユーザーとパスワードを用意（[SFTP の設定](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)）。
- PLUS ライセンス：Media Backup（PLUS）にはライセンスが必要で、RcloneView Mobile にはアプリ内トライアルがありません。
- スマートフォンにすでにあるものをすべてアップロードする初回のために、Wi-Fi と充電済みのスマートフォン。

この方法がしないこと：バックアップするのはスマートフォンに保存された写真と動画です。Google Photos にしかない写真には触れません。また、サードパーティのアプリは Google の API でそれらを取り出せません。2025 年 3 月 31 日以降、Google Photos Library API は接続したアプリ自身がアップロードしたメディアのみを扱います（2026 年 12 月時点、[Google の告知](https://developers.google.com/photos/support/updates)）。それらを書き出すには Google Takeout を使います（[Takeout + RcloneView ガイド](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)）。このガイドでは Google Photos のリモートは接続しません。

## 設定する

### ステップ 1 — アプリをインストールして PLUS を有効にする

1. Google Play から **RcloneView: Photo Backup** をインストールします。
2. PLUS を有効にします。Android ではアプリ内で購入できません。**Register license**（メールアドレスと 16 文字のキー）を使うか、RcloneView Desktop にすでに PLUS ライセンスがあれば **Import QR from desktop** を使います。

**Settings** にライセンスの状態が表示されるはずです。

### ステップ 2 — クラウドを追加する

1. オンボーディング画面で **Add manually** を選びます（リモートがすでに RcloneView Desktop にある場合は **Import**）。
2. 「Add a cloud」で検索ボックスにプロバイダーを入力します。例：「B2」「OneDrive」「SFTP」。
3. フォームに入力します。B2 はキーの組を、OneDrive はサインインページを開き、SFTP や WebDAV は NAS のアドレス、ユーザー、パスワードを求めます。

**Home** タブの「My clouds」にクラウドが表示されるはずです。一度開いてフォルダーを閲覧し、ログインが有効か確認してください。認証情報は Android Keystore に保管されます。

### ステップ 3 — Media Backup を開いて写真へのアクセスを許可する

1. **Media Backup** タブをタップします。
2. 案内に従い、Android に求められたら写真と動画へのアクセスを許可します。

設定が「Where do we back up?」から始まるはずです。Media Backup は位置情報を保ったまま元のファイルを読み込みます。

### ステップ 4 — バックアップ先を選ぶ

1. 「Where do we back up?」で、ステップ 2 のクラウドを選びます。
2. バックアップフォルダー（例：`media-backup`）を設定し、パスのプレビューを確認します。

選んだクラウドが強調表示され、その下に完全な保存先パスが表示されるはずです。

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile Media Backup：Where do we back up? の画面。Home NAS WebDAV が選択され、SFTP Server、S3 Archive、Encrypted NAS が並び、バックアップフォルダー media-backup とパスのプレビューが表示" class="img-phone img-center" />

1 台のスマートフォンのバックアップ先は 1 か所です。2 つ目のコピーが欲しい場合は、ここでは 1 つのクラウドへバックアップし、そこからさらにコピーします。たとえばアプリの **Sync** タブでクラウド間の Sync ジョブ（PLUS）を使います。

### ステップ 5 — フォルダー構成を選ぶ

1. 「Folder layout」で **Year / Month folders**（既定）、**Year / Month / Day folders**、または **Flat folder** を選びます。

選んだ構成が概要に表示されるはずです。Year / Month なら、何年後でも NAS や B2 バケットを見て回りやすくなります。

### ステップ 6 — バックアップのルールを設定する

1. 「Backup rules」で、モバイルデータが無制限でなければ **Only on Wi-Fi** をオン（既定）のままにします。
2. **Minimum battery** は 30% のままにするか、上げます。
3. 含める対象を選びます。**Photos** と **Videos** はオン、スクリーンショットは既定でオフです。

最終ステップの前にルールの概要が表示されるはずです。

### ステップ 7 — バックアップを開始する

1. **Start backup** をタップします。
2. 「Looking through your media」がライブラリを確認するのを待つと、アップロードが始まります。

完了件数、保留 0、エラー 0 で終わる進行状況が表示されるはずです。

<img src="/support/images/en/captures/ios/media-backup-done-ios-dark-01.png" alt="RcloneView Mobile Media Backup の完了：DONE 48/48 items、Done 48、Pending 0、Errors 0、バックアップのルールと Check backup integrity のカード" class="img-phone img-center" />

ファイルは元の形式のままアップロードされます。HEIC は HEIC のまま、RAW+JPG の組は両方とも保存されます。アプリがクラウドのファイルを削除することはありません。

## Android で動かし続ける

Android は Media Backup をフォアグラウンドサービスとして実行するため、アプリを閉じても動き続けます。それでもメーカーのバッテリーセーバーが止めることがあります。アプリのバッテリー設定を開き、アプリ自身が勧める設定である **Unrestricted** にバッテリー使用量を変えてください。アップロードが 1 日止まると、アプリが「Backup hasn't progressed for a day」で知らせます。

## うまくいったか確認する

1. **Media Backup** タブで、スマートフォンのメディアとクラウドのコピーを比較する「Check backup integrity」（PLUS）を見つけ、**Run check now** をタップします。
2. 結果を待ちます。

件数とともに「All items verified」が表示されるはずです。結果が「Missing files detected」なら、チェックが欠けている項目を再アップロードします。**Monthly auto check** をオンにすると、自動で実行されます。

<img src="/support/images/en/captures/ios/backup-integrity-check-ios-dark-01.png" alt="Check backup integrity 実行後の RcloneView Mobile：下部のスナックバーに All items verified (48) と表示" class="img-phone img-center" />

**Home** タブでクラウドを開き、`Year/Month` フォルダーを見てファイルを確認することもできます。

**RcloneView Mobile を入手**（「RcloneView: Photo Backup」）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone と Android

| | Android | iPhone |
|---|---|---|
| バックグラウンドのバックアップ | フォアグラウンドサービス。バッテリー使用量を「Unrestricted」に設定 | iOS がアプリの実行タイミングを決めるため、アップロードの大半はアプリを開いている間に行われる |
| Free up space | Android 11+ | 利用可能 |
| PLUS の入手 | ライセンスキー、またはデスクトップからの QR インポート | アプリ内購入、ライセンスキー、または QR インポート |

## さらに進める：スマートフォンの空き容量を確保する

バックアップが確認できたら、**Free up space** はクラウドのコピーと一致する項目だけをスマートフォンから削除します（「Only items that match their cloud copy are removed」）。**Start check** をタップし、一覧を確認してから「`Remove {count} ({size})`」をタップします。各項目はまずクラウドと再照合され、Android では削除した写真がシステムのゴミ箱とアプリの **Trash** に 30 日間残ります。クラウドのコピーには一切触れません。Google Photos がバックアップ先の場合は利用できません。

## うまくいかないとき

| 症状 | 原因 | 対処 |
|---|---|---|
| 画面がオフになるとバックアップが止まる | バッテリーセーバーがアプリを制限している | バッテリー使用量を **Unrestricted** に設定 |
| 「Backup hasn't progressed for a day」 | Wi-Fi がない、またはバッテリーが最小値未満 | Wi-Fi に接続して充電するか、**Backup rules** を調整 |
| 項目に失敗の理由が表示される | ログインの期限切れ、または保存先に接続できない | **Retry** をタップ。ログインが期限切れならクラウドを再認証 |
| 「Media backup is a PLUS feature」 | このスマートフォンに PLUS ライセンスがない | **Register license**、または RcloneView Desktop から QR をインポート |
| 「Missing files detected」 | 一部のアップロードがクラウドに届かなかった | 整合性チェックに再アップロードさせ、もう一度実行 |

## よくある質問

**サーバーは必要ですか？** いいえ。Immich はサーバーが必要ですが、RcloneView Mobile は 68 のクラウドに対応し、中継サーバーもアカウントもなしにクラウドや NAS と直接通信します。

**すでに Google Photos にあるものも移してくれますか？** いいえ。スマートフォンにある新しいメディアと既存のメディアをバックアップします。Google Photos にしかない写真には Google Takeout を使ってください。

**一部の写真をスキップできますか？** はい。項目に **Exclude from backup** を付けると、「Excluded」フィルターに表示されます。

## 無料の機能と PLUS が必要な機能

- クラウドの追加、デスクトップからの QR インポート、閲覧と転送：無料。
- Media Backup：PLUS。
- Check backup integrity：PLUS（Media Backup の一部）。
- Free up space：PLUS（Android では Android 11+）。

iPhone：アプリ内購入で PLUS を購入します。Android：ライセンスキー、または RcloneView Desktop からの QR インポートで有効にします。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

すでにパソコンで RcloneView を使っていますか？ スマートフォンでキーを入力する代わりに、QR 1 つ（**Send to Mobile**）で RcloneView Desktop のすべてのリモートをインポートでき、PLUS ライセンス 1 つで両方のアプリを使えます。ストリーミングと同期も含めた概要は、[RcloneView Mobile：スマートフォンをバックアップ、ストリーミング、同期する](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)をお読みください。

**RcloneView Mobile を入手**（「RcloneView: Photo Backup」）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

---

**関連ガイド：**

- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [RcloneView Mobile：自分のクラウドでスマートフォンをバックアップ、ストリーミング、同期する](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Google Photos を外付けドライブや NAS にバックアップする方法 — Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)
- [Synology → クラウドを簡単に：RcloneView でオフサイトバックアップと同期](https://rcloneview.com/support/blog/synology-to-cloud-backup-with-rcloneview)

<CloudSupportGrid />
