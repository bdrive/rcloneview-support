---
slug: back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview
title: "YouTubeチャンネルの撮影素材を毎晩Backblaze B2またはWasabiにバックアップする"
authors:
  - alex
description: "RcloneViewでYouTubeの撮影素材を毎晩Backblaze B2またはWasabiにバックアップ：編集用ドライブやNASからのCopyジョブ1つ、スケジュール、そして終了時のメール通知。"
keywords:
  - "YouTubeチャンネルの撮影素材を毎晩Backblaze B2またはWasabiにバックアップ"
  - "撮影素材をBackblaze B2にバックアップ"
  - "動画素材をWasabiにバックアップ"
  - "YouTuber向け夜間素材バックアップ"
  - "動画編集者のクラウドバックアップ スケジュール"
  - "Synology NASの素材をB2へ"
  - "rclone copy 素材 オブジェクトストレージ GUI"
  - "大きな動画ファイルのupload concurrency"
  - "バックアップジョブのメール通知 SMTP"
  - "バックアップ後に編集用ドライブを空ける"
tags:
  - RcloneView
  - backblaze-b2
  - wasabi
  - video-production
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# YouTubeチャンネルの撮影素材を毎晩Backblaze B2またはWasabiにバックアップする

:::tip[クイックアンサー]

- 素材フォルダー（編集用ドライブまたはNASの共有フォルダー）からBackblaze B2またはWasabiのバケットへのCopyジョブを1つ作り、毎晩実行するようスケジュールし、終了時にメールを受け取ります。
- ターミナル不要の6ステップ：バケットを接続、（必要なら）NASを接続、Copyジョブを作成、プレビューして1回実行、スケジュール、メール設定。
- Copyジョブ、Upload concurrency、Dry Run、Job History、自分のSMTPサーバー経由のメールは無料です。毎晩のスケジュールはJob Scheduling（PLUS）で、設定不要のRcloneView Email RelayもPLUSです。

:::

撮影のたびに編集用ドライブやNASにカメラのファイルが数百ギガバイト増え、先月の素材の唯一のコピーは、容量を空けるためにこれから上書きしようとしているものです。何も手動で始めなくても、新しく取り込んだカードの素材が朝までにすべてクラウドにある状態にしたいはずです。

<!-- truncate -->

## 始める前に

