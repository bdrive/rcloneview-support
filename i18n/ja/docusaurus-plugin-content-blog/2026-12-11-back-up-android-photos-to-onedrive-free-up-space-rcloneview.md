---
slug: back-up-android-photos-to-onedrive-free-up-space-rcloneview
title: "Android の写真を OneDrive にバックアップし、スマホの空き容量を安全に増やす — 確認済みのコピーだけを削除"
authors:
  - casey
description: "RcloneView Mobile で Android の写真を OneDrive にバックアップし、すべての項目を確認してから安全に空き容量を増やします。OneDrive のコピーと一致する写真だけが削除されます。"
keywords:
  - Android の写真を OneDrive にバックアップし、スマホの空き容量を安全に増やす
  - Android 写真 OneDrive バックアップ
  - Android バックアップ後にスマホの空き容量を増やす
  - バックアップ済みの写真をスマホから安全に削除
  - Android 写真バックアップ OneDrive アプリ
  - RcloneView Mobile Free up space
  - RcloneView Mobile Media Backup OneDrive
  - Android 11 写真 空き容量
  - スマホのストレージがいっぱい 写真 OneDrive
tags:
  - RcloneView
  - mobile
  - android
  - onedrive
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Android の写真を OneDrive にバックアップし、スマホの空き容量を安全に増やす — 確認済みのコピーだけを削除

:::tip[クイックアンサー]

- RcloneView Mobile の **Media Backup**（PLUS）は、Android の写真と動画を OneDrive のフォルダーにコピーします。続いて **Free up space**（PLUS）が、OneDrive のコピーと一致する項目だけをスマホから削除し、30 日間ゴミ箱に残します。
- すべてスマホで行う 7 ステップです：PLUS を有効化、OneDrive を追加、バックアップを実行、整合性チェックを実行、そして容量チェックと削除。Free up space には Android 11 以降が必要です。
- OneDrive の追加と閲覧は無料です。Media Backup と Free up space は PLUS で、Android ではライセンスキー、または RcloneView Desktop からの QR インポートで有効化します。

:::

スマホのストレージがほぼいっぱいと表示され、その大半がカメラロールで、OneDrive の料金はすでに Microsoft 365 で払っています。写真をまず OneDrive に入れ、それからスマホから消したい。サーバーを運用せず、クラウドに届いていない写真を消してしまう心配もなく。

<!-- truncate -->

## 始める前に

- Android スマートフォン。Media Backup（PLUS）は Android 7.0 以降で動作し、Free up space（PLUS）には Android 11 以降が必要です。
- カメラロールが入る容量のある OneDrive アカウント（個人用または職場用）と、そのサインイン情報。
- 両機能に必要な PLUS ライセンス。アプリ内トライアルはありません。
- 初回実行のための時間と電源：ライブラリ全体をアップロードするので、Wi-Fi に接続し充電器につないだ状態で始めてください。

RcloneView Mobile は、対応する 68 のクラウドの 1 つである OneDrive と直接通信します。スマホと Microsoft の間で動くものはなく、作成が必要な RcloneView アカウントもありません。

## 設定する

### ステップ 1 — アプリをインストールして PLUS を有効化する

1. Google Play から **RcloneView: Photo Backup** をインストールします。
2. **Settings** を開き、License Management で **Register license** をタップします。メールアドレスと 16 文字のキーを入力します。

**Settings** に「Using RcloneView for free」ではなく「Lifetime License」または「Subscription · until \{date\}」が表示されます。RcloneView Desktop にすでに PLUS がある場合は、ステップ 2 の QR インポートでライセンスも一緒に取り込まれるので、このステップは省略できます。

### ステップ 2 — OneDrive を追加する

次の 2 つの方法のどちらかを選びます：

1. **スマホから：** **Add manually** をタップし、「Add a cloud」で `OneDrive` を検索して、アプリ内で開くページで Microsoft にサインインします。
2. **RcloneView Desktop から：** デスクトップにすでに OneDrive のリモートがある場合（[追加方法](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)）、デスクトップの **Remote** タブで **Send to Mobile** をクリックします。スマホで **Import from Desktop** → **Start QR Scan** をタップし、6 桁の PIN を入力してから **Import** をタップします。QR は 60 秒で期限切れになります。

