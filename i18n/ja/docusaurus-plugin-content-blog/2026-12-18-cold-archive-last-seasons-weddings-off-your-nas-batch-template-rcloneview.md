---
slug: cold-archive-last-seasons-weddings-off-your-nas-batch-template-rcloneview
title: "Cold archive テンプレートで前シーズンのウェディングを NAS からコールドストレージへ移す — まずプレビュー、それから移動"
authors:
  - tayson
description: "RcloneView の Cold archive バッチテンプレート、Dry Run のプレビュー、無料の確認手順で、前シーズンのウェディングを Synology NAS から Backblaze B2 または Wasabi へ移します。"
keywords:
  - Cold archive テンプレートで前シーズンのウェディングを NAS からコールドストレージへ移す
  - NAS の古いウェディング写真をクラウドにアーカイブ
  - Cold archive バッチテンプレート RcloneView
  - Synology から Backblaze B2 へ古い RAW ファイルを移動
  - 古いウェディングフォルダを Wasabi へ移動
  - ウェディングフォトグラファー NAS の空き容量確保
  - rclone move N 日より古いファイル GUI
  - 古いファイルを移動するバッチジョブテンプレート
  - NAS から削除する前にアーカイブを確認
tags:
  - RcloneView
  - photography
  - synology
  - backblaze-b2
  - wasabi
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Cold archive テンプレートで前シーズンのウェディングを NAS からコールドストレージへ移す — まずプレビュー、それから移動

:::tip[簡単な答え]

- Batch Job（PLUS）で **Cold archive (move old files only)** テンプレートを読み込み、ステップの移動元を NAS の前シーズンのフォルダに、移動先を Backblaze B2 または Wasabi のバケットに設定し、**Dry Run** でプレビューしてから **Run** します。
- 6 ステップで、ターミナルは不要です。NAS のログイン情報、バケットのキー、シーズンフォルダのパスを用意してください。
- Batch Jobs とそのテンプレートは PLUS です（FREE では 7 日間の体験版）。NAS とバケットの接続、Copy ジョブの Dry Run、Folder Compare、Job History は無料なので、同じアーカイブを手作業でも行えます。

:::

シーズンの納品が終わり、ギャラリーはオンラインに公開され、NAS には記念日アルバムの依頼まで連絡がないであろうカップルの RAW データがぎっしり詰まっています。前シーズンを NAS から出して自分で管理するバケットへ移したい。ただし、まだそこに届いていないファイルを失うわけにはいきません。

<!-- truncate -->

## 新機能

RcloneView 1.7 では、Windows、macOS、Linux の Batch Jobs（PLUS — FREE ライセンスでは 7 日間の体験版）にテンプレートが追加されました。その一つ **Cold archive (move old files only)** は、カードに「Automatically move files older than N days to cheaper storage」と説明されており、1 ステップとして読み込まれます。Batch Jobs は 1.7 で Beta を卒業しました。体験版が終了しても、保存したバッチジョブは残りますがロックされます。

## 始める前に