- 素材にアクセスできるコンピューターに **RcloneView 1.7以降**：編集用ワークステーション、またはNASと同じネットワーク上のデスクトップ。
- Backblaze B2またはWasabiの **バケット** とそのキー：
  - B2：**Application Key ID** と **Application Key**（[Backblaze：Create and Manage App Keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)）。
  - Wasabi：**Access Key**、**Secret Key**、バケットのリージョンのエンドポイント（[Wasabi：Creating a New Access Key](https://docs.wasabi.com/docs/creating-a-new-access-key)、[リージョン別のサービスURL](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions)）。
- **素材フォルダー**。例：`D:\Footage\Raw` またはNASの共有フォルダー `/video/raw`。
- **夜間も起動しているコンピューター。** RcloneViewはWindowsサービスではなくデスクトップアプリです。スケジュールされたジョブはRcloneViewが起動している間だけ、メインウィンドウから開始されます。システムトレイに最小化しておいてもかまいません。

## ステップ1 — Backblaze B2またはWasabiを接続する

**Backblaze B2：**

1. **Remote** タブで **+ New Remote** をクリックします。**Search Provider** バーに `b2` と入力し、**Backblaze B2** を選びます。
2. `B2Footage` のような **Remote name** を入力します。
3. Key IDを **account** に、Application Keyを **key** に貼り付けます。**Add Remote** をクリックします。

**Wasabi：**

1. **+ New Remote** をクリックし、`Wasabi` を検索して **Wasabi** タイルを選びます。
2. **Remote name**（`WasabiFootage`）、**Access Key ID**、**Secret Access Key**、バケットのリージョンの **Endpoint**（例：`s3.ap-northeast-2.wasabisys.com`）を入力します。**Add Remote** をクリックします。

これで **Remote Manager** にリモートが表示され、Explorerペインで開くとバケットがフォルダーとして表示されます。画面つきの手順：[Backblaze B2ガイド](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)と[RcloneViewでWasabiを使う](https://rcloneview.com/support/tutorials/how-do-i-use-rcloneview-with-wasabi)。

## ステップ2 — NASを接続する（素材がローカルドライブにある場合は省略）

1. Synology NASが同じネットワーク上にあれば、RcloneViewが自動的に一覧に表示します。NASを選び、接続方法を選択します：**WebDAV**、**SMB**、**FTP**、**SFTP**。
2. ホストとポート（WebDAVの場合は完全なURL）、NASの **Username** と **Password** を入力します。リモート名を `StudioNAS` などに変更します。**Add Remote** をクリックします。

これでExplorerペインにNASの共有フォルダーが表示されます。ローカルドライブにはリモートは不要で、ローカルディスクの下に表示されます。各方法については[RcloneViewとSynology NASの連携](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)を参照してください。

## ステップ3 — Copyジョブを作る

**Sync** ではなく **Copy** を使います。プロジェクトが終わると、容量を空けるためにローカルの撮影素材を削除します。Syncだと、翌晩の実行でバケットからも削除されてしまいます。Copyは追加と更新だけなので、一度でもバックアップしたクリップはすべてクラウドに残ります。

1. 左ペインで素材フォルダーを、右ペインでバケットを開きます。例：`B2Footage:channel-raw/footage`。
2. **Home** タブで **Copy** をクリックします。**Configure Storage** でコピー元とコピー先を確認し、`yt-raw-nightly` のような **Job Name** を入力します（英字、数字、`-`、`_` のみ）。
3. **Next** をクリックして **Advanced Settings** に進みます。**Upload concurrency (backend)** を探します。これはこのジョブだけにrcloneの `upload_concurrency` を設定するもので、同じファイルのチャンクをいくつ同時にアップロードするかを決めます。空欄のままならrcloneの既定値が使われます（[rclone B2ドキュメント](https://rclone.org/b2/)によるとB2では4、2026年12月時点）。チャンクはメモリーに保持され、一度に最大 **Number of file transfers** × upload concurrency 個になるため、編集にも使うワークステーションでは慎重に上げてください。
4. **Next** をクリックして **Filtering Settings** に進みます。プロジェクトフォルダーに、編集ソフトがどうせ作り直すレンダープレビューやキャッシュフォルダーがある場合は、`Cache/` のようなカスタムルールを追加してスキップします。
5. **Save to Jobs** をクリックします。

これで **Job Manager** に `yt-raw-nightly` が表示されます。すべての項目は[同期ジョブの作成](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)で説明しています。

## ステップ4 — プレビューして最初のコピーを実行する

1. **Job Manager** でジョブを選び、**Dry run** をクリックします。プレビューにはコピーされるファイルが一覧表示され、Copyジョブでは削除対象は表示されません。
2. プレビューで **Run** をクリックし、そのジョブをそのまま開始します。

これで **Transfer** タブに進行状況、ファイル数、サイズとともに転送が表示されます。初回はアーカイブ全体をアップロードするので最も時間がかかります。以降の実行では新規・変更ファイルだけが送られます。

## ステップ5 — 毎晩実行するようスケジュールする

Job Scheduling（PLUS — 14日間の無料トライアルに含まれます）：

1. **Job Manager** で `yt-raw-nightly` を選び、**Edit Job** をクリックします。**Scheduling** ステップに進みます。
2. **Enable schedule** をオンにし、**Simple**、続いて **Every day** を選び、編集していない時間（例：`02:00`）を設定します。
3. **Simulate** をクリックします。カレンダーと次回以降の実行時刻が表示されます。確認してから保存します。

<img src="/support/images/en/captures/windows/schedule-simple-win-dark-01.png" alt="Windows版RcloneViewのEdit JobのSchedulingステップ。Enable scheduleがオン、Simpleモード、毎日02:00、カレンダーと次の10回の実行時刻を示すSimulateの結果" class="img-large img-center" />

これで **Job Manager** の **Upcoming Schedule** に次回の実行が表示されます。平日だけにしたい場合は **Advanced** を選んでcrontabのフィールドを使います。方法は[ジョブスケジュールガイド](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)にあります。

## ステップ6 — ジョブ終了時にメールを受け取る

自分のSMTPサーバー経由のメールは無料です。

1. **Settings** › **Interfaces & Notifications** › **Email notifications** を開き、**Send email when job completes** をオンにします。
2. **Own SMTP Server** を選択したままにします。**SMTP host**、**Port**（587）、**Username**、**From email address**、**Password / App key** を入力します。
3. **Notification recipients** に自分のアドレスを追加します。
4. 任意：**Only send email for jobs larger than** を設定すると、新しい素材がない静かな夜にはメールが届きません。

これで実行ごとにメールが1通届きます。SMTPを自分で設定したくない場合は、RcloneView Email Relay（PLUS）が設定なしで同じメールを送ります。詳しくは[メールによるジョブ通知](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)をご覧ください。

<RvCta title="朝には撮影素材がクラウドに" subtitle="RcloneViewは毎晩、編集用ドライブやNASの新しいクリップをBackblaze B2またはWasabiにコピーし、結果をメールで知らせます。" bullets={["Copyはバケットのクリップを削除しない", "Job Schedulingで毎晩実行 (PLUS)", "自分のSMTP経由のメール、無料"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## うまくいったか確認する

1. 翌朝 **Job Manager** を開き、`yt-raw-nightly` の横にある **History** アイコンをクリックします。
2. 最新の行の **Execution Type** が **Scheduled**、**Status** が **Completed** になっているはずです。**Files** と **Total Size** に送信量が表示され、新しい素材がない夜は0ファイルになります。
3. 実行の詳細を開きます：**Changed Items** に各クリップが **Transferred** または **Failed** として表示されます。

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-02.png" alt="手動実行1件がcompletedと表示され、日付フィルターボタンがあるWindows版RcloneViewのジョブ履歴ウィンドウ" class="img-large img-center" />

スクリーンショットは手動実行のものです。スケジュール実行も同じ一覧に実行タイプ **Scheduled** として表示されます。

## さらに進む

完了したプロジェクトの撮影素材を編集用ドライブから削除する前に、バケットにあることを確かめましょう。左にプロジェクトフォルダー、右にバケット内の同じフォルダーを開き、**Home** タブで **Compare** をクリックしてサマリーを待ちます。**Left Only 0** ならすべてのクリップがクラウドにあります。Folder Compareは無料です。[フォルダー内容の比較](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)を参照してください。

## 失敗するとき

| 症状 | 原因 | 対処 |
|---|---|---|
| 履歴にスケジュール実行がない | その時刻にコンピューターがスリープしていた、またはRcloneViewが閉じていた | アプリをトレイで起動したままにし、その時間帯はスリープを止めます。[スケジュール同期が実行されないときの修正](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview)を参照 |
| B2の実行が **Errored** で終わる | アプリケーションキーにそのバケットへのアクセス権がない | キーのバケットアクセス権を確認します。[Backblaze B2アップロードエラーの修正](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview)を参照 |
| Wasabiのリモートでバケットが開けない | エンドポイントがバケットのリージョンと一致しない | リモートを編集し、Wasabiの一覧にあるそのリージョンのサービスURLを使います |
| 実行中にワークステーションが重くなる | 大きなチャンクが一度に多くメモリーに載っている | このジョブの **Upload concurrency (backend)** または **Number of file transfers** を下げます |
| メールが届かない | SMTPのホスト、ポート、ユーザー名、パスワードの誤り、またはサイズのしきい値で小さな実行が除外された | SMTPの各項目と **Only send email for jobs larger than** を確認し直します |

## よくある質問

**B2はBackblazeのコンピューターバックアップと同じですか？** いいえ。B2は自分で管理するオブジェクトストレージです：バケット、フォルダー構成、コピーする内容を自分で決めます。

**NASが自分でジョブを実行できますか？** RcloneViewではできません：RcloneViewはGUIのデスクトップアプリで、サービスとしては実行できません。NASにアクセスできるデスクトップで起動したままにしてください。

**素材をB2と2台目のドライブの両方に送れますか？** はい。**Configure Storage** ページの **Add Destination** で、1つのCopyジョブに複数のコピー先を設定できます（無料）。

## 無料の機能とPLUSが必要な機能

- B2、Wasabi、NASのリモート：無料。
- Copyジョブ、Upload concurrency、Dry Run、Job History、Folder Compare：無料。
- 自分のSMTPサーバーを使うメール通知：無料。
- Job Scheduling（毎晩の実行）：PLUS。
- RcloneView Email Relay：PLUS。

PLUSの機能は14日間の無料トライアルに含まれています。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

夜間ジョブが1週間問題なく動いたら、復元を試してみましょう：バケットからクリップを1つテスト用フォルダーにコピーして再生します。自宅に2つ目のコピーを置くには、[NASとクラウド1つで行う3-2-1バックアップ](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)をご覧ください。

スマートフォンでも撮影していますか？RcloneView Mobileは同じバケットで使えます：Freeでは68のクラウドを閲覧・転送でき、PLUSではストリーミング、同期、写真バックアップ、空き容量の確保が加わります。[RcloneView Mobile](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)を見るか、[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)から入手してください。

**[RcloneViewをダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linuxで無料。

**出典：** [rclone：Backblaze B2](https://rclone.org/b2/) · [Backblaze：Create and Manage App Keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) · [Wasabi：リージョン別のサービスURL](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions)

---

**関連ガイド：**

- [ジョブのスケジュールと自動実行](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [同期ジョブの作成](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [自分のSMTPサーバーによるメールジョブ通知](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [スケジュール同期が実行されないときの修正](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview)
- [自宅での3-2-1バックアップ：NASとクラウド1つ](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
