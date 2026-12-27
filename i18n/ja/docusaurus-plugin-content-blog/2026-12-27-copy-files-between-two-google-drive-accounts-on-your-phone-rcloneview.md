---
slug: copy-files-between-two-google-drive-accounts-on-your-phone-rcloneview
title: "スマホで 2 つの Google Drive アカウント間のファイルをクラウドからクラウドへコピーする — RcloneView Mobile"
authors:
  - casey
description: "RcloneView Mobile を使って、iPhone や Android スマホで Google Drive アカウントのフォルダーを別のアカウントへコピーします。両方のアカウントを追加し、プレビューしてから実行します。"
keywords:
  - スマホで 2 つの Google Drive アカウント間のファイルをコピー
  - Google Drive アカウント間 ファイル転送 Android
  - Google Drive アカウント間 ファイル転送 iPhone
  - スマホで Google Drive から Google Drive へコピー
  - Google Drive のフォルダーを別のアカウントに移す
  - 1 つのアプリで 2 つの Google Drive アカウント
  - rclone Android Google Drive から Google Drive
  - クラウド間転送アプリ
  - RcloneView Mobile 同期ジョブ
tags:
  - RcloneView
  - google-drive
  - mobile
  - cloud-to-cloud
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# スマホで 2 つの Google Drive アカウント間のファイルをクラウドからクラウドへコピーする — RcloneView Mobile

:::tip[クイックアンサー]

- 両方の Google アカウントを RcloneView Mobile に追加し、一方の Drive のフォルダーからもう一方の Drive のフォルダーへの Sync ジョブ（PLUS）を作成します。コピー先のものを一切削除しない **Backup** を選んでください。
- 全 6 ステップで、パソコンもターミナルも不要です。両方の Google アカウントのログイン情報を用意し、Wi-Fi を使ってください。
- アカウントの追加、閲覧、ダウンロード、アップロードは無料なので、少数のファイルなら PLUS なしでも移せます。
- アプリを入手：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

Google アカウントの 1 つがいっぱいになった、または古いアカウントをやめるので、中のフォルダーをもう一方のアカウントに移したい。でも手元にあるのはスマホだけです。ファイルを 1 つずつ共有して手作業でコピーを作る方法は、文書 3 つなら十分でも、何年分ものスキャンが入ったフォルダーツリーには向きません。

<!-- truncate -->

## 設定する

### ステップ 1 — 両方の Google アカウントを追加する

1. Google Play または App Store から **RcloneView: Photo Backup** をインストールします。これは RcloneView Mobile のストアでの名前です。
2. **Add manually** をタップし、**Add a cloud** の選択画面で Google Drive をタップします。`Drive Old` のように役割がわかる名前を付けます。
3. アプリ内で開く Google のページでログインし、アクセスを許可します。
4. **Home** タブからもう一度 Google Drive を追加し、名前を `Drive New` にします。アクセスを許可する前に、Google のページに表示されているアドレスを確認してください。2 つ目のアカウントでなければなりません。

「My clouds」の下に `Drive Old` と `Drive New` が表示されます。それぞれを開き、そのアカウントにあるはずのフォルダーを探してください。

**RcloneView Desktop を使っている場合**、Google Drive にはもっと良い方法があります。スマホで追加したリモートは、rclone の全ユーザーが共有するクライアント ID を使います。rclone の作者は 2026 年 11 月に [rclone フォーラムで](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)、この ID が 2027 年 4 月 1 日から大幅にレート制限されると報告しました。デスクトップで[自分専用の Google Drive クライアント ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) を使って両方のアカウントを設定してください。次にデスクトップで **Send to Mobile** を開き、スマホで「Import from Desktop」をタップして QR コードをスキャンし、6 桁の PIN を入力します。

### ステップ 2 — コピー元フォルダーを選ぶ

1. **Sync** タブを開き、**New Sync job**（PLUS）を開始します。
2. **Choose a source** で `Drive Old` をタップします。
3. **Source folder** で **Change** をタップし、コピーしたいフォルダーを開きます。中にあるものはすべて一緒にコピーされます。
4. **Continue** をタップします。

<img src="/support/images/en/captures/ios/sync-new-job-source-ios-dark-01.png" alt="RcloneView Mobile の New Sync job、5 ステップ中 1 番目の Choose a source 画面。My Device と 3 つのデモクラウドの一覧で 1 つが選択され、コピー元フォルダー /Photos の横に Change ボタンがある" class="img-phone img-center" />

