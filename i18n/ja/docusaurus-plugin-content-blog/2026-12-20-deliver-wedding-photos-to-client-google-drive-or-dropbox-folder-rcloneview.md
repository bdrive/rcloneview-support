---
slug: deliver-wedding-photos-to-client-google-drive-or-dropbox-folder-rcloneview
title: "完成したウェディング写真をクライアントのGoogle DriveまたはDropboxフォルダーに納品する（JPEGのみ）— RAWファイルは手元に残す"
authors:
  - robin
description: "RcloneViewで完成したウェディング写真をクライアントのGoogle DriveまたはDropboxフォルダーに納品。RAWフィルター付きのCopyジョブがJPEGだけを送り、先にDry Runで確認します。"
keywords:
  - 完成したウェディング写真をクライアントのGoogle DriveまたはDropboxフォルダーに納品
  - クライアントのGoogle Driveにウェディング写真を送る
  - クライアントのDropboxフォルダーに写真を納品
  - RAWを除外してJPEGだけコピー
  - Synology NASからウェディング写真を納品
  - CR3 NEF ARWファイルを除外する同期フィルター
  - Google Driveの共有アイテムに写真をアップロード
  - 写真納品前のDry Run
  - フォトグラファーのクライアント納品ワークフロー
  - RcloneView Copyジョブのフィルター
tags:
  - RcloneView
  - photography
  - google-drive
  - dropbox
  - filters
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 完成したウェディング写真をクライアントのGoogle DriveまたはDropboxフォルダーに納品する（JPEGのみ）— RAWファイルは手元に残す

:::tip[クイックアンサー]

- 編集済みのウェディングフォルダーから、クライアントが共有したGoogle DriveまたはDropboxフォルダーへ**Copy**ジョブを実行し、カスタムフィルターでRAW拡張子（`.CR3`、`.NEF`、`.ARW`…）と`.xmp`サイドカーを除外します。送られるのはJPEGだけです。
- 4ステップ、ターミナル不要。用意するもの：クライアントの共有フォルダー（クライアントがGoogle DriveまたはDropboxで共有）、NASまたはローカルの編集フォルダー、RcloneView 1.7以降。
- Copyジョブ、ステップ3のフィルター、Dry Runは無料です。フィルターセットを再利用できるジョブとして保存するのも無料で、タイマーで実行するにはJob Scheduling（PLUS）を使います。

:::

結婚式は3週間前、編集も終わり、新郎新婦から`Our Wedding Photos`のような名前のGoogle DriveまたはDropboxフォルダーのリンクが届きました。その結婚式のSynology NASフォルダーには、書き出したJPEG 600枚が2,400個のRAWファイルとサイドカーの隣に並んでいます。ブラウザーで少しずつアップロードせずに、その600枚だけをクライアントのフォルダーに入れたいところです。

<!-- truncate -->

## 始める前に

