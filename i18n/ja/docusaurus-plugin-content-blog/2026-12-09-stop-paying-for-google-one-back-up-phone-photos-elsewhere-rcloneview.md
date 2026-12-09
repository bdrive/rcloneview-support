---
slug: stop-paying-for-google-one-back-up-phone-photos-elsewhere-rcloneview
title: "Google のストレージがいっぱい？新しいスマホの写真を別のクラウドにバックアップし続ける — OneDrive、Dropbox、pCloud"
authors:
  - steve
description: "Google のストレージがいっぱい？RcloneView Mobile の Media Backup で、新しいスマホの写真を OneDrive、Dropbox、pCloud にバックアップし続けましょう。iPhone と Android、手順付き。"
keywords:
  - 'Google のストレージがいっぱいのとき新しいスマホの写真を別のクラウドにバックアップ'
  - Google ストレージ いっぱい スマホの写真
  - Google フォトの代わりに OneDrive にスマホの写真をバックアップ
  - iPhone の写真を Dropbox に自動バックアップ
  - Android の写真を pCloud にバックアップ
  - Google One なしで家族写真をバックアップ
  - 別のクラウドへ写真を自動バックアップ
  - RcloneView Mobile Media Backup
  - RcloneView Photo Backup アプリ
tags:
  - RcloneView
  - mobile
  - backup
  - onedrive
  - dropbox
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google のストレージがいっぱい？新しいスマホの写真を別のクラウドにバックアップし続ける — OneDrive、Dropbox、pCloud

:::tip[クイックアンサー]

- スマホの写真のバックアップ先を、すでに空きのあるクラウドに向けましょう。RcloneView Mobile の **Media Backup**（PLUS）は、スマホの写真と動画を OneDrive、Dropbox、pCloud のフォルダーにアップロードし、新しいものも追加し続けます。
- iPhone または Android のアプリで 6 ステップ。その後 Google フォトのバックアップをオフにして、新しい写真が Google の容量に含まれないようにします。OneDrive、Dropbox、pCloud のログイン情報を用意してください。
- クラウドの追加とファイルの閲覧は無料です。Media Backup は PLUS です：iPhone はアプリ内課金、Android はライセンスキー、または RcloneView Desktop からの QR インポート。
- **RcloneView Mobile を入手**（"RcloneView: Photo Backup"）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

