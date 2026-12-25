---
slug: rcloneview-wizard-first-cloud-backup-in-minutes
title: "初心者のための rclone：Wizard で数分、はじめてのクラウドバックアップ — RcloneView でステップごとに"
authors:
  - jay
description: "初心者のための rclone：RcloneView の Wizard で Google Drive や OneDrive を接続し、コピー内容をプレビューして、ターミナルなしではじめてのクラウドバックアップを実行します。"
keywords:
  - 初心者のための rclone：Wizard で数分、はじめてのクラウドバックアップ
  - 初心者のための rclone
  - はじめてのクラウドバックアップ
  - 初心者向け rclone GUI
  - コマンドラインなしで rclone
  - ドキュメントフォルダー Google Drive バックアップ
  - PC を OneDrive にバックアップ
  - rclone セットアップ ウィザード
  - RcloneView Wizard
  - rclone dry run プレビュー
tags:
  - RcloneView
  - backup
  - rclone
  - guide
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 初心者のための rclone：Wizard で数分、はじめてのクラウドバックアップ — RcloneView でステップごとに

:::tip[クイックアンサー]

- **Home** タブで **Wizard** を開き、**Backup** を選び、ブラウザーで Google Drive または OneDrive にサインインして、フォルダーとコピー先を選び、プレビューを読んで実行します。
- ターミナル不要の 6 ステップです。クラウドアカウントのパスワードと、バックアップするフォルダーを 1 つ用意してください。rclone は RcloneView に含まれているので、ほかにインストールするものはありません。
- Wizard、プレビュー、繰り返しの実行は無料です。スケジュールに従ったバックアップの実行は Job Scheduling（PLUS）です。

:::