**Home** タブの「My clouds」に OneDrive が表示されます。一度開いてサインインが有効か確認してください。

### ステップ 3 — OneDrive のフォルダーを選ぶ

1. **Media Backup** タブを開き、紹介画面を進めて写真と動画へのアクセスを許可します。
2. 「Where do we back up?」で OneDrive のリモートを選びます。
3. `Pictures/phone-backup` のようなバックアップフォルダーを設定し、他のデバイスが OneDrive に置くものとバックアップを分けます。

OneDrive が選択され、プレビューに完全なパスが表示されます。

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile の Where do we back up? 画面：デモリモート Home NAS WebDAV が選択され、他のデモリモートが並び、バックアップフォルダー media-backup と保存先パスのプレビューが表示されている" class="img-phone img-center" />

スクリーンショットは iPhone でデモリモートを使って撮影したもので、実際の一覧には OneDrive が表示されます。1 台のスマホのバックアップ先は 1 か所です。

### ステップ 4 — レイアウトとルールを選んで開始する

1. 「Folder layout」では **Year / Month folders**（推奨）のままにします。
2. 「Backup rules」では **Only on Wi-Fi** をオンのまま、**Minimum battery** を 30% にします。**Photos** と **Videos** もオンのままにします。
3. **Start backup** をタップします。

「Looking through your media」の後にアップロードのカウンターが表示されます。ファイルは元の形式のまま届きます。HEIC は HEIC のまま、RAW+JPG のペアは両方アップロードされます。

アプリはバックグラウンドで動かしたままにしてください。Android はフォアグラウンドサービスとしてアプリを動かし続けますが、一部メーカーのバッテリーセーバーが止めてしまうことがあります。アプリが提案したら、アプリのバッテリー使用を **Unrestricted** に設定してください。

## うまくいったか確認する

このチェックに通るまでは空き容量を作らないでください。

1. **Media Backup** タブで、カウンターがエラー 0 件ですべて完了になるまで待ちます。
2. 「Check backup integrity」で **Run check now** をタップします。アプリがスマホのメディアと OneDrive のコピーを比較し、足りないものを再アップロードします。
3. **Home** タブで OneDrive を開き、今月のフォルダーを見てみます。

「All items verified (\{count\})」が表示されます。「Missing files detected」は、チェックが欠けを見つけてアップロード中という意味です。終わったらもう一度実行してください。

<img src="/support/images/en/captures/ios/media-backup-done-ios-dark-01.png" alt="RcloneView Mobile の Media Backup 完了画面：DONE 48/48 items、Done 48・Pending 0・Errors 0、バックアップルールと Check backup integrity カード" class="img-phone img-center" />

**Monthly auto check** もオンにすると、比較が自動で繰り返されます。

**RcloneView Mobile を入手**（「RcloneView: Photo Backup」）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## スマホの空き容量を増やす

### ステップ 5 — 容量チェックを実行する

1. **Media Backup** タブで **Delete backed-up photos from phone** を開きます。
2. **Start check** をタップします。

アプリは各写真と動画を OneDrive のコピーともう一度照合します。クラウドのハッシュ、サイズ、アップロード時に記録したチェックサムで確認し、合格した項目だけを削除候補として示します。

### ステップ 6 — 削除される項目を確認する

1. 概要を読みます：削除できる項目数と、それが占める容量。
2. 除外された項目とその理由を確認します。例：「Edited — the original wasn't backed up」「Saved with another original (such as RAW) that wasn't backed up」。これらはスマホに残ります。

<img src="/support/images/en/captures/ios/free-up-space-review-ios-dark-01.png" alt="RcloneView Mobile の空き容量確保の確認画面：48 items can be removed、約 136 MB、確認行 Verified by cloud hash 0 · by size 48、選択済み写真の月別グリッドと Remove 48 (136 MB) ボタン" class="img-phone img-center" />

「Verified by cloud hash … · by size …」の行は、各項目がどう照合されたかを示します。スクリーンショット（iPhone で撮影）はハッシュを返さないデモサーバーのもので、48 件すべてがサイズで照合されています。

