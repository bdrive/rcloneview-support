---
slug: 3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview
title: "自宅で3-2-1バックアップ：NASとクラウド1つを、デスクトップから設定する"
authors:
  - kai
description: "RcloneViewで自宅の3-2-1バックアップ：デスクトップから1つのジョブでNASをBackblaze B2とUSBドライブにコピーし、結果を確認してからスケジュール設定します。"
keywords:
  - "自宅で3-2-1バックアップ NASとクラウド1つ"
  - 3-2-1バックアップ Synology Backblaze B2
  - NASのクラウドへのオフサイトバックアップ
  - NASを外付けUSBドライブとクラウドにバックアップ
  - rclone NASをBackblaze B2にコピー GUI
  - 1つのソースから複数の宛先へのバックアップ
  - デスクトップから家庭用NASのバックアップ
  - RcloneView 1:N コピージョブ
  - NASからB2へのバックアップをスケジュール
tags:
  - RcloneView
  - nas
  - synology
  - backblaze-b2
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 自宅で3-2-1バックアップ：NASとクラウド1つを、デスクトップから設定する

:::tip[クイックアンサー]

- オリジナルはNASに置いたまま、デスクトップから1つのCopyジョブを実行し、同じフォルダーをUSBドライブとBackblaze B2バケットに書き込みます。これで3つのコピー、2種類のメディア、1つはオフサイトになります。
- ターミナル不要の6ステップ：NASを接続、B2を接続、USBフォルダーを選択、宛先が2つのジョブを作成、Dry Run、実行。
- リモート、1:Nジョブ、Dry Run、Job Historyは無料です。毎晩実行するにはJob Scheduling（PLUS）が必要です。

:::

家族の写真、スキャンした書類、メディアがすべて自宅の1台のNASにあります。RAIDはディスクの故障には対応しますが、火災、盗難、共有フォルダーを暗号化するランサムウェアには対応できません。コマンドラインを覚えずに、家の外にもう1つコピーを置きたいところです。

<!-- truncate -->

## 始める前に

