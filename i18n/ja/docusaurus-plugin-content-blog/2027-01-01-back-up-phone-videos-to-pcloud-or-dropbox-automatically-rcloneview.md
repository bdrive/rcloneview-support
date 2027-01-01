---
slug: back-up-phone-videos-to-pcloud-or-dropbox-automatically-rcloneview
title: "スマホの動画を Wi-Fi 接続時のみ pCloud または Dropbox に自動バックアップ — RcloneView Mobile で"
authors:
  - alex
description: "スマホの動画を Wi-Fi 接続時のみ pCloud または Dropbox に自動バックアップ。RcloneView Mobile の Media Backup を 5 ステップで設定し、すべてのクリップが届いたか確認します。"
keywords:
  - スマホの動画を Wi-Fi 接続時のみ pCloud または Dropbox に自動バックアップ
  - スマホの動画を pCloud にバックアップ
  - スマホの動画を Dropbox にバックアップ
  - Wi-Fi のみの自動動画バックアップ
  - iPhone の動画を Dropbox に自動アップロード
  - Android の動画を pCloud にバックアップ
  - スマホ動画を元の画質でバックアップ
  - フリーランスのスマホ撮影映像のバックアップ
  - RcloneView Mobile Media Backup
tags:
  - RcloneView
  - mobile
  - backup
  - pcloud
  - dropbox
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# スマホの動画を Wi-Fi 接続時のみ pCloud または Dropbox に自動バックアップ — RcloneView Mobile で

:::tip[クイックアンサー]

- RcloneView Mobile で **Media Backup**（PLUS）をオンにし、宛先に pCloud または Dropbox を選び、**Only on Wi-Fi** をオンのままにします。既定でオンになっています。
- スマホで 5 ステップ。pCloud または Dropbox のログイン情報と PLUS ライセンスを用意してください。パソコンは不要です。
- クラウドの追加、閲覧、クリップの手動アップロードは無料です。iPhone ではバックグラウンドのアップロードをいつ実行するかを iOS が決めるため、ほとんどはアプリを開いている間に行われます。
- アプリを入手：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

仕事でスマホ撮影をしています。舞台裏のクリップ、商品カット、クライアントのチャンネル用の短いインタビュー。ファイルは大きく、モバイル回線でアップロードするようなものではなく、移すことを思い出すまでスマホに残ったままです。すでに使っている pCloud や Dropbox のアカウントに、どのクリップも元の画質のまま、意識せずに入っていてほしいところです。

<!-- truncate -->

## 始める前に

- iOS 15 以降、または Android 7.0 以降の **スマホ**。
- 動画が入る空きのある **pCloud または Dropbox のアカウント**。初回の実行には、新しい動画だけでなくすでにスマホにある動画も含まれます。ライブラリのサイズとクラウドの空き容量を比べてください。
- **PLUS ライセンス。** 自動でアップロードする機能が Media Backup（PLUS）です。
- **決めることは 1 つ：pCloud か Dropbox か。** アプリのバックアップ先は 1 つなので、アーカイブを置きたいアカウントを選びます。もう一方のクラウドに 2 つ目のコピーを置くこともでき、後で説明します。

