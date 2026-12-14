---
slug: icloud-storage-full-back-up-new-iphone-photos-own-cloud-rcloneview
title: "iCloud ストレージがいっぱい?新しい iPhone の写真を代わりに自分のクラウドへバックアップ — Google Drive、OneDrive、Backblaze B2"
authors:
  - kai
description: "iCloud ストレージがいっぱい?iCloud の容量を買い足す代わりに、RcloneView Mobile で新しい iPhone の写真を Google Drive、OneDrive、Backblaze B2 にバックアップし続けましょう。"
keywords:
  - iCloud ストレージがいっぱい 新しい iPhone の写真を自分のクラウドにバックアップ
  - iCloud ストレージがいっぱい 写真がアップロードされない
  - iCloud の代わりに iPhone の写真を Google Drive にバックアップ
  - iPhone の写真を OneDrive に自動バックアップ
  - iPhone 写真 Backblaze B2 バックアップ
  - iCloud ストレージ追加購入の代わり
  - RcloneView Mobile Media Backup iPhone
  - バックアップ後に iCloud と iPhone の空き容量を確保
  - iCloud+ なしで iPhone 写真をバックアップ
tags:
  - RcloneView
  - mobile
  - ios
  - backup
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# iCloud ストレージがいっぱい?新しい iPhone の写真を代わりに自分のクラウドへバックアップ — Google Drive、OneDrive、Backblaze B2

:::tip[クイックアンサー]

- iCloud がいっぱいになると、新しい写真は iCloud 写真にアップロードされなくなります。RcloneView Mobile の **Media Backup**(PLUS)を、すでに持っているクラウド(Google Drive、OneDrive、Backblaze B2 のバケットなど)に向ければ、新しい写真とビデオはすべてそちらに保存されます。
- iPhone で 6 ステップ、コンピューターもターミナルも不要です。後で **Delete backed-up photos from phone**(PLUS)を使えば、クラウドのコピーと一致する写真だけを削除できます。
- どちらの機能も PLUS が必要です(アプリ内トライアルはありません)。アプリの入手: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

iPhone が iCloud ストレージがいっぱいだと何度も知らせてきますが、写真のためだけに月額プランをまた上げたくはありません。一方で、すでに別の場所のストレージにお金を払っています。Microsoft 365 プランの OneDrive、空きのある Google Drive、あるいは Backblaze B2 のバケットです。目標はシンプルです。これからの新しい写真は、コンピューターを介さずに安全にそのクラウドへ保存されるようにすることです。

<!-- truncate -->

## 今、新しい写真が危険な理由