5 ステップ中のステップ 2 に進みます。この記事のスクリーンショットはデモサーバーのもので、実際の一覧には 2 つの Drive の名前が表示されます。

### ステップ 3 — コピー先フォルダーを選ぶ

1. **Choose a destination** で `Drive New` をタップします。コピー元のアカウントは「Same as source — not selectable」と表示されてグレーアウトされるため、誤って選ぶことはありません。
2. **Destination folder** で **Change** をタップし、新しいフォルダーを作成します（例：`From old account`）。フォルダーを分けておけば、既存のファイルと混ざりません。
3. **Full path** の行を確認し、**Continue** をタップします。

<img src="/support/images/en/captures/ios/sync-new-job-destination-ios-dark-01.png" alt="RcloneView Mobile の New Sync job、5 ステップ中 2 番目の Choose a destination 画面。コピー元のクラウドは選択できないようグレーアウトされ、別のクラウドが選択され、コピー先フォルダーのフルパスが表示されている" class="img-phone img-center" />

ステップ 3 の **Choose the operation** が表示されます。

### ステップ 4 — Sync ではなく Backup を選ぶ

1. SAFE と表示され、「Same as rclone copy」と書かれた **Backup** をタップします。
2. **Continue** をタップします。

<img src="/support/images/en/captures/ios/sync-new-job-operation-ios-dark-01.png" alt="RcloneView Mobile の 5 ステップ中 3 番目の Choose the operation 画面。SAFE と表示された Backup が選択され、CAUTION と表示された Sync はコピー元にないファイルがコピー先から削除されると警告している" class="img-phone img-center" />

| | Backup | Sync |
|---|---|---|
| コピー元の新しいファイル | コピーされる | コピーされる |
| 変更されたファイル | コピー先を上書き | コピー先を上書き |
| コピー先にしかないファイル | 残る | **削除される** |

**Sync** はコピー先フォルダーをコピー元と同じ内容にします。ほかのファイルが入っているフォルダーを指定すると、それらを削除します。アカウント間で 1 回だけコピーする場合には必要ありません。

### ステップ 5 — 実行のタイミングを決める

1. **When to run?** で「Manual only」を選びます。
2. 最後の画面でジョブに名前を付け、**Wi-Fi only** はオンのままにします。
3. 概要を読み、**Create job** をタップします。

**Sync** タブにジョブが表示されます。

## プレビューしてから実行する

### ステップ 6 — コピーの前に一覧を確認する

1. ジョブを開き、**Preview changes** を使います。これは何もコピーしない試験実行です。
2. ADD、UPDATE、DELETE を確認します。新しいフォルダーへの **Backup** なら、すべてが ADD に入り、DELETE は空のはずです。
3. 一覧に問題がなければジョブを実行します。後から **Run now** で開始することもできます。
4. コピーに時間がかかる場合は、スマホを充電器につなぎ、アプリを開いたままにしてください。

ファイル数を含む進行状況と **Stop** ボタンが表示されます。

「クラウドからクラウドへ」とは、ファイルを自分でスマホに保存してアップロードし直す必要がないという意味です。スマホが何もしないという意味ではありません。データは一方のアカウントから下り、もう一方のアカウントへ上る形で、スマホの回線を通ると考えてください。**Wi-Fi only** をオンにしておく価値があるのはそのためです。

## うまくいったか確認する

1. 実行が終わったら結果を確認します。Transferred の数はプレビューと一致し、Failed は 0 のはずです。
2. **Home** で `Drive New` を開き、`From old account` に移動してファイルをいくつか開きます。
3. もう一度 **Preview changes** を使います。コピー元に変更がなければ、ADD は空か、まだコピーが必要なものだけが表示されるはずです。
4. この確認が済むまで、`Drive Old` の元ファイルは残しておいてください。

**RcloneView Mobile を入手**（「RcloneView: Photo Backup」）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Google ドキュメント、スプレッドシート、スライドはどうなるか

