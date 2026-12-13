---
slug: free-up-iphone-storage-delete-only-verified-photos-rcloneview
title: "写真を失わずに iPhone のストレージを空ける: クラウドで確認済みのものだけを削除 — RcloneView Mobile で"
authors:
  - steve
description: "写真を失わずに iPhone のストレージを空けましょう。RcloneView Mobile は OneDrive、Dropbox、S3 にバックアップし、クラウドのコピーと照合して確認できた写真だけを削除します。"
keywords:
  - 写真を失わずに iPhone のストレージを空ける
  - バックアップ後に iPhone の写真を安全に削除
  - iPhone ストレージがいっぱい 写真 OneDrive バックアップ
  - iPhone の写真を Dropbox にバックアップして削除
  - iPhone で削除する前に写真のバックアップを確認
  - RcloneView Mobile Free up space iPhone
  - iCloud のサブスクリプションなしで iPhone の写真をバックアップ
  - 自分のクラウドで家族写真をバックアップ
  - 最近削除した項目 30 日 iPhone バックアップ
tags:
  - RcloneView
  - mobile
  - ios
  - backup
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 写真を失わずに iPhone のストレージを空ける: クラウドで確認済みのものだけを削除 — RcloneView Mobile で

:::tip[クイックアンサー]

- **Media Backup** (PLUS) でカメラロールを OneDrive、Dropbox、または S3 バケットにバックアップし、**Delete backed-up photos from phone** (PLUS) を実行します。クラウドのコピーと一致する項目だけを削除し、削除した項目は 30 日間「最近削除した項目」に残ります。
- iPhone で 6 ステップ、コンピューター不要。まず iCloud 写真がオンかどうか確認してください。オンの場合、iPhone で削除すると iCloud からも削除されます。
- どちらの機能も PLUS が必要です。アプリ内で購入するか、RcloneView Desktop から持ってきます。入手: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

iPhone に「ストレージがほぼいっぱいです」と表示され、そのほとんどは子どもたちの 5 年分の写真です。誕生日、初めての一歩、4K で撮った学芸会。それらの写真を、家族向け Microsoft 365 プランの OneDrive や仕事で使っている Dropbox など、すでにお金を払っているクラウドに入れてスマートフォンからは消したい。ただし、削除した写真が実はアップロードされていなかった、ということは絶対に避けたいところです。

<!-- truncate -->

## 始める前に