Dropbox を選び、デスクトップアプリがアカウント全体を同期している場合、新しい動画がパソコンのドライブにも保存されることがあります。Dropbox の [選択型同期](https://help.dropbox.com/sync/selective-sync-overview) でバックアップフォルダを除外できます（2027 年 1 月時点）。

## 設定する

### ステップ 1 — アプリをインストールして PLUS を有効にする

1. Google Play または App Store から **RcloneView: Photo Backup** をインストールします。
2. iPhone：アプリ内で PLUS を購入します。Android：**Settings** › License Management で、メールアドレスとライセンスキーを使って **Register license** を行うか、**Import QR from desktop** を使います。

**Settings** にライセンスの状態が表示されるはずです。

### ステップ 2 — pCloud または Dropbox を追加する

1. 最初の画面で **Add manually** をタップし、**Add a cloud** の選択画面を開きます。
2. 検索ボックスに `pCloud` または `Dropbox` と入力し、タップします。
3. 見分けやすい名前を付けます。例：`Client Dropbox`。
4. アプリ内で開くページでサインインし、アクセスを許可します。

**Home** タブの「My clouds」の下にクラウドが表示されるはずです。一度タップして、フォルダが読み込まれること、正しいアカウントであることを確認してください。

### ステップ 3 — 動画の保存先を選ぶ

1. **Media Backup** タブを開きます。紹介画面を進み、写真と動画へのアクセスを許可します。
2. 「Where do we back up?」で、pCloud または Dropbox の項目をタップします。
3. **Backup folder path** に `phone-videos` などのフォルダを入力するか、**Browse folders** をタップして選びます。
4. 入力欄の下のプレビュー行を確認し、**Continue** をタップします。

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile の Where do we back up? 画面。デモ用クラウドが 4 つ並び 1 つが選択され、Backup folder path 欄、Browse folders ボタン、パスのプレビュー、Continue ボタンがある" class="img-phone img-center" />

スクリーンショットにはデモ用クラウドが並んでいます。実際の画面にはステップ 2 で付けた名前が表示されます。次に「Folder layout」が表示されるはずです。

### ステップ 4 — フォルダのレイアウトを選ぶ

1. 推奨設定の **Year / Month folders** のままにするか、日ごとに違うクライアントの撮影をするなら **Year / Month / Day folders** を選びます。
2. **Continue** をタップします。

「Backup rules」が表示されるはずです。

### ステップ 5 — Wi-Fi のみと動画を設定して開始する

1. **Only on Wi-Fi** はオンのままにします。スマホがモバイルデータ通信を使っている間、アップロードは待機します。
2. **Minimum battery** を確認します。既定値は 30% で、設定した残量を下回るとバックアップは一時停止します。充電器なしで一日中撮影するなら、値を上げてください。
3. 「Media types」で **Videos** をオンのままにします。このクラウドに動画だけを置く場合は **Photos** をオフにします。
4. **Screenshots** は既定どおりオフのままにします。
5. **Start backup** をタップします。

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="RcloneView Mobile の Backup rules 画面。Only on Wi-Fi がオン、Minimum battery が 30%、Photos と Videos がオン、Screenshots がオフで、Start backup ボタンがある" class="img-phone img-center" />

アプリがライブラリを読み込む間は「Looking through your media」と表示され、その後アップロードが始まるはずです。

<img src="/support/images/en/captures/ios/media-backup-running-ios-dark-01.png" alt="バックアップ中の RcloneView Mobile の Media backup 画面。進捗バー、Pause ボタンと Open destination ボタン、保存先フォルダ、Done、Pending、Errors のカウンター、チェックの付いた Only on Wi-Fi ルール" class="img-phone img-center" />

**Pending** は、まだ待機中の数です。**Pause** は再開するまでアップロードを止めるので、ビデオ通話で帯域が必要なときに便利です。時間がかかるのは初回です。夜、自宅の Wi-Fi で、スマホを充電しながらアプリを開いた状態で始めてください。

## うまくいったか確認する

1. **Pending** と **Errors** がどちらも 0 になったら、**Open destination** をタップするか、**Home** タブからクラウドを開きます。
2. 現在の年と月のフォルダに移動します。最新のクリップがあるはずです。
3. **Media Backup** タブに戻り、**Check backup integrity**（PLUS）を実行します。スマホのメディアとクラウドを比較します。

件数とともに「All items verified」と表示されるはずです。代わりに「Missing files detected」と表示された場合は、アプリが足りない項目をもう一度アップロードします。

**RcloneView Mobile を入手**（「RcloneView: Photo Backup」）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## もう一方のクラウドに 2 つ目のコピーを置く

クライアントの仕事は 2 つのアカウントにあるほうが安心です。Media Backup の宛先は 1 つですが、Sync ジョブ（PLUS）でバックアップフォルダをもう一方のクラウドにコピーできます：

1. ステップ 2 と同じ手順で 2 つ目のクラウドを追加します。
2. **Sync** タブで **New Sync job** を始めます。ソースに `phone-videos` フォルダ、宛先にもう一方のクラウドのフォルダを選びます。
3. 「Choose the operation」で **Backup** を選びます。宛先では何も削除されません。**Sync** は削除することがあります。
4. 実行するタイミングを設定し、**Wi-Fi only** をオンにして、ジョブに名前を付けます。
5. **Preview changes** でコピーされる内容を確認し、承認します。

**Sync** タブにジョブが表示され、各実行が「Run history」に一覧表示されるはずです。アプリには中間サーバーがないため、動画は途中でスマホの回線を通ります。ここでも **Wi-Fi only** が大切なのはそのためです。iPhone では、実行中はアプリを開いたままにしてください。iOS 26 以降では、アプリ内で開始した実行はアプリを離れた後も続くことがありますが、それより前のバージョンでは約 30 秒で止まります。

## iPhone と Android

| | iPhone | Android |
|---|---|---|
| バックグラウンドのアップロード | タイミングは iOS が決定。ほとんどのアップロードはアプリを開いている間に行われる | スマホのバッテリー管理に止められない限り動き続ける |
| 設定すること | Wi-Fi 接続時に、できれば充電しながら定期的にアプリを開く | アプリのバッテリー使用量を **Unrestricted** に設定する |
| 写真への制限付きアクセス | 選択した動画だけがバックアップされる。追加するには **Change selection** を使う | — |
| PLUS の入手 | アプリ内課金 | ライセンスキー、または RcloneView Desktop からの QR インポート |

## 失敗したとき

| 症状 | 原因 | 対処 |
|---|---|---|
| 外出先で何もアップロードされない | **Only on Wi-Fi** がオンで、スマホがモバイルデータ通信を使っている | 想定どおりの動作です。Wi-Fi に接続し、ほかのルールも満たすと再開します |
| Wi-Fi でも何もアップロードされない | バッテリーが **Minimum battery** を下回っている | スマホを充電するか、値を下げる |
| 「Backup hasn't progressed for a day」 | iPhone ではアプリを開いていない。Android ではバッテリー管理がアプリを止めた | Wi-Fi 接続時にアプリを開く。Android では **Unrestricted** も設定する |
| **Errors** にクリップが表示される | 接続が切れた、または容量不足などでクラウドがファイルを拒否した | 表示された理由を読んで解決し、**Retry** をタップする |
| アップロードが止まり、クラウドがログインを求める | pCloud または Dropbox のサインインの有効期限が切れた | **Re-authenticate** をタップし、もう一度サインインする |

## FAQ

**動画は圧縮や変換をされますか？** いいえ。ファイルは元の形式のままアップロードされます。

**スマホからクリップを削除すると、pCloud や Dropbox からも消えますか？** いいえ。バックアップはコピーするだけで、アプリにも「We never delete cloud files」と書かれています。

**1 つのアルバムのクリップだけをバックアップできますか？** アルバムの選択機能はありません。アップロードしたくないクリップには **Exclude from backup** を使ってください。iPhone では、選択した項目だけにアプリのアクセスを許可することもできます。

**無料でできますか？** 手動ならできます。**Home** タブでクラウドを開き、アップロードボタンをタップして **Photos & videos** を選びます。クリップは毎回自分で選びます。

## 無料の機能と PLUS が必要な機能

- pCloud または Dropbox の追加、閲覧、手動アップロード：無料
- Wi-Fi とバッテリーのルールを含む Media Backup：PLUS
- Check backup integrity：PLUS
- 2 つのクラウド間の Sync ジョブ：PLUS
- Free up space：PLUS

iPhone：PLUS はアプリ内課金です。Android：ライセンスキー、または RcloneView Desktop からの QR インポート。[料金](https://rcloneview.com/src/pricing.html) をご覧ください。

## 次のステップ

スマホの容量がいっぱいになったら、**Free up space**（PLUS、Android では Android 11+）がクラウドのコピーと一致する項目だけを削除します。[iPhone での仕組みを見る](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview)。RcloneView Desktop を使っているなら、QR 1 つですべてのリモートをスマホに取り込め、PLUS ライセンス 1 つで両方のアプリが使えます。アプリは 68 のクラウドに対応しているので、クライアントのストレージも同じ方法で追加できます。

**RcloneView Mobile を入手**（「RcloneView: Photo Backup」）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**出典：** [Dropbox ヘルプ：選択型同期](https://help.dropbox.com/sync/selective-sync-overview)

---

**関連ガイド：**

- [自動ログイン（OneDrive、Box ...）](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [写真を失わずに iPhone のストレージを空ける：クラウドで確認済みのものだけを削除](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview)
- [スマホの写真とファイルを NAS や S3 バケットにアップロード（無料）](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [RcloneView Mobile：自分のクラウドでスマホをバックアップ、ストリーミング、同期](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)

<CloudSupportGrid />