これらは通常のファイルではないため、元の形のままでは届きません。2026 年 12 月時点の [rclone の Google Drive ページ](https://rclone.org/drive/)によると、既定では `.docx`、`.xlsx`、`.pptx` としてエクスポートされ、アップロード時に元の形式へは変換されません。新しいアカウントには Office ファイルが入ります。Google ドキュメントのまま残したい文書は、もう一方のアカウントと共有し、[そのアカウントでコピーを作成](https://support.google.com/docs/answer/49114)してください。

## 少数のファイルを PLUS なしで移す

**Copy** と **Move** は、ファイルブラウザーでは 1 つのクラウドの中でしか使えないため、アカウントをまたげません。ファイルが少数の場合：

1. `Drive Old` でファイルの「⋯」メニューを開き、**Download** をタップします。
2. `Drive New` でアップロードを開始し、**Files** を選んで、ダウンロードしたファイルを選択します。

スマホの容量は使いますが、無料です。

## iPhone と Android

| | iPhone | Android |
|---|---|---|
| 自分で開始した実行中にアプリを離れたとき | iOS 26 以降では Live Activity として表示されながら続行（iOS が終了させることもある）。iOS 26 未満では約 30 秒 | バックグラウンドで続行 |
| 繰り返したい場合の「Run automatically」（PLUS） | 実行時期は iOS が決め、正確な時刻はない。1 時間以内に実行できなければ、タップして実行する通知が届く | 「Alarms & reminders」を許可すると、設定した時刻に実行 |
| **Download** の保存先 | Files アプリ > RcloneView | Download/RcloneView |
| PLUS の入手方法 | アプリ内購入 | ライセンスキー、または RcloneView Desktop からの QR インポート |

「Notify me」はどちらでもリマインダーで、タップするとジョブが始まります。

## うまくいかないとき

| 症状 | 原因 | 対処 |
|---|---|---|
| 両方の項目に同じファイルが表示される | Google のページが 1 つ目のアカウントで再びログインした | 2 つ目の項目を「⋯」メニューから削除し（ファイルはクラウドに残る）、ステップ 1 をやり直す |
| 「Sync is a PLUS feature」 | アプリが無料の状態 | PLUS を有効にするか、ダウンロードしてアップロードする方法を使う |
| コピーが遅い、または Google がレート制限を報告する | 共有クライアント ID が混雑している、または小さなファイルが多い | 時間をおいてジョブを再実行するか、自分専用のクライアント ID を使うリモートをインポートする（[遅くなる理由](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview)） |
| 非常に大きなコピーが途中で止まる | Google Workspace の制限で、ユーザーごとに [24 時間でアップロードとコピーを合わせて 750 GB](https://support.google.com/a/answer/172541) まで（2026 年 12 月時点）。または新しいアカウントがいっぱい | 空き容量を確認し、翌日ジョブを再実行する。コピー済みのファイルはスキップされる |
| 「Re-authenticate」が表示される | そのアカウントのログインが期限切れ | タップして同じアカウントでログインする |

## 無料の機能と PLUS が必要な機能

- 手動または QR での両方の Google アカウントの追加：無料
- 閲覧、ダウンロード、アップロード：無料
- **Backup**、**Sync**、**Preview changes** を含む Sync ジョブ：PLUS

iPhone：アプリ内購入で PLUS を購入します。Android：ライセンスキーを使うか、RcloneView Desktop から QR でインポートします。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

古いアカウントを完全にやめる場合は、[学校の Google Drive を個人アカウントに移す](https://rcloneview.com/support/blog/graduating-move-school-google-drive-to-personal-account-rcloneview)手順を進めてください。そこにある確認項目は、まもなく使えなくなるどのアカウントにも当てはまります。RcloneView Desktop も使っているなら、QR 1 つですべてのリモートをスマホにインポートでき、PLUS ライセンス 1 つで両方のアプリを使えます。

**RcloneView Mobile を入手**（「RcloneView: Photo Backup」）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**出典：** [rclone Google Drive バックエンド](https://rclone.org/drive/) · [Google：保存容量とアップロードの上限](https://support.google.com/a/answer/172541) · [rclone フォーラム：Google Drive クライアント ID に関するお知らせ](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**関連ガイド：**

- [自分専用の Google Drive クライアント ID を使う](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [卒業しますか？ 学校の Google Drive を個人アカウントに移す](https://rcloneview.com/support/blog/graduating-move-school-google-drive-to-personal-account-rcloneview)
- [パソコンで 2 つの Google Drive アカウントを同期する](https://rcloneview.com/support/blog/sync-two-google-drive-accounts-rcloneview)
- [Copy、Sync、Move の違い：ファイルを削除するのはどれ？](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)

<CloudSupportGrid />