### ステップ 7 — 削除して安全網を残す

1. `Remove {count} ({size})` をタップします。

スマホの空き容量が増えます。削除された項目は Android のシステムのゴミ箱とアプリ内の **Trash** に移り、30 日間復元できます。OneDrive のコピーには一切触れません。

## iPhone と Android

| | Android | iPhone |
|---|---|---|
| Free up space | Android 11 以降 | 利用可能。iCloud 写真がオンだと、削除は他の Apple デバイスにも反映される |
| 削除された項目の行き先 | システムのゴミ箱とアプリ内の **Trash**、30 日間 | 「最近削除した項目」、30 日間 |
| バックグラウンドのバックアップ | フォアグラウンドサービス。バッテリー使用は **Unrestricted** | アプリがいつ動くかは iOS が決める。アップロードの大半はアプリを開いている間に行われる |
| PLUS の入手 | ライセンスキー、または RcloneView Desktop からの QR インポート | アプリ内購入、ライセンスキー、または QR インポート |

## うまくいかないとき

| 症状 | 原因 | 対処 |
|---|---|---|
| 「Media backup is a PLUS feature」 | スマホに PLUS ライセンスがない | **Register license** を使うか、RcloneView Desktop から QR をインポートします |
| 職場の OneDrive のサインインで管理者の承認を求められる | 組織が未承認のアプリをブロックしている。アプリは rclone の共有 client ID でサインインする | 管理者に承認を依頼します（[OneDrive for Business 接続時の「Need admin approval」](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview) の Path A） |
| 数週間うまくいった後に項目が失敗する | OneDrive のサインインが期限切れになった | そのクラウドで「Re-authenticate」を使い、**Retry** します |
| 画面が消えるとアップロードが止まる | バッテリー管理がアプリを一時停止した | バッテリー使用を **Unrestricted** に設定します |
| 削除候補が思ったより少ない | クラウドのコピーと一致しなかった、または編集されていた | 除外理由を読み、**Run check now** を実行してから再度チェックします |

## よくある質問

**スマホから写真を削除すると OneDrive からも消えますか？** いいえ。Free up space はスマホだけを操作し、Media Backup はクラウドのファイルを削除しません。

**スマホに残したかった写真を削除してしまいました。戻せますか？** はい、30 日間はシステムのゴミ箱かアプリ内の **Trash** から戻せます。その後は、アプリのファイルブラウザーで OneDrive からダウンロードしてください。

**セルフホストの写真アプリのようにサーバーを用意する必要がありますか？** いいえ。アプリは OneDrive に直接つながります。自宅サーバーは任意で、必須ではありません。

## 無料の機能と PLUS が必要な機能

- OneDrive の追加、デスクトップからの QR インポート、閲覧とダウンロード：無料。
- Media Backup と Check backup integrity：PLUS。
- Free up space：PLUS（Android 11+）。

iPhone：PLUS はアプリ内購入で購入します。Android：ライセンスキー、または RcloneView Desktop からの QR インポートで有効化します。[料金](https://rcloneview.com/src/pricing.html) をご覧ください。

## 次のステップ

カメラロールが OneDrive に安全に保存されたら、[RcloneView Mobile：自分のクラウドでスマホをバックアップ、ストリーミング、同期](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud) で、アプリがそのクラウドで他に何ができるかを見てみましょう。すでに RcloneView Desktop を使っていますか？QR 1 つですべてのリモートを取り込め、PLUS ライセンス 1 つで両方のアプリが使えます。

**RcloneView Mobile を入手**（「RcloneView: Photo Backup」）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

---

**関連ガイド：**

- [自動ログイン（OneDrive、Box ...）](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [RcloneView Mobile：自分のクラウドでスマホをバックアップ、ストリーミング、同期](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Google のストレージがいっぱい？新しいスマホの写真を別のクラウドにバックアップし続ける — OneDrive、Dropbox、pCloud](https://rcloneview.com/support/blog/stop-paying-for-google-one-back-up-phone-photos-elsewhere-rcloneview)
- [自宅での 3-2-1 バックアップ：NAS とクラウド 1 つをデスクトップから設定](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