Backblazeが[説明する](https://www.backblaze.com/blog/the-3-2-1-backup-strategy/)（2026年12月時点）3-2-1ルール：データのコピーを3つ、2種類の異なるストレージメディアに、そのうち1つはオフサイトに。ここではNAS（コピー1）、USBドライブ（コピー2）、Backblaze B2（コピー3、オフサイト）です。

- **デスクトップまたはノートPC**とRcloneView 1.7以降（Windows、macOS、またはLinux）。RcloneViewはNASパッケージではなくデスクトップのGUIアプリです。コンピューター上で動き、ネットワーク経由でNASにアクセスします。データはNAS → コンピューター → USBドライブとB2と流れるため、実行中はコンピューターの電源が入っている必要があります。
- **NASのファイルサービス**：SMB、SFTP、またはWebDAVをオンにし、バックアップする共有フォルダーを読めるNASアカウント。
- **Backblaze B2バケット**とアプリケーションキー（Key ID + Application Key）。キーについてはBackblazeの[Create and Manage App Keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)で説明されています。
- コンピューターに接続した**USBドライブ**。バックアップするフォルダーに十分な空き容量があること。

## ステップ1 — NASを接続する

1. 同じネットワークにSynology NASがあれば、RcloneViewが自動で一覧に表示します（General settingsの**Auto-detect Synology NAS**）。NASを選び、接続方法を選択します：**WebDAV**、**SMB**、**FTP**、または**SFTP**。
2. それ以外の場合は、**Remote**タブで**+ New Remote**をクリックし、SMB、SFTP、またはWebDAVを自分で選びます。
3. ホスト（例：`192.168.1.100`）とポート（WebDAVの場合は完全なURL）、NASの**Username**と**Password**を入力します。**Remote Name**は`HomeNAS`のようにわかりやすい名前に変えます。
4. **Add Remote**をクリックします。

これでExplorerペインでリモートを開くとNASの共有フォルダーが見えます。各接続方法はチュートリアル[RcloneViewとSynology NASの連携](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)で扱っています。

<img src="/support/images/en/tutorials/synology-nas-auto-detect.png" alt="ローカルネットワークで検出されたSynology NASデバイスの一覧。デバイス名、IPアドレス、DSMポートが表示されたRcloneViewの画面" class="img-large img-center" />

## ステップ2 — Backblaze B2を接続する

1. **+ New Remote**をクリックし、検索バーに`b2`と入力します。**Backblaze B2**を選びます。
2. **Remote name**を入力します（例：`B2Offsite`）。
3. Key IDを**account**に、Application Keyを**key**に貼り付けます。
4. **Add Remote**をクリックします。

これでExplorerペインで`B2Offsite`を開くとバケットが見えます。詳細：[Backblaze B2ガイド](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)。

<img src="/support/images/en/howto/remote-storage-connection-settings/remote-configure-backblaze-b2.png" alt="Remote name、account、keyの各フィールドとAdd Remoteボタンがある、RcloneViewのBackblaze B2リモートのフォーム" class="img-large img-center" />

## ステップ3 — USBドライブのフォルダーを選ぶ

1. 2つ目のExplorerペインを開き、ローカルディスクを選びます。
2. USBドライブを開き、`NAS-Backup`のようなバックアップ用フォルダーを作成します（右クリック › **New Folder**）。

これでペインに空のフォルダーが見えます。macOSでドライブが表示されない場合は、`/Volumes`を参照してそこへのAliasリモートを作成してください（[macOSの外付けSSD](https://rcloneview.com/support/howto/FAQ/set-external-ssd-as-destination-macos)を参照）。

## ステップ4 — 宛先が2つのCopyジョブを1つ作る

**Sync**ではなく**Copy**を使ってください。一方向同期は各宛先をNASと一致させるため、NAS上で削除または暗号化されたファイルは、次回の実行でバックアップでも削除または上書きされます。Copyは追加と更新だけを行い、宛先からファイルを削除しません。

1. **Home**タブで**Copy**をクリックします。ジョブダイアログが**Configure Storage**で開きます。
2. ソースを選びます：`HomeNAS`と保護する共有フォルダー、例：`/photo`。
3. 1つ目の宛先を選びます：`B2Offsite`とバケット内のフォルダー、例：`home-nas/photo`。
4. **Add Destination**をクリックし、ステップ3のUSBフォルダーを選びます。
5. 英字、数字、`-`、`_`だけで**Job Name**を入力します。例：`nas-photo-321`。
6. **Next**で**Advanced Settings**と**Filtering Settings**を進みます。初回はデフォルトで十分です。**Save to Jobs**をクリックします。

これでJob Managerに`nas-photo-321`が表示されます。1つのソースから複数の宛先へ（1:N）は無料で、すべての宛先が同じ内容を受け取ります。

<img src="/support/images/en/captures/macos/one-to-many-mac-dark-01.png" alt="macOSのRcloneViewジョブダイアログ、Configure Storageステップ。1つのソースと2つの宛先、Add Destinationボタンが表示されています。この例ではGoogle Drive:Photosをソース、Home NAS:BackupsとMEGA:Photosを宛先にしています" class="img-large img-center" />

*デモフォルダーを使ったSyncダイアログの例です。Copyジョブも同じConfigure Storageステップを使います。あなたのソースはNASの共有フォルダーで、宛先はB2とUSBフォルダーです。*

## ステップ5 — Dry runでプレビューする

1. **Job Manager**でジョブを選び、**Dry run**をクリックします（[ジョブの実行と管理](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)を参照）。
2. プレビューを確認します：各宛先にコピーされるファイルの一覧です。Copyジョブには削除対象は表示されません。
3. 一覧が正しければ、プレビューで**Run**をクリックします。プレビューしたジョブがそのまま実行されます。

これで下部の**Transfer**タブに、進捗、ファイル数、サイズとともにジョブが実行中と表示されます。初回はすべてをコピーするので最も時間がかかり、以降は新しいファイルと変更されたファイルだけをコピーします。

## ステップ6 — うまくいったか確認する

1. **Job Manager**でジョブの横の**History**アイコンをクリックします。宛先が複数ある場合は、宛先ごとにタブがあります。実行の**Status**が**Completed**で、**Files**と**Total Size**が入っているはずです。
2. ジョブの詳細を開きます：**Changed Items**にすべてのファイルが**Transferred**（または**Failed**）のアクションとともに表示されます。
3. Explorerペインで`B2Offsite`とUSBフォルダーを見て、いくつかのファイルを開きます。

ステータスが**Errored**なら、詳細に失敗したファイルが表示されます。ジョブを再実行してください。コピー済みのファイルはスキップされます。

<RvCta title="1つのジョブでNASのコピーを3つ" subtitle="RcloneViewはデスクトップから1つのジョブでNASの共有フォルダーをUSBドライブとBackblaze B2バケットにコピーし、書き込む前にプレビューを表示します。" bullets={["1つのソース、複数の宛先、無料", "毎回の実行前にDry Runでプレビュー", "Job Schedulingで毎晩実行 (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## さらに進める

覚えて実行しなければならないバックアップは、いつか忘れられます。Job Scheduling（PLUS — 14日間の無料トライアルに含まれます）がジョブを代わりに実行します：

1. Job Managerで`nas-photo-321`を編集し、**Scheduling**ステップに進みます。
2. **Simple**と**Every day**を選ぶか、**Advanced**を選んでcrontabフィールドで正確な時刻を設定します（例：コンピューターは起動しているが使っていない毎晩2:00なら、Minute `0`、Hour `2`）。
3. **Simulate**をクリックして次の実行時刻を確認し、保存します。

スケジュールされたジョブはRcloneViewのメインウィンドウから実行されるので、アプリを起動したままにし（システムトレイにあっても構いません）、その時刻にコンピューターがスリープしないようにしてください。

Copyはすべてのファイルを残しますが、NAS上で上書きされたファイルはバックアップでも古いバージョンを置き換えます。**Advanced Settings**の**Keep old versions**（PLUS）は置き換えられたファイルをタイムスタンプ付きのバックアップフォルダーに移し、**Versions to keep**はそのフォルダーをいくつ残すかを決めます。バックアップフォルダーは宛先と重なってはいけません。[backup-dirによるバージョン管理バックアップ](https://rcloneview.com/support/blog/backup-dir-versioned-sync-rcloneview)を参照してください。

実行が失敗したときに通知を受けたいなら、自分のSMTPサーバーを使うメール通知は無料です。[メールによるジョブ通知](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)を参照してください。

## 失敗したとき

| 症状 | 原因 | 対処 |
|---|---|---|
| NASリモートに**Sign-in failed** | NASのパスワードが間違っている。NASがIPをブロックしないようRcloneViewが再試行を止める | **Edit Remote**をクリックしてパスワードを直し、**Retry** |
| 検出一覧にNASがない | NASがVLANや別のネットワークセグメントにあり、自動検出で見つからないことがある | **+ New Remote**でIPを指定してリモートを追加します。[Synology NASの検出エラーの修正](https://rcloneview.com/support/blog/fix-synology-nas-detection-connection-errors-rcloneview)を参照 |
| macOSでUSBドライブが表示されない | macOSのファイル権限、またはボリュームが一覧にない | `/Volumes`を参照してAliasリモートを作成します |
| B2の実行が**Errored**で終わる | キーにバケットへのアクセス権がない、またはバケットの上限（cap） | キーのバケットアクセスを確認します。[Backblaze B2のアップロードエラーの修正](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview)を参照 |
| 夜間の実行が行われなかった | コンピューターがスリープしていた、またはアプリが閉じていた | [スケジュール同期が実行されないときの修正](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview)を参照 |

## FAQ

**RcloneViewをNASにインストールできませんか？** できません。RcloneViewはGUIのデスクトップアプリで、ヘッドレスでは動きません。サーバーではrclone自体を実行し、Settingsタブの**Rclone Connections**からRcloneViewを接続してください。

**宛先が2つのSyncジョブではだめですか？** Syncは削除も反映します。バックアップにはCopyのほうが安全です。古いファイルのバージョンも残したい場合は**Keep old versions**を追加してください。

**複数の共有フォルダーをバックアップできますか？** はい。共有フォルダーごとにCopyジョブを1つ作るか、親フォルダーをソースに選んでください。

## 無料の機能とPLUSが必要な機能

- NASとBackblaze B2のリモート、Explorer：無料。
- 宛先が複数のCopyジョブ（1:N）、Dry Run、Job History：無料。
- 自分のSMTPサーバーを使うメール通知：無料。
- Job Scheduling：PLUS。
- Keep old versions（Backup Versioning）：PLUS。

PLUSの機能は14日間の無料トライアルに含まれています。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

必要になる前に復元を練習しておきましょう：B2からフォルダーを1つテスト用フォルダーにコピーし直します。[同期ジョブの作成](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)ではジョブダイアログのすべてのページを説明しています。

**[RcloneViewをダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linuxで無料。

**出典：** [Backblaze：3-2-1バックアップ戦略](https://www.backblaze.com/blog/the-3-2-1-backup-strategy/) · [Backblaze：App Keyの作成と管理](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)

---

**関連ガイド：**

- [同期ジョブの作成](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [ジョブのスケジュールと自動実行](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [backup-dirによるバージョン管理バックアップ](https://rcloneview.com/support/blog/backup-dir-versioned-sync-rcloneview)
- [スケジュール同期が実行されないときの修正](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview)

<CloudSupportGrid />