- **クライアントのフォルダー。** 共有はRcloneViewではなくGoogle DriveやDropboxで設定します。クライアントが、あなたがサインインするアカウントとフォルダーを共有し、編集権限を付与します（[Google Driveの共有](https://support.google.com/drive/answer/2494822)、[Dropboxの共有](https://help.dropbox.com/share/share-with-others)）。リンクの有効期限や、フォルダーを見られる人もそこで設定します。
- **あなたの編集フォルダー。** Synology NAS（WebDAV、SMB、SFTPで接続）またはローカルディスク上のフォルダー。例：`Weddings/2026-11-29-Kim-Lee`。
- **あなたのRAW拡張子。** RcloneViewのExplorerでフォルダーを開き、拡張子がどう書かれているかを正確に確認します。Canon `.CR3`、Nikon `.NEF`、Sony `.ARW`、Fujifilm `.RAF`、DNG書き出し、Lightroomの`.xmp`サイドカーがよくある組み合わせです。大文字と小文字は区別されます（ステップ3参照）。
- Windows、macOS、Linux上の**RcloneView 1.7以降**。Dry Runのプレビューから直接ジョブを実行する機能は1.7で追加されました。
- **時間。** セットアップは約10分。その後のアップロードは、JPEGだけを送るのに回線が必要とする時間だけかかります。

## ステップ1 — NASとクライアントのフォルダーを接続する

1. **+ New Remote**をクリックします。NASは**WebDAV**、SMB、SFTPのいずれかのリモートとして追加します。各項目は[Synology NASチュートリアル](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)に載っています。編集データがローカルディスクにある場合はスキップします。
2. **Google Driveのクライアント：** もう一度**+ New Remote**をクリックし、**Provider**タブで**Google Drive**を選んで名前を`client-shared`にし、**Options**タブで**Show advanced options**をクリックして`shared_with_me`を**true**に設定します。他の人が共有したフォルダーはマイドライブではなく「共有アイテム」にあり、このオプションでそれが見えるようになります（[Auto Loginガイド](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)、[rclone Google Driveドキュメント](https://rclone.org/drive/)）。
3. **Dropboxのクライアント：** まずDropboxでクライアントの招待を承諾します。参加した共有フォルダーは自分のDropboxに表示されるので、通常の**Dropbox**リモートに表示されます。
4. **Save**をクリックし、開いたブラウザーページでサインインします。

これで`client-shared`の一番上、またはDropboxのフォルダーの中にクライアントのフォルダーが見えます。

## ステップ2 — 2つのフォルダーを並べて見る

1. 左のペインでNASリモートとウェディングフォルダーを開きます。
2. 右のペインで`client-shared`（またはDropbox）とクライアントのフォルダーを開きます。
3. **Type**列でどれがJPEGでどれがRAWかを確認し、書き出しフォルダーのJPEG枚数を控えておきます（フッターにファイル数と合計サイズが表示されます）。最後にこの数で確認します。

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-01.png" alt="Windows上のRcloneViewの2つのExplorerペイン：左は写真12枚のGoogle Drive Photos/2025 Summerフォルダー、右は写真6枚のHome NAS Family Photos/2025 Summerフォルダー" class="img-large img-center" />

これで片側に混在したウェディングフォルダー、もう片側に空（または一部入った）クライアントのフォルダーが見えます。

## ステップ3 — RAWファイルを除外するCopyジョブを作る

1. 左でウェディングフォルダー、右でクライアントのフォルダーを選択した状態で、**Home**タブの**Copy**をクリックします。
2. **Configure Storage：** ソースと宛先を確認し、ジョブ名を英字、数字、`-`、`_`だけで`Kim-Lee-delivery`のように付けます。**Copy**はクライアントのフォルダーにファイルを追加するだけで、既存のものは決して削除しないので、クライアントも使うフォルダーに適しています。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Windows上のRcloneViewジョブダイアログのConfigure Storageステップ（Syncジョブの画面）：Google Driveのソース、宛先のMEGAという名前のaliasリモート、方向の案内" class="img-large img-center" />

スクリーンショットはSyncジョブのこのステップです。**Copy**も同じ4ステップのダイアログを開きます。

3. **Advanced Settings：** 既定値のままにします。
4. **Filtering Settings：** カスタムフィルターに、RAW拡張子ごとに1つずつルールを追加します：

```
.CR3
.cr3
.NEF
.ARW
.RAF
.DNG
.xmp
```

各ルールはその拡張子のファイルを除外します。ガイドの`.iso`の例がすべての`.iso`ファイルを除外するのと同じです（[Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)）。rcloneのフィルターパターンは既定で大文字と小文字を区別するため、`.CR3`は`.cr3`に一致しません。フォルダーに両方の表記が混在している場合は両方追加してください（[rcloneフィルタリング](https://rclone.org/filtering/)）。ルールセットをフィルタープリセットとして保存すれば、次の結婚式はワンクリックです。

<img src="/support/images/en/howto/rcloneview-basic/jobs-filtering-setttings-details.png" alt="RcloneViewジョブのFiltering Settingsステップ：ファイルサイズ、ファイルの経過時間、フォルダーの深さの項目、定義済みフィルター、カスタムフィルタールール" class="img-large img-center" />

これでカスタムフィルターの下にRAWのルールが並びます。1回限りの納品なら、ダイアログの最後のステップは飛ばします。

## ステップ4 — Dry runしてからプレビューで実行する

1. **Dry run**をクリックします。何もアップロードされず、RcloneViewがジョブでコピーされる内容を一覧表示します。
2. 概要の行を読みます。ファイル数はステップ2のJPEG枚数と一致し、サイズは撮影全体ではなくJPEGのサイズであるはずです。**See details**をクリックしてスクロールし、`.CR3`や`.xmp`がないことを確認します。
3. 数が合っていれば、プレビューで**Run**をクリックします。いまプレビューしたジョブがそのまま実行されます。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="RcloneViewのDry run結果：On the MEGA: 7 MB will be transferred, 0 files deleted, 10/10 files とRun、Cancelボタン" class="img-large img-center" />

これで**Transfer**タブに、JPEG枚数に近いファイル数でコピーが進む様子が表示されます。

Dry runにRAWファイルが表示されたら、ルールが足りないか大文字小文字が違います。**Cancel**をクリックしてステップ3を直し、もう一度Dry runします。

## うまくいったか確認する

1. **Transfer**タブでジョブが終わるまで待ちます。
2. 右のペインでクライアントのフォルダーを再読み込みし（F5、MacではCmd+R）、項目数と合計サイズをJPEG枚数と比べます。右クリック→**Get Size**で合計がわかります。
3. **Job Manager**でジョブの履歴を開きます（ジョブの横の**History**アイコン）。その実行の**Changed Items**一覧に各ファイルがTransferredとして表示され、失敗したものがあればFailedの行が出ます（[Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)）。

<RvCta title="JPEGは送り、RAWは残す" subtitle="NASから納品用のファイルだけをクライアントの共有Google DriveまたはDropboxフォルダーにコピー。先にDry Runで確認します。" bullets={["拡張子ごとの除外ルール", "Dry Runしてからプレビューで実行", "Windows、macOS、Linuxで無料"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

そのあと新郎新婦に写真が入ったことを伝えます。二人はいつものようにGoogle DriveやDropboxでフォルダーを開くだけで、RcloneViewは不要です。RAWとJPEGの自分用アーカイブはNASに残しておきましょう。クライアントのフォルダーは、整理するのも削除するのも先方の自由です。

## さらに進める

段階的に納品する場合（先にスニークピーク、あとで全体）は、1回限りの実行の代わりに**Save to Jobs**をクリックし、書き出すたびに**Job Manager**から`Kim-Lee-delivery`を再実行します。Copyはクライアントのフォルダーにまだないものだけを送ります。毎晩数十枚ずつ書き出す長い編集期間なら、**Job Scheduling**（PLUS — 14日間の無料トライアルに含まれます）で毎晩ジョブを実行でき、**Email Notifications**で完了時にメールを受け取れます。自分のSMTPサーバーなら無料、メール設定なしで使えるRcloneView Email Relay（PLUS）もあります。新しいPCで納品ジョブを再利用するには、**Job Import & Export**（PLUS、7日間トライアル）でファイルとして移せます。

## うまくいかないとき

| 症状 | 原因 | 対処 |
|---|---|---|
| `client-shared`にクライアントのフォルダーが表示されない | `shared_with_me`が未設定、またはクライアントが共有したのと別のGoogleアカウントでサインインした | リモートを編集して`shared_with_me`を**true**にし、正しいアカウントでサインインし直す |
| Dry runに`.CR3`や`.xmp`ファイルが出る | ルールが足りない、または大文字小文字が違う | Explorerに表示される正確な表記を追加し、もう一度Dry run（[フィルターでファイルが除外されない](https://rcloneview.com/support/blog/fix-sync-filters-not-excluding-files-rcloneview)） |
| Transferタブで権限エラーによりファイルが失敗する | クライアントが閲覧のみの権限を付与した | Google DriveまたはDropboxで編集権限に変えてもらうようクライアントに依頼 |
| Dropboxにクライアントのフォルダーが表示されない | 招待が承諾されていない | Dropboxで承諾し、リモートを再読み込み |
| "Google Drive daily upload limit reached" | Googleはアカウントごとに1日約750 GBでアップロードを止める | 後でジョブを再実行。コピー済みのファイルはスキップされる（[詳細](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)） |

## FAQ

**ジョブがクライアントのフォルダーの何かを削除しますか？** いいえ。Copyジョブはファイルを追加・更新するだけです。一方向のSyncはクライアントが追加したファイルを削除するため、この記事ではCopyを使います。

**編集データを先に自分のコンピューターへダウンロードする必要はありますか？** いいえ。ジョブはNASから読み込み、クラウドのフォルダーへ一度に書き込みます。

## 無料の機能とPLUSが必要な機能

- リモート、デュアルペインのExplorer、手動で実行するCopyジョブ：無料
- ステップ3のフィルターとフィルタープリセット：無料
- Dry Runとプレビューからの実行、Changed Items付きのJob History：無料
- Job SchedulingとJob Import & Export：PLUS
- Email Notifications：自分のSMTPなら無料、RcloneView Email RelayはPLUS

PLUS機能は14日間の無料トライアルに含まれます（Job Import & Exportには独自の7日間トライアルもあります）。[価格](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

いまフィルタープリセットと納品ジョブを保存しておけば、次の結婚式ではソースと宛先を変えるだけで済みます。ジョブの保存と編集は[Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)ガイドで説明しています。当日のスマホ写真をクライアントから受け取りますか？RcloneView Mobileなら68のクラウドを無料で閲覧・転送でき、PLUSでストリーミング、同期、写真バックアップ、空き容量の確保が加わります：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) — [スマホ向けRcloneView Mobile](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)をご覧ください。

**[RcloneViewをダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linuxで無料。

**出典：** [Google Driveでファイルを共有する](https://support.google.com/drive/answer/2494822) · [Dropbox：ファイルとフォルダーを共有する](https://help.dropbox.com/share/share-with-others) · [rcloneフィルタリング（大文字小文字の区別）](https://rclone.org/filtering/) · [rclone Google Driveバックエンド（`shared_with_me`）](https://rclone.org/drive/)

---

**関連ガイド：**

- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [RcloneViewで手軽にSynology NASと連携](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [昨シーズンのウェディング写真をNASからコールドストレージへ移す](https://rcloneview.com/support/blog/cold-archive-last-seasons-weddings-off-your-nas-batch-template-rcloneview)
- [自宅での3-2-1バックアップ：NASとクラウド1つ](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [同期フィルターでファイルが除外されない問題を解決する](https://rcloneview.com/support/blog/fix-sync-filters-not-excluding-files-rcloneview)

<CloudSupportGrid />
