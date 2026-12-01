---
slug: rcloneview-asustor-nas-cloud-backup
title: "ASUSTOR NASとRcloneViewで自動クラウドバックアップ"
authors:
  - tayson
description: "ASUSTOR NASはDockerでrcloneを実行できます。お使いのコンピューターのRcloneViewをそこに接続して、スケジュールされたクラウドバックアップを設定し、NAS上で実行される転送を監視しましょう。"
keywords:
  - rcloneview asustor nas
  - asustor nas cloud backup
  - asustor docker rclone
  - asustor cloud sync alternative
  - asustor nas rclone gui
  - asustor automated backup cloud
  - asustor mount cloud storage
  - asustor nas s3 backup
  - asustor cloud file manager
  - rcloneview nas setup
tags:
  - RcloneView
  - nas
  - platform
  - backup
  - cloud-backup
  - guide
  - automation
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# ASUSTOR NASとRcloneViewで自動クラウドバックアップ

> ASUSTOR NASは24時間365日稼働しています。クラウドバックアップの重い処理はNASに任せましょう。NAS上ではrcloneを動かし、お使いのコンピューターのRcloneViewから、スケジュールされたバックアップとリアルタイムの転送監視を管理します。

ASUSTOR NASデバイスはIntelまたはARMプロセッサを搭載し、ADM(ASUSTOR Data Master)OSで動作し、PortainerアプリまたはコマンドラインからDockerをサポートしています。RcloneView自体はWindows、macOS、Linux向けのデスクトップアプリで、Dockerイメージではないため、NAS上では動作しません。NAS上で動くのは素のrcloneです。コンテナでrcloneのリモートコントロールデーモンを起動してRcloneViewから接続すれば、Backblaze B2、Google Drive、S3へのバックアップはNAS上で実行され、使い慣れた2ペインのGUIから管理できます。

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## NASでクラウドバックアップを実行する理由

クラウドバックアップをワークステーションではなくNAS上で直接実行することには、いくつかの利点があります。

- **転送はNAS上で実行** — ジョブが始まると、NAS上のrcloneがデータを読み取ってアップロードします。コンピューターはコマンドを送り、進捗を表示します。
- **NASデータへのLAN速度アクセス** — アップロード前にネットワーク経由でファイルをPCに引き込む必要がありません。NASは自身のディスクから直接読み取ります。
- **リモートはNASに保存** — 接続中に追加したクラウドリモートは、NAS上のrclone設定に保存されます。
- **ワークステーションのリソースを消費しない** — 大容量転送のCPUと帯域幅のコストをNASにオフロードします。

コンピューター側に残るのはRcloneView自体だけです。ジョブを管理するGUIであり、スケジュールされたジョブを開始するのもRcloneViewなので、常時稼働しているコンピューターで起動したままにしておきます。

## ASUSTOR NASの互換性

Dockerでrcloneを実行するには、次の条件を満たすASUSTORモデルが必要です。

- **Intelベース**(x86_64)プロセッサ: AS31、AS32、AS33、AS52、AS54、AS61、AS62、AS63、AS64、AS65、AS67、Lockerstor、Lockerstor Pro、Flashstorシリーズ。
- **ARMベース**プロセッサ: DrivestorおよびDrivestor Proシリーズ(AS11、AS33のARM版) — お使いのモデルでDockerがサポートされているか確認してください。
- App Centralからインストールした**ADM 4.0以降**とDocker(Portainer)。
- **最低2GBのRAM**を推奨(大容量の同時転送には4GB以上)。
- NASを管理するためのRcloneViewを実行する**Windows、macOS、またはLinuxのコンピューター**。

## Docker経由でASUSTOR上にrcloneを実行する

RcloneViewはWindows、macOS、Linux向けのデスクトップアプリです。Dockerイメージとしては配布されていないため、NAS上で動かすコンテナは素のrcloneで、お使いのコンピューターのRcloneViewがそこに接続します。