- NAS と同じネットワーク上のデスクトップコンピューターにある **RcloneView 1.7 以降**。RcloneView はネットワーク経由で NAS に接続する GUI アプリで、NAS にはインストールしません。
- NAS 上の**シーズンフォルダ**。例：`photo/Weddings/2025`。アーカイブの境界をはっきりさせるため、シーズンごとにフォルダを分けておきましょう。
- Backblaze B2 または Wasabi の**バケット**とキー：B2 の **Application Key ID** と **Application Key**（[Backblaze：アプリキーの作成](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)）、または Wasabi のアクセスキーとシークレットキー（[Wasabi：アクセスキーの作成](https://docs.wasabi.com/docs/creating-a-new-access-key)）。
- **日付の確認。** RcloneView でシーズンフォルダの **Modified** 列を確認してください。期間ルールはこの日付でファイルを判断します。取り込みツールがコピーした日をファイルに記録していると、ファイルは新しく見えます。
- **保管条件。** RAW ファイルをどれだけ保管するかはクライアントとの契約で決まります。この記事はファイルを移動するだけで、何を削除するかは決めません。

## ステップ 1 — NAS を接続する

1. **General** 設定で **Auto-detect Synology NAS** がオンになっていることを確認します。NAS が名前と IP とともに検出リストに表示されます。
2. NAS を選び、接続方法を選択します：**WebDAV**（デフォルト）、**SMB**、**FTP**、**SFTP**。
3. URL とポート（WebDAV）またはホストとポート、そして DSM の **Username** と **Password** を入力します。リモート名を例えば `StudioNAS` に変更して保存します。

これで Explorer ペインで `StudioNAS` を開くと NAS の共有フォルダが表示されるはずです。すべての方法は [RcloneView と Synology NAS の連携](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer) に載っています。

## ステップ 2 — Backblaze B2 または Wasabi を接続する

1. **Remote** タブで **+ New Remote** をクリックします。
2. **B2：** **Search Provider** に `b2` と入力し、**Backblaze B2** を選択して、`B2Archive` などの **Remote name** を入力し、Key ID を **account** に、Application Key を **key** に貼り付けてから **Add Remote** をクリックします。
3. **Wasabi：** `wasabi` を検索して **S3** を選び、**provider** を Wasabi に設定し、**Access Key ID**、**Secret Access Key**、バケットのリージョンの **endpoint** を入力して、リモート名を `WasabiArchive` にして保存します。

これで **Remote Manager** にリモートが表示され、バケットがフォルダとして開けるはずです。各フィールドの画面：[Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) と [AWS S3 と S3 互換ストレージ](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3)。

## ステップ 3 — Cold archive テンプレートを読み込む

1. **Home** タブで **Job Manager** メニュー（▾）を開き、**Add Batch Job** を選びます。
2. 左側の **Templates** パネルで **Search templates...** に `cold` と入力するか、カテゴリで絞り込みます。
3. **Cold archive (move old files only)** をクリックします。カードには「1 steps」と表示されます。

これで、ステップ行に 1 つのステップがあり、その後に **Add step** と **Schedule** が続く Batch Job エディターが表示されるはずです。

<img src="/support/images/en/captures/windows/batch-jobs-win-dark-01.png" alt="Windows の RcloneView Batch Job エディター。Templates パネルに Drop folder to Upload and cleanup、Safe Sync、Cleanup history、Cold archive (move old files only)、Multi-cloud dual backup、Media server automation が並び、Source と Destination フィールドを持つ Copy Folder ステップが表示されている" class="img-large img-center" />

スクリーンショットには別のジョブ（Copy Folder ステップ）が読み込まれています。**Cold archive** カードはリストの 4 番目です。

## ステップ 4 — ステップを前シーズンに向ける

1. **Job name** を入力します。例：`weddings-2025-archive`。
2. ステップの **Basic** タブで、**Source** の下の **Select** をクリックし、`StudioNAS` とパス `photo/Weddings/2025` を選びます。
3. **Destination** の下の **Select** をクリックし、`B2Archive`（または `WasabiArchive`）と `wedding-archive/2025` などのパスを選びます。
4. 下部の **Expected rclone CLI Preview** までスクロールしてコマンドを読みます。テンプレートが適用する期間ルールを含め、このステップが実行する rclone コマンドです。「これより古いファイルのみ」を指定する rclone のオプションは `--min-age` です（[rclone フィルタリング](https://rclone.org/filtering/)）。表示された期間が希望と違う場合は、先に進む前にステップで調整してください。

これで、プレビュー行に移動元、移動先、期間ルールがまとめて表示されるはずです。

## ステップ 5 — Dry Run でプレビューする

1. エディターのツールバーで **Dry Run** をクリックします。
2. リストを読みます。前シーズンのファイルだけが含まれ、今シーズンの作業は一つも含まれていないはずです。

まだ何も移動していません。リストが間違っている場合は、ステップを修正し（失敗したときを参照）、もう一度 **Dry Run** を実行してください。

## ステップ 6 — 移動を実行する

1. **Save** をクリックしてから **Run** をクリックします。アップロード中に作業を続けるには **Run in background** を選び、**Transfer** タブで進行を確認します。
2. ステップが完了するまでステップの進行状況を見守ります。

rclone の move は各ファイルをコピーし、コピーにエラーがなかった場合にのみ元のファイルを削除します（[rclone move](https://rclone.org/commands/rclone_move/)）。失敗したファイルは NAS に残ります。**Retry Failed Steps** で再送できます。

<RvCta title="終わったシーズンを一つのバッチでアーカイブ" subtitle="RcloneView は Cold archive テンプレートを読み込み、実際の rclone コマンドを表示し、NAS からファイルが出る前にすべてのファイルをプレビューできます。" bullets={["Cold archive テンプレート (PLUS)", "ファイルを移動する前に Dry Run", "Backblaze B2、Wasabi、Synology NAS"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## うまくいったか確認する

1. `B2Archive:wedding-archive/2025` を開きます。カップルごとのフォルダがあるはずです。
2. 撮影当日にカードを外付けドライブにも取り込んでいる場合は、左にそのドライブの 2025 フォルダ、右にアーカイブを開き、**Home** タブで **Compare** をクリックします。**Show left-only files** は、ドライブにあってバケットに届かなかったファイルを一覧表示します。何もなければアーカイブは完全です。Folder Compare は無料です。[フォルダ内容の比較](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents) を参照してください。
3. NAS に戻ると、`photo/Weddings/2025` には期間ルールで残ったものだけがあります。空のフォルダは残ることがあります。`--delete-empty-src-dirs` が設定されていない限り、rclone の move は空フォルダを残します（[rclone move](https://rclone.org/commands/rclone_move/)）。

## さらに進む

**Save as Template** をクリックすると、次のシーズンに年だけ変えて **My Templates** からこのバッチを再利用できます。バッチ自体にアーカイブを検証させるには、**Add step** をクリックし、**Operation** を **Check** に設定して、外付けドライブのシーズンフォルダとアーカイブフォルダを比較します。1.7 以降、Check ステップはファイルが異なると失敗します（[rclone check](https://rclone.org/commands/rclone_check/) はサイズとハッシュを比較し、どちらの側も変更しません）。

## PLUS がない場合は無料のジョブで

1. **Home** タブで **Copy** をクリックします。移動元 `StudioNAS:photo/Weddings/2025`、移動先 `B2Archive:wedding-archive/2025`、**Job Name** を入力し、**Save to Jobs** を押します。
2. **Job Manager** で **Dry run** をクリックし、リストを確認してからプレビューで **Run** を押します。
3. NAS フォルダとアーカイブの間で **Compare** を実行します。左側だけにあるファイルがなくなったら、NAS のシーズンフォルダを自分で削除します。

Copy ジョブ、Dry Run、Folder Compare、Job History は無料です。各フィールドは [Sync ジョブの作成](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) で説明しています。

## 失敗したとき

| 症状 | 原因 | 対処 |
|---|---|---|
| **Dry Run** にファイルが一つも出ない | ファイルの Modified 日付が期間ルールより新しい | **Modified** 列を確認し、ステップの期間を調整するか、無料の Copy してから Compare の方法を使う |
| **Dry Run** に今シーズンのフォルダが出る | 移動元の **Path** が上位すぎる（例：`photo/Weddings`） | パスをシーズンフォルダそのものに設定する |
| NAS リモートで **Sign-in failed** | DSM のパスワードが変更されたか、入力ミス | **Edit Remote** をクリックしてパスワードを修正し、**Retry** |
| B2 のステップが開始直後に失敗する | アプリケーションキーにそのバケットへのアクセス権がない | バケットへのアクセス権を持つキーを作成してリモートを編集する。[Backblaze B2 のアップロードエラーを修正](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview) を参照 |
| バッチがライセンスダイアログを開く | 7 日間の Batch Jobs 体験版が終了した | PLUS を有効にして保存済みのバッチのロックを解除するか、上の無料の方法を使う |

## FAQ

**アップロードが失敗したら、テンプレートはファイルを削除しますか？** いいえ。コピーに失敗したファイルは移動元に残り、正常にコピーされたファイルだけが NAS から削除されます。

## 無料でできることと PLUS が必要なこと

- NAS の追加（自動検出）と B2 または Wasabi バケットの追加：無料
- Copy ジョブ、Dry Run、Folder Compare、Job History：無料
- **Cold archive** テンプレート、**Save as Template**、Check ステップを含む Batch Jobs：PLUS（FREE では 7 日間の体験版。PLUS は初回インストール時の 14 日間の無料体験版にも含まれます）

[価格](https://rcloneview.com/src/pricing.html) をご覧ください。

## 次のステップ

前シーズンをアーカイブしたら、今シーズンは初日からオフサイトのコピーを持ちましょう。[自宅での 3-2-1 バックアップ：NAS とクラウド一つ](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview) で夜間ジョブを設定します。舞台裏の動画をスマホで撮っていますか？ RcloneView Mobile は 68 のクラウドを無料で閲覧・転送でき、PLUS でストリーミング、同期、写真バックアップ、空き容量の確保が加わります（[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)；[できること](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)）。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料。

**出典：** [rclone move](https://rclone.org/commands/rclone_move/) · [rclone フィルタリング](https://rclone.org/filtering/) · [rclone check](https://rclone.org/commands/rclone_check/) · [Backblaze：アプリキーの作成](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) · [Wasabi：アクセスキーの作成](https://docs.wasabi.com/docs/creating-a-new-access-key)

---

**関連ガイド：**

- [RcloneView と Synology NAS の連携](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [RcloneView の Check と Compare 機能でクラウドファイルの整合性を検証](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)
- [自宅での 3-2-1 バックアップ：デスクトップから設定する NAS とクラウド一つ](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [ウェディングフォトグラファーのためのクラウドストレージ — RcloneView でバックアップと納品](https://rcloneview.com/support/blog/cloud-storage-wedding-photography-rcloneview)

<CloudSupportGrid />
