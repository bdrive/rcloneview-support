---
slug: gopro-subscription-alternative-back-up-clips-from-phone-to-your-cloud-rcloneview
title: "GoPro サブスクリプションの代わりに：スマホにあるクリップを自分のクラウドにバックアップ — Google Drive、OneDrive、Backblaze B2"
authors:
  - kai
description: "GoPro サブスクリプションの代わりに：RcloneView Mobile がスマホにあるアクションカムのクリップを Google Drive、OneDrive、Backblaze B2 にバックアップし、確認します。"
keywords:
  - GoPro サブスクリプションの代わりに スマホにあるクリップを自分のクラウドにバックアップ
  - GoPro サブスクリプション 代替
  - スマホの GoPro クリップを Google Drive にバックアップ
  - アクションカムの動画を OneDrive にバックアップ
  - スマホの動画を Backblaze B2 にバックアップ
  - サブスクなしでアクションカメラ映像をバックアップ
  - Android iPhone 自分のクラウドへ動画を自動バックアップ
  - RcloneView Mobile Media Backup 動画
  - クラウドでスマホ動画のバックアップを確認
tags:
  - RcloneView
  - mobile
  - backup
  - google-drive
  - backblaze-b2
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# GoPro サブスクリプションの代わりに：スマホにあるクリップを自分のクラウドにバックアップ — Google Drive、OneDrive、Backblaze B2

:::tip[簡単な答え]