### ステップ1 — App CentralからDockerをインストール

1. ADM Webインターフェースで**App Central**を開きます。
2. **Portainer**(利用可能であればDocker-CE)を検索します。
3. Portainerアプリをインストールして起動します。

### ステップ2 — rcloneコンテナをデプロイする

Portainerで新しいコンテナを作成するか、SSHを使ってコマンドラインから、rclone公式イメージ `rclone/rclone` をリモートコントロールモードで起動するようにデプロイします。

```bash
docker run -d \
  --name rclone-rcd \
  -p 5572:5572 \
  -v /volume1/Docker/rclone/config:/config/rclone \
  -v /volume1:/data/volume1 \
  --restart unless-stopped \
  rclone/rclone:latest \
  rcd --rc-user=<user> --rc-pass=<pass> --rc-addr=0.0.0.0:5572
```

主なボリュームマッピング:

- `/volume1/Docker/rclone/config` — rcloneのリモート設定を永続的に保存します。
- `/volume1` — バックアップ操作のために、メインのNASボリュームを `/data/volume1` としてrcloneに公開します。

強力なパスワードを使い、ポート5572はローカルネットワークからのみ到達できるようにしてください。

### ステップ3 — RcloneViewをNASに接続する

お使いのコンピューターでRcloneViewを開き、**Settings > Rclone Connections > New Connection** に進みます。表示名、リモートアドレスとして `http://your-nas-ip:5572`、そして上のコマンドのユーザー名とパスワードを入力します。**Test Connection** を押し、保存して接続します。

<img src="/support/images/en/blog/new-remote.png" alt="RcloneView new remote setup while connected to an ASUSTOR NAS" class="img-large img-center" />

## クラウドリモートの接続

RcloneViewがNASに接続された状態で、クラウドストレージプロバイダーを追加します。

### NASバックアップの一般的な構成

- **Backblaze B2** — 月額$6/TBで大容量NASバックアップに費用対効果が高い。
- **Wasabi** — 送信データ転送料なしの定額S3互換ストレージ。
- **Google Drive** — 重要なフォルダをNASとDrive間で同期。
- **Amazon S3** — 柔軟なストレージクラスを備えたエンタープライズグレードの耐久性。
- **SFTP** — リモートサーバーまたは2台目のNASにバックアップ。