2026 年 12 月時点の Apple のページ [iCloud ストレージを管理する](https://support.apple.com/en-us/108922)によると、iCloud ストレージが不足すると、デバイスは iCloud にバックアップされなくなり、新しい写真とビデオは iCloud 写真にアップロードされなくなります。今日撮った写真は、何か別のものがコピーするまでスマートフォンの中にしかありません。

RcloneView Mobile がこの穴を埋めます。中継サーバーも作成すべきアカウントもなく、68 のクラウドと直接やり取りする rclone ベースのアプリです。この記事では、今後 iPhone にある写真とビデオのバックアップを設定します。すでに iCloud にしかないライブラリを書き出すものではありません。

## 始める前に

- iOS 15.0 以降の iPhone、Wi-Fi、充電器。初回はスマートフォン内のすべてをアップロードするので時間がかかります。
- 空き容量のあるバックアップ先を一つ:
  - **Google Drive** または **OneDrive**: アプリ内で開くページでサインインします。
  - **Backblaze B2**: Backblaze アカウントの Application Key ID と Application Key が必要です。作成場所は当社の [Backblaze B2 ガイド](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)で確認できます。
- PLUS ライセンス: iPhone でのアプリ内購入、すでに持っているライセンスキー、または RcloneView Desktop からインポートするときに一緒に届くライセンス。

## 設定する

### ステップ 1 — アプリをインストールして PLUS を有効にする

1. App Store から **RcloneView: Photo Backup** をインストールします。
2. アプリで **Plus Yearly** または **Plus Lifetime** を購入するか、すでに持っているライセンスキーを登録します。

**Settings** のアカウント欄に、"Using RcloneView for free" ではなくライセンスの種類が表示されるはずです。

### ステップ 2 — 写真を保存するクラウドを接続する

1. **Home** タブで **Add manually** を選び、クラウドを検索します("Search — S3, SFTP, Drive…")。
2. Google Drive や OneDrive はサインインしてアクセスを許可します。Backblaze B2 はキー ID とアプリケーションキーを貼り付けます。
3. すでにコンピューターで設定済みですか?RcloneView Desktop で **Send to Mobile** をクリックし、iPhone で **Import from Desktop** → **Start QR Scan** をタップして 6 桁の PIN を入力します。デスクトップの PLUS ライセンスもインポートと一緒に届きます。

"My clouds" の下にクラウドが表示されるはずです。一度開いてフォルダーが読み込まれることを確認してください。

Google Drive についての注意: アプリは rclone の共有 Google クライアントでサインインしますが、2026 年 12 月時点の [rclone の Google Drive ドキュメント](https://rclone.org/drive/#making-your-own-client-id)によると、その共有クライアントは廃止予定です。そのため Google のサインインが長期間有効なままだとは考えないでください。OneDrive や B2 ならこの問題を避けられます。

### ステップ 3 — Media Backup を開く

1. **Media Backup**(PLUS)タブをタップします。
2. 最初の画面を読み、**Start backup** をタップして写真へのアクセスを許可します。

<img src="/support/images/en/captures/ios/media-backup-intro-ios-dark-01.png" alt="iPhone の RcloneView Mobile Media Backup タブ: Keep your photos and videos safe、どのクラウドでも、Wi-Fi のみのアップロード、クラウドのファイルを削除しないというカードと Start backup ボタン" class="img-phone img-center" />

限定的なアクセスだけを許可すると、アプリに "Only the photos you selected will be backed up" と表示されます。さらに含めるには **Change selection** をタップします。

### ステップ 4 — 写真の保存先を選ぶ

1. "Where do we back up?" で、ステップ 2 のクラウドをタップします。
2. バックアップフォルダーを入力します。例: `media-backup` または `Photos/iPhone`。
3. 下部のパスのプレビューを確認してから続行します。

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile の Where do we back up? 画面。接続済みクラウドの一覧で一つが選択され、バックアップフォルダーは media-backup、保存先パスのプレビュー" class="img-phone img-center" />

この一覧には自分のクラウドが表示されます。スクリーンショットはデモサーバーです。バックアップジョブ一つにつき保存先は一つなので、最も信頼できるクラウドを選んでください。

### ステップ 5 — フォルダー構成とルールを設定する

1. "Folder layout" では **Year / Month folders**(既定)のままにすると、月ごとにフォルダーが作られます。
2. "Backup rules" では、特に理由がなければ **Only on Wi-Fi** をオンのまま、**Minimum battery** を 30% のままにします。
3. 写真とビデオが含まれます。スクリーンショットも必要な場合だけオンにします。
4. **Start backup** をタップします。

"Looking through your media" が表示され、ファイルのアップロードに合わせて件数が増えていきます。HEIC ファイルは変換されず HEIC のまま届きます。Live Photo は静止画のみがアップロードされます。

### ステップ 6 — 初回の実行が終わるのを待つ

iPhone では、アプリがバックグラウンドで動作するタイミングを iOS が決めるため、バックグラウンドのバックアップはときどきしか行われません。初回のアップロード中は RcloneView Mobile を開いたまま充電器につないでおきましょう。その後は、アプリに時間が与えられるたびに新しい写真が追いかけてアップロードされます。

件数が増えなくなったら、バックアップ設定までスクロールして **Run check now** をタップします。"All items verified (\{count\})" が表示されるはずです。"Missing files detected" は、まだクラウドにない項目が見つかり、再アップロードするという意味です。Wi-Fi に接続した状態でアプリを開いたままにし、後でもう一度確認してください。

**RcloneView Mobile を入手**("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iCloud と iPhone の空き容量を作る

バックアップだけでリスクは解消しますが、iCloud の容量は戻りません。Apple の[ストレージのページ](https://support.apple.com/en-us/108922)によると、iCloud 写真がオンの場合、あるデバイスで写真を削除すると同じ Apple アカウントでサインインしているすべてのデバイスから削除され、「最近削除した項目」の項目は iCloud ストレージにカウントされません。そのため次のステップは、iCloud とスマートフォンの空き容量を同時に作ります。その Apple アカウントを共有している人がいれば、先に確認してください。

1. バックアップ設定で **Delete backed-up photos from phone**(PLUS)をタップします。
2. **Start check** をタップします。各項目がクラウドのコピーと比較され、完全に一致するものだけが提示されます。
3. 結果と除外された項目の理由を確認してから、`Remove {count} ({size})` をタップします。

<img src="/support/images/en/captures/ios/free-up-space-review-ios-dark-01.png" alt="iPhone の RcloneView Mobile のチェック結果: 48 項目を削除可能、約 136 MB、月ごとにまとめられすべて選択された写真、Remove 48 (136 MB) ボタン" class="img-phone img-center" />

"Original is only in iCloud" に注意してください。それらの写真の完全なオリジナルは iPhone にないため、アプリは手を付けません。削除した項目は通常、写真アプリの「最近削除した項目」アルバムに 30 日間残り、クラウドのコピーには一切手を付けません。同じ Apple のページには例外が一つあります。iCloud ストレージの上限を超えている間は、削除した写真とビデオはすぐに消去され「最近削除した項目」には入らないため、Remove をタップする前に結果画面をよく確認してください。

## iPhone と Android

| | iPhone | Android |
|---|---|---|
| バックグラウンドのバックアップ | 機会があるとき: iOS がタイミングを決める | 動作し続けるフォアグラウンドサービス |
| Delete backed-up photos from phone | 利用可能 | Android 11 以降 |
| PLUS の有効化 | アプリ内購入、ライセンスキー、または Desktop からの QR インポート | ライセンスキー、または RcloneView Desktop からの QR インポート |

## うまくいかないとき

| 症状 | 原因 | 解決方法 |
|---|---|---|
| "Media backup is a PLUS feature" | この iPhone で PLUS が有効になっていない | アプリで購入する、キーを登録する、または Desktop からインポートする |
| 一晩で件数がほとんど増えない | アプリが閉じていたため、iOS が短時間しか実行しなかった | 充電器と Wi-Fi につないだままアプリを開いておく |
| "Backup hasn't progressed for a day" | Wi-Fi やバッテリーを待っている、または項目が失敗し続けている | バックアップルールを確認し、表示された理由を読んで **Retry** をタップ |
| Google Drive から再度サインインを求められる | Google のサインインが期限切れになった | クラウドで **Re-authenticate** をタップ |
| ほとんどの写真に "Original is only in iCloud" と表示される | 完全なオリジナルが iPhone ではなく iCloud にある | 想定どおり: それらはスマートフォンと iCloud にそのまま残る |

## よくある質問

**既存の iCloud ライブラリを Google Drive にコピーしますか?** いいえ。iPhone にある写真とビデオをバックアップします。オリジナルが iCloud にしかない項目は、整理のステップで削除されません。

**Google Drive と OneDrive に同時にバックアップできますか?** いいえ。バックアップジョブ一つにつき保存先は一つです。Media Backup 用のクラウドを一つ選んでください。

## 無料の機能と PLUS が必要な機能

- Google Drive、OneDrive、Backblaze B2 の追加、ファイルの閲覧、アップロード、ダウンロード: 無料
- Desktop からの QR インポート: 無料
- 整合性チェック付きの Media Backup: PLUS
- Delete backed-up photos from phone: PLUS

iPhone ではアプリ内で PLUS を購入し、Android ではライセンスキー、または RcloneView Desktop からの QR インポートで有効にします。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

バックアップが動き出したら、[写真を失わずに iPhone のストレージを空ける](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview)で整理のステップを詳しく見てみましょう。RcloneView Desktop も使っているなら、QR 一つですべてのリモートをインポートでき、PLUS ライセンス一つで両方のアプリが使えます。

**RcloneView Mobile を入手**("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**出典:** [Apple サポート — Apple デバイスで iCloud ストレージを管理する](https://support.apple.com/en-us/108922) · [rclone: Google Drive — Making your own client_id](https://rclone.org/drive/#making-your-own-client-id)

---

**関連ガイド:**

- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [写真を失わずに iPhone のストレージを空ける: クラウドで確認済みのものだけを削除](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview)
- [RcloneView Mobile: 自分のクラウドでスマートフォンをバックアップ、ストリーミング、同期](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [自宅での 3-2-1 バックアップ: NAS とクラウド一つをデスクトップから設定](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
