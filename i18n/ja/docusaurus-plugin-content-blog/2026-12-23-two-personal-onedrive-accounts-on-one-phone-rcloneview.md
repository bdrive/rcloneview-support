---
slug: two-personal-onedrive-accounts-on-one-phone-rcloneview
title: "サインアウトせずに 1 台のスマホで 2 つの個人用 OneDrive アカウントを開く — RcloneView Mobile を使って"
authors:
  - casey
description: "サインアウトせずに 1 台のスマホで 2 つの個人用 OneDrive アカウントを開けます。RcloneView Mobile にそれぞれ別のクラウドとして追加します。iPhone と Android で無料。"
keywords:
  - "サインアウトせずに 1 台のスマホで 2 つの個人用 OneDrive アカウントを開く"
  - "1 台のスマホに 2 つの個人用 OneDrive アカウント"
  - "Android 2 つ目の個人用 OneDrive アカウント"
  - "iPhone 複数の OneDrive アカウント"
  - "OneDrive アプリ 個人用アカウントは 1 つだけ"
  - "サインアウトせずに OneDrive アカウントを切り替える"
  - "1 台のスマホに 2 つの Microsoft アカウント"
  - "1 つのアプリで 2 つの Google Drive アカウント"
  - "RcloneView Mobile OneDrive"
tags:
  - RcloneView
  - mobile
  - onedrive
  - multi-cloud
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# サインアウトせずに 1 台のスマホで 2 つの個人用 OneDrive アカウントを開く — RcloneView Mobile を使って

:::tip[クイックアンサー]