「ストレージがいっぱいです」のバナーが何度も出て、その原因は子どもたちの写真です。すべての Google アカウントの無料ストレージは Gmail、Google ドライブ、Google フォトで共有されています（[Google One ヘルプ](https://support.google.com/googleone/answer/9312312)、2026 年 12 月時点）。だから学芸会の動画が増えるたびにメールの容量まで減っていきます。すでに Microsoft 365 ファミリープランや Dropbox、pCloud のアカウントにお金を払っているなら、新しい写真はそちらに送りたいはずです。

<!-- truncate -->

## 変わること、変わらないこと

- **対象はスマホにある写真と動画です**：すでにあるものと、これから撮るすべてのもの。
- **既存の Google フォトのライブラリは移動しません。** サードパーティのアプリは Google の API でそれを読めません。2025 年 3 月 31 日以降、Google Photos Library API はアプリ自身がアップロードしたメディアしか管理できません（[Google Photos APIs updates](https://developers.google.com/photos/support/updates)、2026 年 12 月時点）。Google フォトにすでにあるものすべてのコピーは Google Takeout で取得してください。[Google Takeout + RcloneView で Google フォトをバックアップ](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)を参照してください。

## 始める前に

- iOS 15 以降、または Android 7.0 以降のスマホ。
- 写真を保存する空きのある OneDrive、Dropbox、pCloud のアカウントとそのパスワード。
- PLUS ライセンス：Media Backup（PLUS）に必要で、アプリにアプリ内トライアルはありません。
- 初回実行用の Wi-Fi と充電器：スマホにすでにあるものをすべてアップロードします。

## 設定する

### ステップ 1 — アプリをインストールして PLUS を用意する

1. App Store または Google Play から **RcloneView: Photo Backup** をインストールします。
2. PLUS を用意します：
   - **iPhone：** アプリ内で購入します（"Plus Yearly" または "Plus Lifetime"）。購入するとライセンスキーもメールで届き、RcloneView Desktop でも使えます。
   - **Android：** メールアドレスと 16 文字のキーで **Register license** を使うか、RcloneView Desktop から QR をインポートします。

これで **Settings** に、"Using RcloneView for free" の代わりに "Lifetime License" や "Subscription · until \{date\}" などのライセンスが表示されます。

### ステップ 2 — OneDrive、Dropbox、pCloud を追加する

1. 最初の画面で **Add manually** をタップします（クラウドがすでに RcloneView Desktop にあるなら **Import**）。
2. "Add a cloud" の検索欄に `OneDrive`、`Dropbox`、`pCloud` と入力して選びます。
3. アプリ内で開くページでサインインし、アクセスを許可します。

これで **Home** タブの "My clouds" にクラウドが表示されます。タップしてフォルダーを一度開き、ログインできているか確かめてください。

### ステップ 3 — Media Backup を開き、写真へのアクセスを許可する

1. **Media Backup** タブをタップし、案内に従います。
2. スマホに聞かれたら、写真と動画へのアクセスを許可します。

<img src="/support/images/en/captures/ios/media-backup-intro-ios-dark-01.png" alt="RcloneView Mobile の Media Backup 最初の画面：Keep your photos and videos safe、どのクラウドでも・Wi-Fi のみ・クラウドのファイルを削除しないのカードと Start backup ボタン" class="img-phone img-center" />

iPhone で一部の写真だけを許可すると、アプリに "Only the photos you selected will be backed up" と表示されます。家族の写真を残すなら、フルアクセスを許可するか、あとで "Change selection" をタップしてください。

これで次の画面に "Where do we back up?" と表示されます。

### ステップ 4 — クラウドとフォルダーを選ぶ

1. "Where do we back up?" で、ステップ 2 のクラウドをタップします。
2. バックアップフォルダーを設定します。両親が同じ OneDrive や Dropbox にバックアップするなら、`photos-mom` と `photos-dad` のようにスマホごとにフォルダーを分けてください。
3. プレビュー行でフルパスを確認します。

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile の Where do we back up? 画面：SFTP Server、S3 Archive、Encrypted NAS の中から Home NAS WebDAV を選択、バックアップフォルダーに media-backup を入力、パスのプレビュー" class="img-phone img-center" />

スクリーンショットはデモサーバーを表示しています。あなたのクラウドも同じ一覧に表示されます。

バックアップ先はスマホごとに 1 つです。

### ステップ 5 — フォルダー構成を選ぶ

1. "Folder layout" で、既定の **Year / Month folders** のままにします。

年と月のフォルダーなら、「2026 年のクリスマス」も何年後でも見つけやすくなります。

### ステップ 6 — ルールを設定して開始する

1. "Backup rules" で **Only on Wi-Fi** をオンのままにすれば、海外旅行中にデータ通信量を使いません。
2. **Minimum battery** は 30% のままにします。
3. **Photos** と **Videos** はオンのままにします。スクリーンショットは既定でオフなので、必要なときだけオンにしてください。
4. **Start backup** をタップします。

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="RcloneView Mobile の Backup rules 画面：Only on Wi-Fi オン、Minimum battery 30%、Photos と Videos オン、Screenshots オフ、Start backup ボタン" class="img-phone img-center" />

これでアプリのスキャン中は "Looking through your media" が表示され、その後アップロード数が表示されます。写真は元の形式でアップロードされます：HEIC は HEIC のまま、RAW+JPG のペアは両方アップロードされます。

### ステップ 7 — Google フォトが Google ストレージを埋めないようにする

空白期間が生じないよう、「うまくいったか確認する」の整合性チェックですべての項目が確認されてから行ってください。

1. Google フォトアプリを開き、プロフィール写真をタップします。
2. **Photos settings** › **Backup** をタップし、**Backup** をオフにします（[Google フォト ヘルプ](https://support.google.com/photos/answer/6193313)、Android の手順、2026 年 12 月時点）。

これで Google フォトの **Backup** スイッチがオフになり、新しい写真は別のクラウドにだけ送られます。

## うまくいったか確認する

1. **Media Backup** タブの "Check backup integrity" で **Run check now** をタップします。スマホのメディアとクラウドのコピーを比較します。
2. "All items verified (\{count\})" になるまで待ちます。"Missing files detected" と表示された場合は、アプリが足りないものを再アップロードします。その後もう一度チェックしてください。
3. **Monthly auto check** をオンにします。
4. **Home** タブ、またはパソコンでクラウドを開き、`Year/Month` フォルダーの中を確認します。

**RcloneView Mobile を入手**（"RcloneView: Photo Backup"）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone と Android

| | iPhone | Android |
|---|---|---|
| バックグラウンドでのアップロード | アプリがバックグラウンドで動くタイミングは iOS が決めるため、アップロードの大半はアプリを開いている間に行われます。ときどき Wi-Fi 環境でアプリを開いてください | フォアグラウンドサービスとして動作します。メーカーの省電力機能に止められないよう、アプリのバッテリー使用を "Unrestricted" に設定してください |
| Live Photos | 静止画のみバックアップされます | — |
| PLUS の入手 | アプリ内課金 | ライセンスキー、または RcloneView Desktop からの QR インポート |
| Free up space (PLUS) | 利用可能 | Android 11 以降 |

## さらに：スマホの空きも作る

すべて確認済みになったら、**Free up space**（PLUS、Media Backup 内）が、クラウドのコピーと一致する項目だけをスマホから削除します。**Start check** をタップし、`Remove {count} ({size})` ボタンをタップします。削除した項目は 30 日間、iPhone では「最近削除した項目」に、Android ではシステムのゴミ箱とアプリの **Trash** に残ります。OneDrive、Dropbox、pCloud のコピーには一切手を触れません。iCloud 写真がオンの iPhone では、写真を削除すると iCloud とほかの Apple デバイスからも削除されます。

## うまくいかないとき

| 症状 | 原因 | 対処 |
|---|---|---|
| "Media backup is a PLUS feature" | このスマホに PLUS ライセンスがない | アプリで PLUS を購入（iPhone）、または **Register license** / デスクトップから QR をインポート（Android） |
| "Backup hasn't progressed for a day" | Wi-Fi がない、またはバッテリーが **Minimum battery** を下回っている | Wi-Fi に接続して充電するか、"Backup rules" を調整 |
| アプリを閉じるとアップロードが止まる（Android） | 省電力機能がアプリを制限している | バッテリー使用を "Unrestricted" に設定 |
| iPhone でアップロードが進まない | iOS がアプリのバックグラウンド実行をたまにしか許可しない | 初回が終わるまで Wi-Fi と充電中の状態でアプリを開いておく |
| サインインのメッセージとともに項目が失敗する | OneDrive、Dropbox、pCloud のログインの有効期限切れ | クラウドで "Re-authenticate" を使い、**Retry** をタップ |

## FAQ

**これで Google アカウントの空きは増えますか？** それだけでは増えません。Google フォトのバックアップをオフにすると、新しい写真が加わらなくなるだけです。容量は Google フォトから項目を削除したときにだけ戻るので、先に Takeout でコピーを取ってください。

**68 のクラウドで使えますか、それともこの 3 つだけですか？** RcloneView Mobile は 68 のクラウドで使えます。OneDrive、Dropbox、pCloud は家族でよく選ばれるものにすぎません。

## 無料の機能と PLUS が必要な機能

- OneDrive、Dropbox、pCloud の追加、閲覧、ファイルのアップロードとダウンロード：無料。
- Media Backup（写真と動画の自動バックアップ）：PLUS。
- Check backup integrity：PLUS、Media Backup の一部。
- Free up space：PLUS（Android では Android 11 以降）。

iPhone：アプリ内で PLUS を購入。Android：ライセンスキー、または RcloneView Desktop からの QR インポートで有効化。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

Google フォトに数年分の写真がすでにありますか？[Google Takeout + RcloneView で Google フォトをバックアップ](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)に従って Google Takeout で一度書き出し、同じクラウドにコピーしてください。パソコンで RcloneView を使っているなら、スマホごとにサインインし直す代わりに QR 1 つ（**Send to Mobile**）ですべてのリモートをインポートでき、PLUS ライセンス 1 つで両方のアプリを使えます。

**RcloneView Mobile を入手**（"RcloneView: Photo Backup"）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**出典：** [Google One ヘルプ：Google のストレージの仕組み](https://support.google.com/googleone/answer/9312312) · [Google フォト ヘルプ：写真や動画をバックアップする](https://support.google.com/photos/answer/6193313) · [Google Photos APIs：アップデート](https://developers.google.com/photos/support/updates)

---

**関連ガイド：**

- [RcloneView のライセンスの種類](https://rcloneview.com/support/howto/rcloneview-basic/free-license-vs-plus-license)
- [RcloneView Mobile：自分のクラウドでスマホをバックアップ、ストリーミング、同期](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Google フォトを外付けドライブや NAS にバックアップする方法 — Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)
- [クラウドストレージがいっぱい？複数のクラウドで空きを作る 5 つの方法](https://rcloneview.com/support/blog/cloud-storage-full-free-up-space-multiple-clouds-rcloneview)

<CloudSupportGrid />