各リモートはNAS上のrclone設定に保存されます。S3互換サービスに必要なのはAPIキーだけです。Google DriveやOneDriveなどのOAuthプロバイダーは、NASにログイン用のブラウザがないため、[ブラウザなしで外部RcloneにGoogle Driveを追加する](https://rcloneview.com/support/howto/remote-storage-connection-settings/ec2-google-drive-connection)に従ってトークンを追加してください。

## 自動バックアップのスケジュール設定

NAS上でrcloneを動かすと、バックアップそのものがデータのすぐそばのNASで実行されます。設定方法は次の通りです。

### バックアップジョブの作成

1. RcloneViewの2ペインエクスプローラーを開きます。
2. 左ペインを、rcloneコンテナから見たNASフォルダ(例: `/data/volume1/Photos`)に設定します。
3. 右ペインをクラウドリモート(例: `backblaze-b2:nas-backup/photos/`)に設定します。
4. NASフォルダをクラウドにミラーリングするには**同期**、削除を反映せずに新しいファイルのみ追加するには**コピー**を選択します。
5. 操作を名前付きジョブとして保存します。

<img src="/support/images/en/howto/rcloneview-basic/job-run-click.png" alt="Run a backup job on ASUSTOR NAS with RcloneView" class="img-large img-center" />

### ジョブのスケジュール設定

ジョブを自動実行するように設定します(ジョブのスケジュールはPLUS機能で、スケジュールされたジョブはRcloneView自身が開始するため、システムトレイなどでアプリを起動したままにしておきます)。

- **毎日午前2時** — NASのパフォーマンスへの影響を避けるため、利用の少ない時間帯にバックアップを実行します。
- **週次フル同期** — 帯域幅の需要が最も低い週末に包括的な同期を行います。
- **オンデマンド** — 大きな変更を加える前に手動でバックアップをトリガーします。

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="Schedule automated cloud backups on ASUSTOR NAS" class="img-large img-center" />

## クラウドストレージのマウント

マウントはRcloneViewが動作しているコンピューター上で機能します。内蔵rcloneを使う場合、Mount Managerはリモートをそのコンピューターのローカルドライブまたはフォルダとしてマウントします。これは次のような場合に便利です。

- 手動でダウンロードすることなく**アーカイブされたファイルへのアクセス**。
- Media streamingマウントタイプでクラウドストレージから**メディアをストリーミング**。
- デスクトップアプリで**クラウドファイルを直接開く**。

このガイドでは、NASアプリ向けにクラウドストレージをNASのファイルシステムへマウントする方法は扱いません。

## 転送の監視

バックアップジョブが実行されている間、RcloneViewの転送監視はリアルタイムの進捗状況を表示します。

- 現在転送中のファイル
- 転送速度と完了予定時刻(ETA)
- エラーと再試行
- 完了したファイル数

<img src="/support/images/en/tutorials/wasabi-real-time-monitoring-transferring.png" alt="Monitor NAS cloud backup progress in RcloneView" class="img-large img-center" />

ジョブ履歴を確認して、スケジュールされたバックアップが正常に完了したことを確認してください。ジョブが失敗した場合(ネットワーク障害、認証情報の期限切れなど)、RcloneViewはトラブルシューティング用にエラーを記録します。

## ASUSTOR NASバックアップのベストプラクティス

- **最も重要なデータから始める** — 写真、ドキュメント、データベースを最初に。メディアライブラリはその後で構いません。
- 業務時間中はインターネット接続の飽和を避けるために**帯域幅制限を使用**する: ジョブオプションで `--bwlimit 10M` を設定します。
- ランサムウェアや誤った上書きから保護するために、クラウドストレージで**バージョニングを有効化**します。
- **rclone設定をバックアップ** — NAS上の `/volume1/Docker/rclone/config` フォルダにはクラウドの認証情報が含まれています。これを別の場所にコピーしてください。
- **ディスクの健全性を監視** — バックアップが実行される前にNASディスクが故障してしまっては、クラウドバックアップも役に立ちません。ADMのStorage Managerアラートを使用してください。

## はじめに

1. ASUSTOR App Centralから**Portainerをインストール**します。
2. 上記のボリュームマッピングで**rcloneコンテナをデプロイ**します(`rclone rcd` を実行する `rclone/rclone`)。
3. お使いのコンピューターのRcloneViewからSettings > Rclone Connectionsで**NASに接続**します。
4. Backblaze B2、S3、Google Drive、またはサポートされている任意のプロバイダーなど**クラウドリモートを追加**します。
5. 最も重要なNAS共有のために**バックアップジョブを作成しスケジュール設定**します。
6. **毎週ジョブ履歴を確認**して、すべてが順調に実行されていることを確認します。

ASUSTOR NASはすでにRAIDでデータをローカルに保護しています。NAS上でrcloneを動かし、RcloneViewをコントロールパネルとして使えば、転送をNAS自身で実行する真のオフサイト保護が加わります。

---

**関連ガイド:**

- [クラウドとNASの架け橋: Synologyへのバックアップ](https://rcloneview.com/support/blog/cloud-to-synology-nas-with-rcloneview)
- [RcloneViewをTrueNASで使う](https://rcloneview.com/support/blog/rcloneview-truenas-cloud-backup)
- [毎日のクラウドバックアップを自動化する](https://rcloneview.com/support/blog/automate-daily-cloud-backups-with-rcloneview)

<CloudSupportGrid />