- OneDrive アプリが受け付ける個人用アカウントは一度に 1 つです。RcloneView Mobile なら、Microsoft アカウントをそれぞれ別のクラウドとして追加すれば、両方ともサインインしたまま **Home** タブに並びます。
- 4 ステップです。両方のメールアドレスとパスワード、それに Microsoft のセキュリティコードを受け取る電話またはアプリを用意してください。
- 両アカウントの追加、閲覧、アップロード、ダウンロードは Free です。一方のアカウントからもう一方へ直接コピーするのは Sync ジョブ(PLUS)です。
- アプリを入手:[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

一方の OneDrive には、古い Hotmail アドレスで家族の写真が入っています。もう一方は、今使っている Outlook.com アカウントに付いてきたものです。「もう一方」のファイルが必要になるたびに、サインアウトし、サインインし、セキュリティコードを待ち、戻るためにまた同じことを繰り返します。

<!-- truncate -->

## OneDrive アプリでサインアウトが必要な理由

これはアプリの制限で、アカウントの不具合ではありません。2026 年 12 月時点で、Microsoft の [Android](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-android) 向けと [iPhone](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-ios) 向けのページは、どちらも OneDrive アプリに追加できる「個人用アカウントは 1 つだけ」としています。別の個人用アカウントを開くには、今のアカウントからサインアウトします。

2 つのアカウントが個人用 1 つと職場または学校用 1 つなら、このガイドは必要ありません。OneDrive アプリは両方を登録して切り替えられます。

RcloneView Mobile は OneDrive アプリにもアカウントにも手を加えません。OneDrive に直接つながり、ログインごとに別のクラウドとして保存するので、2 つの個人用アカウントは一覧の 2 つの項目になります。OneDrive アプリも入れたままでかまいません。

## 始める前に

- iOS 15.0 以降の iPhone、または Android 7.0 以降の Android スマホ。
- 両方の Microsoft アカウントのメールアドレスとパスワード。
- 2 つのアカウントを見分ける手がかり。たとえば片方にしかないフォルダー。

## 設定する

### ステップ 1 — アプリをインストール

1. Google Play または App Store から **RcloneView: Photo Backup** をインストールします。これが RcloneView Mobile のストアでの名前です。
2. 開いて **Add manually** をタップします。RcloneView のアカウントを作る必要はありません。

**Add a cloud** ピッカーが表示されるはずです。

### ステップ 2 — 1 つ目の OneDrive アカウントを追加

1. 検索ボックスに `OneDrive` と入力するか、「Frequently used」を横にスワイプします。
2. OneDrive をタップします。どのアカウントかわかる名前を付けます。たとえば `OneDrive Family`。
3. アプリ内のブラウザーで開く Microsoft のサインインページに進みます。1 つ目のアカウントでサインインし、アクセス許可を承認します。

<img src="/support/images/en/captures/ios/add-cloud-picker-ios-dark-01.png" alt="RcloneView Mobile の Add a cloud ピッカー。検索ボックス、Import from Desktop、Google Drive・Amazon S3・WebDAV・SFTP の Frequently used カード、Object Storage の一覧" class="img-phone img-center" />

**Home** タブの「My clouds」に `OneDrive Family` が表示されるはずです。

### ステップ 3 — 2 つ目のアカウントを追加

1. **Home** で **+** ボタンをタップし、もう一度 **Add a cloud** を開きます。
2. もう一度 OneDrive を選び、別の名前を付けます。たとえば `OneDrive Personal`。
3. サインインページで何かを承認する前に、どのアカウントが表示されているかを確認します。1 つ目のアカウントが出てきたら、別のアカウントを使う選択をして、2 つ目のメールアドレスを入力します。

「My clouds」に OneDrive の項目が 2 つ表示されるはずです。2 つ目を追加しても、1 つ目はサインアウトされていません。

### ステップ 4 — 両方を開く

1. `OneDrive Family` をタップし、そのアカウントにしかないフォルダーを探します。
2. **Home** に戻って `OneDrive Personal` をタップし、そちらのフォルダーを確認します。

<img src="/support/images/en/captures/ios/home-cloud-list-ios-dark-01.png" alt="RcloneView Mobile の Home タブ。上に My device、My clouds に 4 つのデモ項目(Home NAS WebDAV、SFTP Server、S3 Archive、Encrypted NAS)、プラスボタン" class="img-phone img-center" />

スクリーンショットはデモ用のクラウドです。あなたの画面では同じ場所に 2 つの OneDrive の名前が並び、アカウントの切り替えはもう一方の名前をタップするだけです。

**RcloneView Mobile を入手** ("RcloneView: Photo Backup"):[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## うまくいったか確認する

1. アプリを完全に閉じて、もう一度開きます。どちらの項目もパスワードなしで開くはずです。
2. 一方のアカウントに小さなテストファイルをアップロードします。フォルダーを開き、アップロードボタンをタップして、**Photos & videos**、**Take photo**、**Files** のいずれかを選びます。
3. **Transfers** タブを開きます。ファイルが「Recently completed」に表示されるはずです。
4. ファイルがそのアカウントにあり、もう一方にはないことを確認します。

## 一方のアカウントからもう一方へファイルを渡す

ファイルブラウザーの **Move** と **Copy** は、1 つのクラウドの中で働きます。2 つのアカウントは 2 つのクラウドとして扱われるので、次のどちらかを選びます。

- **数ファイルなら、Free:** 1 つ目のアカウントでファイルの「⋯」メニューを開き、**Download** をタップします。次に 2 つ目のアカウントを開き、アップロードボタンをタップし、**Files** を選んで、保存したばかりのファイルを選びます。スマホを経由するため、空き容量が必要で、データ通信も 2 回分かかります。
- **フォルダーごとなら、Sync ジョブ(PLUS)で:** **Sync** タブで、一方の OneDrive をソース、もう一方を宛先にして **New Sync job** を作成します。宛先で決して削除しない **Backup** を選び、実行前に **Preview changes** を使います。ファイルを先にスマホへ保存する必要はありません。

## iPhone と Android

| | iPhone | Android |
|---|---|---|
| **Download** の保存先 | Files アプリ > RcloneView | Download/RcloneView |
| アプリの「My device」 | アプリ自身のフォルダーのみ | 「All files access」を許可すると共有ストレージ全体 |
| ログイン情報の保管場所 | iOS Keychain | Android Keystore |
| PLUS の入手方法 | アプリ内購入 | ライセンスキー、または RcloneView Desktop からの QR インポート |

## うまくいかないとき

| 症状 | 原因 | 対処 |
|---|---|---|
| 両方の項目に同じファイルが表示される | サインインページが 1 つ目のアカウントを使い回した | **Home** で「⋯」メニューを開き、2 つ目の項目を **Delete** してステップ 3 をやり直します。消えるのは接続だけで、クラウドのファイルはそのまま残ります |
| 一方のアカウントに「Re-authenticate」と表示される | そのログインの期限が切れた | タップして同じアカウントでサインインします。もう一方には影響しません |
| 名前でファイルを探せない | アプリにはクラウド内の検索がない | フォルダーを開き、**Name** または **Date** で並べ替えます |
| 「Sync is a PLUS feature」 | Free で **Sync** タブを開いた | 数ファイルなら **Download** してからアップロードします |

## FAQ

**3 つ目のアカウントも追加できますか?** はい。別の名前でステップ 3 を繰り返します。

**Google Drive や Dropbox の 2 つのアカウントでもできますか?** はい。**Add a cloud** で、アカウントごとに 1 回ずつ Google Drive または Dropbox を選びます。アプリは 68 のクラウドに対応し、異なるサービスも同じ一覧に並びます。

**ファイルは RcloneView のサーバーを通りますか?** いいえ。アプリは中間サーバーなしで OneDrive と直接通信します。

## 無料の機能と PLUS が必要な機能

- 両方の OneDrive アカウントを追加し、一覧に並べて開くこと:Free。
- アップロード、**Download**、名前の変更、削除、1 つのアカウント内での移動とコピー:Free。
- **Transfers** タブ:Free。
- 2 つのアカウント間の Sync ジョブ:PLUS。

iPhone:アプリ内購入で PLUS を購入します。Android:ライセンスキー、または RcloneView Desktop からの QR インポートで有効にします。[価格](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

スマホに両方のアカウントがそろったら、パソコンでも同じことをしましょう:[PC で 2 つ目の個人用 OneDrive を開く](https://rcloneview.com/support/blog/you-are-already-syncing-a-personal-onedrive-on-this-computer-two-accounts-rcloneview)。両方がすでに RcloneView Desktop にあるなら、サインインし直す代わりに 1 つの QR ですべてのリモートをスマホに取り込め、1 つの PLUS ライセンスで両方のアプリを使えます。

**RcloneView Mobile を入手** ("RcloneView: Photo Backup"):[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**出典:** [Microsoft サポート:Android で OneDrive を使用する](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-android) · [Microsoft サポート:iOS で OneDrive を使用する](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-ios)

---

**関連ガイド:**

- [自動ログイン(OneDrive、Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- ["You are already syncing a personal OneDrive on this computer" — それでも 2 つ目の個人用 OneDrive を開く](https://rcloneview.com/support/blog/you-are-already-syncing-a-personal-onedrive-on-this-computer-two-accounts-rcloneview)
- [スマホの写真とファイルを NAS や S3 バケットにアップロード(無料)](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [RcloneView Mobile:自分のクラウドでスマホをバックアップ、ストリーミング、同期](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)

<CloudSupportGrid />