書類は 1 台のパソコンにしかなく、rclone なら数十種類のクラウドにコピーできると読みました。そしてマニュアルを開きました。ある Linux ユーザーは 2026 年 6 月、[rclone フォーラムの投稿](https://forum.rclone.org/t/make-rclone-more-user-friendly-with-a-little-effort/53911)で、2 回失敗してようやく rclone を動かせたと書いています。このガイドでは、まず実際のフォルダーを 1 つバックアップし、細かいオプションは後回しにします。

<!-- truncate -->

## 新機能

Wizard は、空のアプリから作業の完了まで案内するガイド付きセットアップです。Windows、macOS、Linux 版の RcloneView 1.5 以降にあり、アプリを初めて起動すると自動で開きます。インタラクティブなデモは 1.6 で追加されました。1.7 以降では、保存したジョブを Dry run のプレビューから直接開始することもできます。

選べる作業は 6 つです：**Mount**、**Secure Your Cloud (Crypt)**、**Backup**、**Sync**、**Compare**、**Browse**。このガイドでは、一方向のコピーである **Backup** を使います。元のファイルはそのまま残り、コピー先のものは何も削除されません。

## 始める前に

- [ダウンロードページ](https://rcloneview.com/src/download.html)から入手した RcloneView 1.7 以降。
- 十分な空き容量のある Google Drive または OneDrive のアカウント。
- バックアップするフォルダーを 1 つ。小さく始めましょう。例：`Documents/Taxes`。
- コピーを置く別の場所。ドキュメントフォルダーがすでに OneDrive と同期されているなら、このバックアップは Google Drive に送ってください。

Wizard の最初の画面には「takes about 3 minutes」とあります。これはセットアップの時間です。アップロードの時間はフォルダーと回線によって変わります。

## ステップ 1 — Wizard を開いて Backup を選ぶ

1. RcloneView を起動します。Wizard が開いていなければ、**Home** タブの **Wizard** をクリックします。
2. 「What would you like to do?」の下で **Backup** をクリックします。
3. **Next** をクリックします。

<img src="/support/images/en/captures/windows/wizard-win-dark-01.png" alt="Wizard の Welcome to RcloneView 画面。Mount、Secure Your Cloud (Crypt)、Backup、Sync、Compare、Browse の 6 つの作業と、Demo チップ、All demos ボタンがある" class="img-large img-center" />

**Select Cloud Provider** が表示されます。Backup カードの **Demo** チップをクリックすると、[この作業のデモ](https://rcloneview.com/demo/backup-demo)がブラウザーで開きます。

## ステップ 2 — バックアップを置くクラウドを選ぶ

1. **Google Drive** または **Microsoft OneDrive** をクリックするか、**Search Provider** に名前を入力します。
2. **Next** をクリックします。
3. 接続に `my-google-drive` のような短い名前を付けます。RcloneView のどの画面でも、クラウドはこの名前で表示されます。rclone ではこうした接続を「リモート」と呼びます。

<img src="/support/images/en/captures/windows/wizard-win-dark-02.png" alt="Wizard の Select Cloud Provider ステップ。検索ボックス、カテゴリタブ、Google Drive、Microsoft OneDrive、Dropbox などのプロバイダーカード、Skip remote setup リンクがある" class="img-large img-center" />

クラウドをすでに接続してある場合は、代わりに **Skip remote setup** をクリックしてステップ 4 に進みます。

## ステップ 3 — サインインして Wizard に確認させる

1. 先に進みます。ブラウザーで Google または Microsoft のサインインページが開きます。
2. バックアップを置くアカウントでサインインし、アクセスを許可します。
3. RcloneView に戻ります。Wizard が接続をテストします。

接続、認証、最上位フォルダーの一覧取得のチェックがすべて通ったことが表示されます。パスワードは RcloneView ではなく、プロバイダー自身のページに入力します。詳しくは：[自動ログイン（OneDrive、Box ...）](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)。

## ステップ 4 — コピー元とコピー先を選ぶ

1. **コピー元：** ローカルディスクを選び、バックアップするフォルダーを開きます。例：`Documents/Taxes`。
2. **Next** をクリックします。
3. **コピー先：** 先ほど接続したクラウドを選びます。
4. コピーを入れるフォルダーを開くか、そこで新しく作成します。例：`Backup/Taxes`。
5. **Next** をクリックします。

パソコンがコピー元、クラウドがコピー先になっているはずです。ここは二度確認してください。逆になっていると、コピーが反対方向に実行されます。

コピー元ごとに別のコピー先フォルダーを使ってください。rclone はフォルダー自体ではなく[コピー元フォルダーの中身](https://rclone.org/commands/rclone_copy/)をコピーするため、2 つのバックアップを同じ場所に送ると混ざってしまいます。

次の画面には、ファイルサイズ、経過期間、フォルダーの深さのフィルターがあります。既定のままにして **Next** をクリックします。

## ステップ 5 — プレビューを読む

ここで Wizard が実際に dry run を行います。コピーする内容を一覧表示するだけで、まだ何もパソコンから出ていません。次の 3 点を確認してください：

- **コピーするファイル。** 予想したおおよその数と合っていますか？
- **削除するファイル。** Backup なら 0 のはずです。
- **名前。** 見覚えのあるファイルですか？それとも違うフォルダーですか？

おかしい点があれば **Back** で戻ってフォルダーを直します。実行中のプレビューをキャンセルすることもできます。

## ステップ 6 — バックアップを実行する

1. **Execute** をクリックします。
2. メインウィンドウ下部の **Transfer** タブで進行状況を確認します。

ファイルが届くたびに数が増えていくのが見えます。Wizard は設定内容を **Job Manager** にジョブとして保存しているので、このフォルダーについて同じ画面をもう一度たどる必要はありません。

## うまくいったか確認する

1. エクスプローラーペインで **+** から新しいタブを開き、クラウドを選びます。
2. `Backup/Taxes` に移動します。もう一方のペインでコピー元のフォルダーを開きます。
3. フッターを比べます。ファイル数と合計サイズが一致するはずです。フッターは 1 階層分だけなので、サブフォルダーは両方のペインで右クリック > **Get Size** で確認してください。
4. クラウドのフォルダーでファイルを 1 つ右クリックし、**Download** を選んで開いてみます。

コピー先にもともと別のファイルがあった場合、数は多くなります。Backup はそれらに手を付けません。

<RvCta title="はじめてのバックアップを今日終わらせる" subtitle="RcloneView の Wizard がクラウドを接続し、コピーされる内容を表示し、繰り返し実行できるジョブとしてバックアップを保存します。" bullets={["Google Drive と OneDrive にブラウザーでサインイン", "コピーする前にプレビュー", "Windows、macOS、Linux で無料"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## さらに進める

### 来週もう一度実行する

1. **Home** タブで **Job Manager** をクリックし、ジョブを選びます。
2. **Dry run** をクリックして概要を読みます。
3. プレビューの **Run** をクリックすると、そのジョブがそのまま始まります。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Sync ダイアログの Dry run 概要。7 MB will be transferred、0 files, 0 dirs will be deleted、10/10 files will be transferred と表示され、See details、Cancel、Run がある" class="img-large img-center" />

スクリーンショットは、別のクラウドを使った Sync ダイアログでの同じ概要です。変更のないファイルはスキップされるので、再実行では新しいファイルと編集したファイルだけがコピーされます。詳しくは[ジョブの実行と管理](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)をご覧ください。

### 自動で実行する

Job Scheduling（PLUS — 14 日間の無料トライアルに含まれます）が代わりにジョブを実行します：

1. **Job Manager** でジョブを選び、**Edit Job** をクリックします。
2. **Step 4: Scheduling** に進み、**Simple** モードで毎日または毎週の実行を設定します。
3. **Simulate** をクリックして次回以降の実行時刻を確認し、**Save** をクリックします。

**Upcoming Schedule** に次の実行が表示されます。その時刻に RcloneView が起動している必要があります：[ジョブのスケジュールと自動実行](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)をご覧ください。

**Edit Job** の **Advanced Settings** には **Keep old versions**（PLUS）もあります。ファイルを編集すると、次のバックアップでクラウド上の古いコピーが置き換えられます。これをオンにすると、古いコピーは先に日付付きのフォルダーへ移されます。

## うまくいかないとき

| 症状 | 原因 | 対処 |
|---|---|---|
| サインインは終わったのに接続チェックが失敗する | 別のアカウントでサインインしたか、アクセスを許可しなかった | **Back** で戻り、正しいアカウントでもう一度サインインする |
| Wizard が接続名を受け付けない | 同じ名前のリモートがすでにある | 新しい名前を入力するか、**Skip remote setup** で既存のリモートを使う |
| Mac で Documents、Desktop、Downloads が空に見える | macOS が RcloneView にそれらのフォルダーへのアクセスを許可していない | [Mac でローカルフォルダーが表示されない](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac)に従い、RcloneView を再起動する |
| Google Drive が遅い、または 403 エラーで失敗する | リモートが、多くの人が共有する rclone の共有クライアント ID を使っている | あとで **Edit Remote** に自分の ID を追加する：[自分の Google Drive クライアント ID を使う](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) |
| プレビューの件数が予想よりずっと多い | コピー元が 1 つ上のフォルダーになっている | **Back** で戻り、正しいフォルダーを開く |

Google Drive を使い続けるなら、クライアント ID の行は重要です。rclone の作者は [2026 年 11 月の投稿](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)で、Google が 2027 年 4 月 1 日から共有クライアント ID を大幅にレート制限すると伝えています。

## よくある質問

**rclone にも独自の GUI があるのでは？** あります。[`rclone gui`](https://rclone.org/gui/) コマンドはブラウザーで Web ページを開き、使っている間はターミナルウィンドウを開いたままにします。RcloneView は rclone をベースにした独立したデスクトップアプリで、この Wizard と保存したジョブを自身のウィンドウで使えます。

**Backup と Sync のどちらを選ぶべきですか？** Backup です。Sync はコピー先をコピー元と一致させるため、コピー先のファイルの削除も行います。[Copy、Sync、Move の違い](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)をご覧ください。

**Wizard で、起動時に開くクラウドドライブも作れますか？** はい。代わりに **Mount** を選びます。マウントは無料で、そのステップにある **Auto mount**（PLUS）スイッチをオンにすると、RcloneView の起動時にドライブが再接続されます。

## 無料の機能と PLUS が必要な機能

- 6 つの作業とデモを含む Wizard：無料。
- Dry run と、プレビューからの **Run**：無料。
- 手動で開始する保存済みジョブと Job History：無料。
- Job Scheduling、Keep old versions、Auto mount：PLUS。

PLUS 機能は 14 日間の無料トライアルに含まれます。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

クラウドにフォルダーが 1 つでき、それを繰り返せるジョブもあります。次のフォルダーは Wizard で追加するか、ジョブウィンドウで設定してください：[同期ジョブの作成](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料。

**出典：** [rclone copy](https://rclone.org/commands/rclone_copy/) · [rclone gui](https://rclone.org/gui/) · [rclone フォーラム：rclone をもっと使いやすく](https://forum.rclone.org/t/make-rclone-more-user-friendly-with-a-little-effort/53911) · [rclone フォーラム：Google Drive ユーザーは対応が必要](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**関連ガイド：**

- [同期ジョブの作成](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [ジョブのスケジュールと自動実行](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [Copy、Sync、Move の違い：ファイルを削除するのはどれ？（クラウドバックアップの基本）](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)
- [自宅での 3-2-1 バックアップ：デスクトップから設定する NAS とクラウド 1 つ](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [rclone 用に自分の Google Drive クライアント ID を作成 — ステップごとに（2026）](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)

<CloudSupportGrid />