- iOS 15.0 以降の iPhone と充電器。最初のバックアップはライブラリ全体をアップロードします。
- 写真を入れる空きのあるクラウド。RcloneView Mobile は 68 のクラウドに直接接続します。このガイドでは OneDrive、Dropbox、Amazon S3 バケットを例にします。この作業の保存先には Google Photos は使えません。Free up space (PLUS) は Google Photos の保存先では提供されないためです。
- PLUS ライセンス。アプリ内のトライアルはありません。
- **iCloud 写真の設定。** 2026 年 12 月時点で Apple は、iCloud 写真がオンのとき、あるデバイスで削除した写真は同じ Apple アカウントでサインインしているすべてのデバイスから削除されると説明しています([Apple サポート](https://support.apple.com/en-us/108922))。別のクラウドをこれらの写真の保管場所にするなら問題ありません。iCloud のコピーを残したい場合は、決めるまで何も削除しないでください。

## 設定する

### ステップ 1 — iPhone で PLUS を有効にする

1. App Store から **RcloneView: Photo Backup** をインストールします。
2. PLUS を有効にする方法を 1 つ選びます。アプリ内課金で **Plus Yearly** または **Plus Lifetime** を購入する、既存のライセンスキーを登録する、または RcloneView Desktop からの QR インポートでライセンスを一緒に持ってくる(ステップ 2)のいずれかです。

これで **Settings** のアカウント欄に「Using RcloneView for free」ではなくあなたのライセンスが表示されます。別の iPhone で PLUS を購入したことがある場合は **Restore Purchases** を使ってください。

### ステップ 2 — 家族のクラウドを接続する

1. **Home** タブで **Add manually** からクラウドを追加します。OneDrive または Dropbox を検索し、アプリ内で開くページでサインインします。S3 バケットの場合は、アクセスキー、シークレットキー、リージョンを入力します。
2. または、コンピューターの RcloneView Desktop でクラウドがすでに設定済みなら、そこで **Send to Mobile** をクリックし、iPhone で **Import from Desktop** → **Start QR Scan** をタップして 6 桁の PIN を入力します。QR は 60 秒間有効です。

これで「My clouds」の下にクラウドが表示されます。一度タップしてフォルダが開くことを確認しましょう。

### ステップ 3 — Media Backup を開始する

1. **Media Backup** (PLUS) タブを開き、写真へのアクセスを許可します。限定アクセスを選ぶと、アプリが「Only the photos you selected will be backed up」と知らせます。範囲を広げるには **Change selection** をタップします。
2. 「Where do we back up?」でクラウドとフォルダ(例: `Family/iPhone-Mum`)を選びます。
3. 既定のフォルダ構成 **Year / Month folders** のままにします。
4. 「Backup rules」では **Only on Wi-Fi** が既定でオン、**Minimum battery** が既定で 30% です。写真と動画が含まれ、スクリーンショットはオンにしない限り除外されます。
5. **Start backup** をタップします。

これで「Looking through your media」と表示された後、項目数が増えていきます。HEIC の写真は変換されずに HEIC のままアップロードされます。Live Photo は静止画だけがバックアップされます。

iPhone では、アプリがバックグラウンドでいつ動作できるかを iOS が決めるため、アップロードの大半はアプリを開いている間に進みます。初回は充電器と Wi-Fi につないだまま、一晩アプリを開いておきましょう。

### ステップ 4 — すべての項目がクラウドに届いたか確認する

1. **Media Backup** タブでバックアップ設定まで下にスクロールします。
2. 整合性チェックの下にある **Run check now** をタップします。iPhone の写真とクラウドのコピーを比較し、足りないものをアップロードします。
3. **Monthly auto check** をオンにして、比較が自動で繰り返されるようにします。

<img src="/support/images/en/captures/ios/backup-settings-ios-dark-02.png" alt="iPhone の RcloneView Mobile のバックアップ設定: Year / Month に設定された Folder structure、Monthly auto check のスイッチ、Run check now、Delete backed-up photos from phone、Disable backup" class="img-phone img-center" />

これで「All items verified (\{count\})」と表示されます。「Missing files detected」と出た場合は、アップロードが終わるのを待ってからもう一度チェックを実行してください。

## 空き容量を確保する

### ステップ 5 — 削除する前にチェックを実行する

1. 同じ設定一覧で **Delete backed-up photos from phone** をタップします。
2. 開始画面を読みます。バックアップ済みの項目をいくつチェックするか、各項目をクラウドのコピーと比較すること、クラウドには触れないことが表示されます。
3. **Start check** をタップします。

<img src="/support/images/en/captures/ios/free-up-space-intro-ios-dark-01.png" alt="RcloneView Mobile の Delete backed-up photos from phone 開始画面: バックアップ済みの 48 項目をクラウドのコピーと照合し、クラウドはそのまま、削除した項目は 30 日間復元できるという案内と Start check ボタン" class="img-phone img-center" />

内部では、各項目がクラウドのハッシュ、サイズ、アップロード時に記録されたチェックサムでクラウドと再照合されます。完全に一致したものだけが提示されます。

### ステップ 6 — 確認してから削除する

1. 概要を確認します。項目数とその容量が月ごとにまとめて表示されます。
2. 除外された項目とその理由を確認します。「Original is only in iCloud」は、iPhone に完全なオリジナルがないため、アプリが削除対象として提示しないという意味です。「Edited — the original wasn't backed up」は編集した写真をスマートフォンに残します。Live Photos は既定で除外され、含めると動きの部分が失われます。
3. `Remove {count} ({size})` をタップします。

<img src="/support/images/en/captures/ios/free-up-space-review-ios-dark-01.png" alt="RcloneView Mobile のチェック結果: 削除できる 48 項目、約 136 MB、月ごとにまとめられた写真がすべて選択され、Remove 48 (136 MB) ボタンがある" class="img-phone img-center" />

## うまくいったか確認する

1. iOS の設定アプリで iPhone の空き容量をもう一度確認します。
2. 写真アプリの **最近削除した項目** アルバムを開きます。削除した項目は 30 日間そこに残ります。
3. RcloneView Mobile の **Home** タブでクラウドを開き、今月のフォルダに入ります。コピーはすべてそろっています。Free up space がクラウドのファイルを削除することはありません。

**RcloneView Mobile を入手** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone と Android

| | iPhone | Android |
|---|---|---|
| Free up space | 利用可能 | Android 11 以降 |
| 削除した項目の行き先 | 写真アプリの「最近削除した項目」、30 日 | システムのゴミ箱とアプリ独自の **Trash**、30 日 |
| バックグラウンドのバックアップ | iOS が許可したとき、主にアプリを開いているとき | フォアグラウンドサービスとして動作し続ける |
| PLUS の入手 | アプリ内課金、ライセンスキー、または Desktop からの QR インポート | ライセンスキー、または RcloneView Desktop からの QR インポート |

## 失敗したとき

| 症状 | 原因 | 対処 |
|---|---|---|
| 「Media backup is a PLUS feature」 | この iPhone に PLUS がない | アプリで購入する、**Restore Purchases** を使う、または Desktop からインポートする |
| 一晩たってもバックアップがほとんど進まない | アプリが閉じていた。iOS はバックグラウンドでときどきしか実行しない | 充電器と Wi-Fi につないだままアプリを開いておく |
| 「Backup hasn't progressed for a day」 | バックアップが Wi-Fi やバッテリーを待っている、または項目が失敗し続けている | バックアップルールを確認し、失敗理由を読んでから **Retry** をタップ |
| 多くの写真が「Original is only in iCloud」と表示される | オリジナルが iPhone ではなく iCloud にある | 対処不要。これらは削除されないので失われるものはない |
| 思ったより提示される項目が少ない | 一部がまだクラウドのコピーと一致していない | **Run check now** の後、もう一度 **Start check** |

## FAQ

**クラウドからも写真が削除されますか?** いいえ。バックアップはコピーするだけで、空き容量を確保するときもクラウドのコピーには一切触れません。

**パートナーの iPhone が同じ iCloud アカウントを使っています。どうなりますか?** iCloud 写真がオンの場合、削除した写真はその Apple アカウントのすべてのデバイスから消えるので、先に話し合ってください。

**特定のアルバムだけを選べますか?** アルバムごとの選択はありません。限定的な写真アクセスでは、選んだ写真だけがバックアップされます。

## 無料の機能と PLUS が必要な機能

- OneDrive、Dropbox、S3 の追加、Desktop からの QR インポート、閲覧とダウンロード: 無料
- 整合性チェックを含む Media Backup: PLUS
- Delete backed-up photos from phone (Free up space): PLUS

iPhone では PLUS はアプリ内課金です。Android ではライセンスキー、または RcloneView Desktop からの QR インポートで有効にします。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

クラウドのコピーも安全に保ちましょう。[自宅での 3-2-1 バックアップ](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)では、コンピューターから NAS に 2 つ目のコピーを置く方法を紹介しています。RcloneView Desktop も使っているなら、QR 1 つですべてのリモートをインポートでき、PLUS ライセンス 1 つで両方のアプリを使えます。

**RcloneView Mobile を入手** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**出典:** [Apple サポート — iCloud 写真がオンのときに写真を削除する](https://support.apple.com/en-us/108922)

---

**関連ガイド:**

- [自動ログイン (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [RcloneView Mobile: 自分のクラウドでスマートフォンをバックアップ、ストリーミング、同期](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Google のストレージがいっぱい? 新しいスマートフォンの写真を別のクラウドにバックアップし続ける](https://rcloneview.com/support/blog/stop-paying-for-google-one-back-up-phone-photos-elsewhere-rcloneview)
- [自宅での 3-2-1 バックアップ: NAS とクラウド 1 つをデスクトップから設定](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
