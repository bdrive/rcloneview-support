---
slug: android-auto-sync-phone-folder-to-cloud-schedule-rcloneview
title: "Android のフォルダーをスケジュールに従ってクラウドへ自動同期 — OneDrive、Google Drive、または自宅の NAS"
authors:
  - steve
description: "Android のフォルダーをスケジュールに従ってクラウドへ自動同期。RcloneView Mobile で OneDrive、Google Drive、NAS への毎日または毎週のジョブを設定する方法です。"
keywords:
  - Android のフォルダーをスケジュールに従ってクラウドへ自動同期
  - Android フォルダー クラウド 同期
  - Android フォルダー OneDrive 自動同期
  - Android フォルダー Google Drive 自動同期
  - スマホ フォルダー Synology NAS 同期
  - Android フォルダー スケジュール同期
  - Android フォルダー 毎日 自動バックアップ
  - Android で rclone 同期
  - Android アラームとリマインダー 権限
  - RcloneView Mobile Sync ジョブ
tags:
  - RcloneView
  - android
  - mobile
  - cloud-sync
  - automation
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Android のフォルダーをスケジュールに従ってクラウドへ自動同期 — OneDrive、Google Drive、または自宅の NAS

:::tip[クイックアンサー]

- RcloneView Mobile で、**My device** のフォルダーからクラウドへの Sync ジョブ（PLUS）を作成し、**When to run?** を **Run automatically**（PLUS）にして、毎日または毎週の好きな時刻を選びます。
- 全部で 6 ステップです。Android 側で 3 つの許可が必要です：「All files access」、「Alarms & reminders」、そして「Restricted」ではないバッテリー使用設定。
- クラウドの接続と手動アップロードは無料です。Sync ジョブとそのスケジュールには PLUS が必要です。
- アプリを入手：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile)

:::

ボイスレコーダーの録音、スキャンした領収書、アプリの書き出しファイルが、Android スマホの 1 つのフォルダーにたまっていきます。写真ではないので、ギャラリーのバックアップでは対象になりません。サーバーを運用せず、毎回思い出す必要もなく、そのフォルダーを毎晩自分のクラウドに入れたい。そのための手順です。

<!-- truncate -->

## 始める前に

- Android 7.0 以降の Android スマホと、RcloneView Mobile 1.2.0 以降。
- OneDrive または Google Drive のアカウント、または SMB、SFTP、WebDAV を提供する NAS。
- PLUS ライセンス。RcloneView Desktop のライセンスと同じものです。
- フォルダーの名前。例：`Recordings` や `Documents/Receipts`。
- スマホの電源が入っていて、自宅で充電中であることが多い時刻。この記事の例では 22:00 を使います。