- カメラのアプリからクリップをスマホの写真ライブラリに保存し、RcloneView Mobile の **Media Backup**（PLUS）で新しい写真と動画をすべて Google Drive、OneDrive、Backblaze B2 のフォルダにコピーします。
- スマホで 5 ステップ：PLUS の有効化、クラウドの追加、フォルダ・レイアウト・ルールの選択。**Check backup integrity**（PLUS）ですべてのクリップが届いたことを確認します。
- クラウドの追加と閲覧は無料です。iPhone：アプリ内課金。Android：ライセンスキー、または RcloneView Desktop からの QR インポート。[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

アクションカムで撮影し、カメラのアプリで良いクリップをスマホに移していますが、ほかのコピーは解約を考えているサブスクリプションのクラウドにしかありません。すでに料金を払っている、または自分で管理しているストレージにクリップを置きたい。しかも 4K ファイルの途中で切れるホテルやキャンプ場の Wi-Fi からアップロードしたいのです。

<!-- truncate -->

## 始める前に

- **クリップはスマホの写真ライブラリにある必要があります。** Media Backup（PLUS）は iPhone の写真と Android のギャラリーを読み取ります。GoPro Quik アプリ（または DJI のアプリ）から各クリップをそこへ保存またはエクスポートしてください。RcloneView はカメラにも GoPro のクラウドにも接続せず、そこからインポートすることもできません。
- **サブスクリプションを解約しますか？** 解約前に GoPro の規約を確認し、彼らのクラウドに保存された映像がどうなるかを把握しておきましょう。
- iOS 15 以降、または Android 7.0 以降の**スマホ**。
- **クラウドアカウント：** Google Drive、OneDrive、または **Application Key ID** と **Application Key** を持つ Backblaze B2 バケット（[Backblaze：アプリキーの作成](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)）。
- **PLUS ライセンス。** Media Backup に必要で、アプリにはアプリ内体験版がありません。

## 設定する

### ステップ 1 — アプリをインストールして PLUS を有効にする

1. Google Play または App Store から **RcloneView: Photo Backup** をインストールします。
2. iPhone：アプリ内で PLUS を購入します（「Plus Yearly」または「Plus Lifetime」）。Android：**Settings** › License Management を開き、**Register license**（メールアドレスと 16 文字のキー）または **Import QR from desktop** を使います。

これで **Settings** に「Using RcloneView for free」ではなくライセンスが表示されるはずです。

### ステップ 2 — クラウドを追加する

1. オンボーディング画面で **Add manually** をタップするか、**Home** から **Add a cloud** ピッカーを開きます。
2. **Google Drive または OneDrive：** 検索ボックスに名前を入力して選び、アプリ内ブラウザでサインインします。
3. **Backblaze B2：** `b2` を検索して選び、Key ID を `account` に、Application Key を `key` に入力します（[rclone B2](https://rclone.org/b2/)）。
4. リモート名を例えば `ClipsB2` にして保存します。

これで **Home** タブの「My clouds」の下にクラウドが表示されるはずです。アプリは中継サーバーなしで 68 のクラウドに直接接続します。RcloneView Desktop ですでに設定済みですか？ 代わりに **Import** をタップし、**Send to Mobile** の QR を読み取って 6 桁の PIN を入力してください。再サインインは不要です。

スマホの Google Drive は rclone の共有 OAuth クライアントでサインインするため、そのサインインがどれだけ安定して続くかは約束できません。放っておけるアーカイブが欲しいなら、B2 はキーを使います。

### ステップ 3 — 保存先フォルダを選ぶ

1. **Media Backup** タブを開き、紹介画面を進めて写真と動画へのアクセスを許可します。
2. 「Where do we back up?」でクラウドを選び、フォルダを入力します。例：`action-cam`。

これでクラウドとフォルダが選択された状態になるはずです。バックアップ先はスマホ 1 台につき 1 つなので、残したいクラウドを選んでください。

### ステップ 4 — フォルダレイアウトを選ぶ

1. 「Folder layout」で **Year / Month folders** のままにします。

これで概要にレイアウトが表示されるはずです。7 月の旅行は `2026/07` に入ります。

### ステップ 5 — ルールを設定して開始する

1. 「Backup rules」で **Only on Wi-Fi** をオンのまま（デフォルト）にしておけば、4K クリップがモバイルデータを使うことはありません。
2. **Minimum battery** は 30% のままにします。
3. **Videos** はオンのままにします。クリップだけが欲しい場合は **Photos** をオフにします。スクリーンショットはデフォルトでオフです。
4. **Start backup** をタップします。

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="RcloneView Mobile の Backup rules 画面。Only on Wi-Fi がオン、Minimum battery 30%、Photos と Videos がオン、Screenshots がオフで、Start backup ボタンがある" class="img-phone img-center" />

これで、アプリがライブラリをスキャンする間「Looking through your media」が表示され、その後アップロード数が表示されるはずです。新しいクリップも既存のクリップも元の形式のままアップロードされます。

## 旅先の Wi-Fi で大きなクリップをアップロードする

- **アップロードの失敗：** Media Backup は失敗ごとに理由をわかりやすい言葉で示し、**Retry** を表示します。より良い Wi-Fi につながったらタップしてください。
- **一時停止：** Wi-Fi や充電を待っている間でも、いつでもバックアップを一時停止できます。
- **停滞：** 1 日進まないと「Backup hasn't progressed for a day」が届きます。
- **Android：** バックアップはバックグラウンドで動き続けます。メーカーのバッテリー管理が止めてしまう場合は、アプリのバッテリー使用を **Unrestricted** に設定してください。
- **iPhone：** アプリがバックグラウンドで動けるタイミングは iOS が決めるため、アップロードの大半はアプリを開いている間に行われます。旅行中は、夜にスマホを充電しながら Wi-Fi でアプリを開いておきましょう。

<img src="/support/images/en/captures/ios/media-backup-done-ios-dark-01.png" alt="RcloneView Mobile の Media backup 画面。DONE 48 of 48 items、Year / Month フォルダと Photos + Videos の保存先フォルダ、Done 48、Pending 0、Errors 0、バックアップルール、Check backup integrity カードが表示されている" class="img-phone img-center" />

スクリーンショットはデモ用の WebDAV 保存先を使っています。実際にはあなたのクラウドとフォルダが表示されます。**Done**、**Pending**、**Errors** で、まだ待機中のクリップがあるかひと目でわかります。

**RcloneView Mobile を入手**（「RcloneView: Photo Backup」）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## うまくいったか確認する

1. **Home** タブでクラウドを開き、`action-cam/2026/…` に進みます。クリップがあるはずです。
2. **Media Backup** タブで **Check backup integrity**（PLUS）をタップし、**Run check now** をタップします。アプリがスマホのメディアとクラウドを比較します。
3. **Monthly auto check** をオンにします。

<img src="/support/images/en/captures/ios/backup-integrity-check-ios-dark-01.png" alt="整合性チェック後に All items verified (48) のメッセージが表示された RcloneView Mobile の Media backup 画面" class="img-phone img-center" />

これで「All items verified (N)」が表示されるはずです。「Missing files detected」は一部のクリップが届かなかったことを意味し、チェックがそれらを再アップロードします。

## iPhone と Android

| | Android | iPhone |
|---|---|---|
| バックグラウンドバックアップ | 動き続ける。バッテリー使用を **Unrestricted** に設定 | 機会があるときだけ。アップロードの大半はアプリを開いている間 |
| 写真へのアクセス | 位置情報付きのオリジナルを読み取る | 限定アクセスを許可した場合は「Only the photos you selected will be backed up」 |
| PLUS の入手 | ライセンスキー、または RcloneView Desktop からの QR インポート | アプリ内課金、ライセンスキー、または QR インポート |

## 失敗したとき

| 症状 | 原因 | 対処 |
|---|---|---|
| クリップがバックアップに表示されない | まだカメラのアプリにしかなく、写真ライブラリにない | スマホの写真またはギャラリーに保存し、次のスキャンを待つ |
| 「Media backup is a PLUS feature」 | スマホに PLUS ライセンスがない | PLUS を有効にする（ステップ 1） |
| アップロードが何時間も待機したまま | **Only on Wi-Fi** がオンでスマホがモバイルデータ接続中、またはバッテリーが 30% 未満 | Wi-Fi に接続して充電する。iPhone ではアプリを開いたままにする |
| Media Backup に失敗した項目がある | アップロード中に Wi-Fi が切れた | 安定した接続で **Retry** をタップ |
| Google Drive のアップロードがサインインのメッセージで止まる | ログインの有効期限が切れた | リモートで **Re-authenticate** をタップ |

## FAQ

**スマホでクリップを削除すると、クラウドからも削除されますか？** いいえ。Media Backup はコピーするだけです：「We never delete cloud files」。

**後でスマホからクリップを消せますか？** はい、Media Backup 内の **Free up space**（PLUS）で可能です。クラウドのコピーと一致する項目だけを削除し、30 日間はスマホのゴミ箱に残ります。iCloud 写真がオンの場合、削除は iCloud にも反映されます。Android では Android 11+ が必要です。

## 無料でできることと PLUS が必要なこと

- Google Drive、OneDrive、B2 の追加、デスクトップからの QR インポート、閲覧と転送：無料
- Media Backup：PLUS
- Check backup integrity：PLUS
- Free up space：PLUS（Android では Android 11+）

iPhone：アプリ内課金で PLUS を購入します。Android：ライセンスキー、または RcloneView Desktop からの QR インポート。[価格](https://rcloneview.com/src/pricing.html) をご覧ください。

## 次のステップ

パソコンでも編集しますか？ RcloneView Desktop は QR 一つですべてのリモートをスマホに送れ、PLUS ライセンス一つで両方のアプリが使えます。[RcloneView Mobile：スマホのバックアップ、ストリーミング、同期](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud) をご覧ください。

**RcloneView Mobile を入手**（「RcloneView: Photo Backup」）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**出典：** [rclone B2](https://rclone.org/b2/) · [Backblaze：アプリキーの作成](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)

---

**関連ガイド：**

- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [写真を失わずに iPhone のストレージを空ける：クラウドで確認済みのものだけ削除](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview)
- [Android の写真を OneDrive にバックアップしてから安全にスマホの空き容量を確保](https://rcloneview.com/support/blog/back-up-android-photos-to-onedrive-free-up-space-rcloneview)
- [素材をダウンロードせずに動画編集者の Google Drive へ送る](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)

<CloudSupportGrid />