カメラロールには、代わりに Media Backup（PLUS）を使ってください。写真と動画のための機能で、フォルダーのジョブは不要です：[Android の写真を OneDrive にバックアップ](https://rcloneview.com/support/blog/back-up-android-photos-to-onedrive-free-up-space-rcloneview)。

## 設定する

### ステップ 1 — アプリをインストールして PLUS を有効化する

1. [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) から **RcloneView: Photo Backup** をインストールします。これが RcloneView Mobile のストアでの名前です。
2. **Settings** を開き、License Management で **Register license** をタップします。メールアドレスと 16 文字のキーを入力します。
3. RcloneView Desktop にすでに PLUS がある場合は、代わりに **Import QR from desktop** を使います。ライセンスとクラウド接続がまとめて取り込まれるので、ステップ 2 は省略できます。

**Settings** にライセンスの状態が表示されます。

### ステップ 2 — クラウドを追加する

1. **Home** タブで **+** をタップし、**Add a cloud** を開きます。
2. フォルダーの送り先を選びます：
   - **OneDrive または Google Drive：** カードをタップして名前を付け、アプリ内で開くページでサインインします。
   - **NAS：** 「File Servers」の下で SMB、SFTP、WebDAV のいずれかをタップし、アドレス、ユーザー、パスワードを入力します。各項目の意味は [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav) と [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp) で説明しています。

「My clouds」の下にクラウドが表示されます。一度タップして、フォルダーが読み込まれることを確認してください。

### ステップ 3 — アプリにフォルダーへのアクセスを許可する

1. **Home** で **My device** をタップします。
2. アプリが「All files access」を求めたら、Android の設定画面に進み、RcloneView に対してオンにします。
3. 戻って、目的のフォルダーを探します。

Documents や Download などのフォルダーを含む、スマホの共有ストレージが表示されます。この許可がないと、ジョブはスマホ上のフォルダーを読み取れません。

## スケジュールジョブを作成する

### ステップ 4 — コピー元、コピー先、操作を選ぶ

1. **Sync** タブを開き、**+** をタップします。**New Sync job**（PLUS）の画面が開きます。
2. **コピー元を選ぶ：** **My device** をタップしてフォルダーを開きます。例：`Recordings`。
3. **コピー先を選ぶ：** クラウドをタップし、このジョブ用のフォルダーを開きます。例：`Phone/Recordings`。
4. **操作を選ぶ：** **Backup** を選びます。

2 つの操作では、削除の扱いが異なります：

| | Backup | Sync |
|---|---|---|
| スマホの新しいファイルと変更されたファイル | クラウドにコピー | クラウドにコピー |
| スマホで削除したファイル | クラウドに残る | **クラウドから削除される** |
| 選ぶ場面 | あとでスマホを整理し、ファイルは残したいとき | クラウドのフォルダーをスマホと完全に一致させたいとき |

自動ジョブは誰も見ていないところで動くので、**Backup** のほうが安全な選択です。どちらもコピー元からコピー先への一方向です。アプリに双方向同期はありません。

### ステップ 5 — スケジュールを設定する

1. **When to run?** で **Run automatically**（PLUS）をタップします。「Notify me」は、タップして実行するためのリマインダーにすぎません。
2. **Daily** または **Weekly** を選び、時刻を設定します。
3. **Continue** をタップします。

<img src="/support/images/en/captures/ios/sync-new-job-schedule-ios-dark-01.png" alt="RcloneView Mobile の New Sync job、5 ステップ中 4 番目の When to run 画面。Manual only、Notify me、Run automatically のうち Run automatically が選択され、Daily と 22:00 に設定されている" class="img-phone img-center" />

4. **Conditions + name** で、`Recordings nightly` のようなジョブ名を入力します。
5. モバイルデータ通信を使わないよう、**Wi-Fi only** はオンのままにします。その時刻にスマホを充電しているなら、**Only when charging** もオンにします。
6. **Summary** で操作、コピー元、コピー先、時刻を確認します。**Create job** をタップします。

<img src="/support/images/en/captures/ios/sync-new-job-conditions-ios-dark-01.png" alt="RcloneView Mobile の 5 ステップ中 5 番目、Conditions + name 画面。ジョブ名、オンの Wi-Fi only、オフの Only when charging、そして Backup と Auto、Daily at 22:00 を示す概要" class="img-phone img-center" />

**Sync** タブにジョブが表示されます。スクリーンショットは、デモサーバーをコピー元とコピー先にして iPhone で撮影したものです。実際の画面には **My device** とご自分のクラウドが表示されます。

### ステップ 6 — Android が時刻どおりに開始できるようにする

次の 2 つの設定によって、ジョブが自動で始まるか、何も起きないかが決まります。

1. **Alarms & reminders。** RcloneView に許可します。2026 年 12 月時点の Android のドキュメントでは、このスイッチは [Settings > Apps > Special app access > Alarms & reminders](https://developer.android.com/about/versions/14/changes/schedule-exact-alarms) にあります。Android 12 で導入され、Android 14 以降は新しくインストールしたほとんどのアプリで既定でオフです。許可がないと、自動実行の代わりに **Run** 付きの通知が届きます。
2. **バッテリー使用。** アプリのバッテリー設定を開き、**Restricted** になっていないことを確認します。2026 年 12 月時点の [Android のドキュメント](https://developer.android.com/topic/performance/background-optimization)によると、この設定は「アプリのバックグラウンド実行を完全に防ぎます」。

メニュー名はスマホのメーカーによって異なります。画面が見つからない場合は、スマホの設定で名前を検索してください。

## うまくいったか確認する

22:00 まで待つ必要はありません。

1. **Sync** タブでジョブを開き、**Preview changes** を使います。ADD、UPDATE、DELETE の各タブに、実行される内容が一覧表示されます。**Backup** なら DELETE は空のはずです。
2. 今すぐジョブを実行します。アプリを離れてもジョブは続きます。
3. **Home** でコピー先のフォルダーを開き、ファイルがあるか確認します。
4. 翌朝、**Run history** を開きます。夜の実行が Success に表示され、結果の通知も届いているはずです。

<img src="/support/images/en/captures/ios/sync-jobs-list-ios-dark-01.png" alt="RcloneView Mobile の Sync タブ。Next auto run は 22:00 で、2 つのジョブのうち 1 つは Backup で Auto、Daily at 22:00、もう 1 つは Sync で Manual と表示されている" class="img-phone img-center" />

**Sync** タブの一番上にある「Next auto run」カードには、次に始まるジョブとその時刻が表示されます。

**RcloneView Mobile を入手**（「RcloneView: Photo Backup」）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## 制限を踏まえて計画する

- **逃した実行は補われません。** 22:00 にスマホの電源が切れていた場合、ジョブは次の予定時刻まで待ちます。待てないときは手動で実行してください。
- **1 日 6 時間。** 2026 年 12 月時点で、[Android 15 以降](https://developer.android.com/develop/background-work/services/fgs/timeout)はこの種のバックグラウンド転送を 24 時間あたり 6 時間まで許可します。超えるとアプリに「Stopped at the system's daily limit (6 hours)」と表示されます。非常に大きな初回コピーは手動で行い、必要なら数日の夜に分けてください。すでに届いていて変更のないファイルは、次回スキップされます。
- **フォルダー全体が送られます。** スマホ版にフィルターはないので、必要なファイルだけが入ったフォルダーをジョブに指定してください。

## うまくいかないとき

| 症状 | 原因 | 対処 |
|---|---|---|
| **Run** 付きの通知が出るだけで、何も実行されない | 「Alarms & reminders」が許可されていない | オンにする（ステップ 6） |
| 設定した時刻に何も起きない | バッテリー使用が「Restricted」、またはスマホの電源が切れていた | バッテリー設定を変更し、ジョブを一度手動で実行する |
| コピー元のフォルダーを読み取れない | 「All files access」がオフ | オンにして（ステップ 3）再実行する |
| 「Stopped at the system's daily limit (6 hours)」 | 1 日分としてはデータが多すぎる | 翌日にもう一度実行するか、フォルダーを 2 つのジョブに分ける |
| 外出先で NAS のジョブが失敗する | NAS のアドレスが自宅のネットワークでしか使えない | 自宅にいる時刻を選ぶ |
| クラウドに「Re-authenticate」と表示される | ログインの有効期限が切れた | タップしてもう一度サインインする |

## よくある質問

**iPhone でも同じように動きますか？** いいえ。iPhone では自動ジョブをいつ実行するかを iOS が決めるため、正確な時刻はありません。1 時間以内に実行できなければ、タップして実行する通知が届きます。iPhone の「My device」はアプリ専用のフォルダーだけです。

**1 つのジョブでフォルダーを 2 つのクラウドに送れますか？** 同じコピー元でクラウドごとに 1 つずつ、計 2 つのジョブを作成し、時刻をずらしてください。

**ファイルは RcloneView のサーバーを通りますか？** いいえ。対応する 68 のクラウドのどれを使っても、アプリはクラウドや NAS と直接通信します。RcloneView のアカウントもありません。

## 無料の機能と PLUS が必要な機能

- 手動または RcloneView Desktop からの QR によるクラウドの追加：無料。
- **My device** とクラウドの閲覧、手動アップロード：無料。
- **Transfers** タブと **Retry**：無料。
- Sync ジョブ、**Preview changes**、**Run automatically**：PLUS。
- Media Backup：PLUS。

Android では、ライセンスキー、または RcloneView Desktop からの QR インポートで PLUS を有効化します。iPhone ではアプリ内課金です。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

これで 1 つのフォルダーが毎晩スマホからクラウドへ送られます。写真も [Android の写真を Synology NAS に自動バックアップ](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)で同じようにできます。RcloneView Desktop もお使いなら、QR 1 つですべてのリモートをスマホに取り込め、1 つの PLUS ライセンスで両方のアプリを使えます。

**RcloneView Mobile を入手**（「RcloneView: Photo Backup」）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**出典：** [Android：正確なアラームのスケジュールは既定で拒否される](https://developer.android.com/about/versions/14/changes/schedule-exact-alarms) · [Android：バックグラウンドの最適化](https://developer.android.com/topic/performance/background-optimization) · [Android：フォアグラウンドサービスのタイムアウト](https://developer.android.com/develop/background-work/services/fgs/timeout)

---

**関連ガイド：**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [RcloneView で Synology NAS を手軽に連携](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [Android の写真を Synology NAS に自動バックアップ（Synology Photos 不要）](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)
- [スマホの写真とファイルを NAS や S3 バケットにアップロード（無料）](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [Copy、Sync、Move の違い：ファイルを削除するのはどれ？（クラウドバックアップの基本）](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)

<CloudSupportGrid />
