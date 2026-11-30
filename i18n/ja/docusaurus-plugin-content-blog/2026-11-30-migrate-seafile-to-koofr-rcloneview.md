---
slug: migrate-seafile-to-koofr-rcloneview
title: "SeafileからKoofrへの移行 — RcloneViewでファイルを転送する"
authors:
  - robin
description: "RcloneViewでSeafileサーバーのライブラリをKoofrへ移動しましょう。両方のリモートを接続し、Dry Runでプレビューし、クラウド間でコピーして、Folder Compareで検証します。"
keywords:
  - seafile koofr 移行
  - seafile koofr 転送
  - seafile ファイル 移動
  - seafile 移行ツール
  - koofr 移行
  - セルフホストからクラウドへの移行
  - クラウド間転送
  - rcloneview seafile
  - rcloneview koofr
  - rclone gui seafile
tags:
  - RcloneView
  - seafile
  - koofr
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# SeafileからKoofrへの移行 — RcloneViewでファイルを転送する

> プレビュー、監視、検証ができるジョブでSeafileのライブラリをKoofrにコピーし、セルフホストのSeafileサーバーを1つのウィンドウから引退させましょう。

Seafileを自分で運用すれば管理権を握れますが、サーバーのパッチ適用、ディスクの監視、バックアップのテストも自分で行う必要があります。多くの小規模チームは、Koofrのようなホスティング型サービスのほうが合理的になる時期を迎えます。Seafileには他のクラウドへのエクスポート機能が組み込まれていないため、通常はすべてをワークステーションにダウンロードしてから再アップロードします。RcloneViewは両方のサービスに同時に接続し、rcloneを通じてファイルをコピーするため、移行は1つのクラウド間ジョブとして実行されます。

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## SeafileとKoofrをリモートとして接続する

Remoteタブを開き、**New Remote**をクリックします。Seafileを選択し、サーバーアドレスとアカウントの認証情報を入力します。次に、Koofrのアカウント情報でKoofrを追加します。RcloneViewにはrcloneバイナリが組み込まれているため、rcloneを別途インストールする必要はありません。

Explorerパネルを2つ並べて開き、左にSeafile、右にKoofrを表示します。各Seafileライブラリは最上位フォルダーとして表示されます。開始前にライブラリを右クリックして**Get Size**を選び、合計サイズをKoofrアカウントの空き容量と比較してください。

<img src="/support/images/en/blog/new-remote.png" alt="RcloneViewでSeafileとKoofrのリモートを追加する" class="img-large img-center" />

## コピージョブを計画し、Dry Runでプレビューする

移行には**Copy**ジョブを使用します。Koofrにファイルを追加するだけで、そこにあるものは何も削除しません。削除も含めてKoofrがSeafileを正確にミラーリングする必要がある場合のみ、**Sync**を選んでください。

Job Managerで、Seafileライブラリをソース、Koofrフォルダーを宛先に設定します。チームが空のフォルダー構造をテンプレートとして使っている場合は、**Create empty directories**をオンにします。Step 3のフィルターを使えば、新しいアカウントに不要なファイルが入りません。`.git/`のようなカスタムルールはリポジトリフォルダーをスキップし、**Max file age**は古いアーカイブを残しておきます。

実際の転送の前に**Dry Run**を実行してください。十数個のSeafileライブラリに400 GBが分散しているエンジニアリングコンサルティング会社を考えてみましょう。Dry Runはジョブがコピーするすべてのファイルを一覧表示するため、チームは何時間もの転送を始める前にフォルダー構成を確認できます。

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="RcloneViewでSeafileからKoofrへのクラウド間コピー" class="img-large img-center" />

## 転送を実行し、進捗を追跡する

ジョブを開始し、Transferringタブで進捗、速度、ファイル数を確認します。ライブラリごとに1つのジョブを作成してください。1回の実行でエラーが発生しても、そのライブラリだけを再実行し、他はそのままにしておけます。Job Historyは各実行のステータス、合計サイズ、ファイル数を記録するため、チームと共有できる移行ログになります。

<img src="/support/images/en/tutorials/wasabi-real-time-monitoring-transferring.png" alt="RcloneViewでSeafileからKoofrへの転送を監視する" class="img-large img-center" />

## Seafileを停止する前にFolder Compareで検証する

サーバーを廃止する前に、片側にSeafileライブラリ、もう片側にKoofrフォルダーを置いて**Compare**を開きます。左側のみのファイルと差異のあるファイルでフィルタリングして届いていないものを見つけ、**Copy right**で不足分を埋めます。移行中もSeafileで作業が続いていた場合は、Copyジョブを再実行してください。新規または変更されたファイルだけが転送されます。

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="RcloneViewで移行後にSeafileとKoofrのフォルダーを比較する" class="img-large img-center" />

## はじめに

1. [rcloneview.com](https://rcloneview.com/src/download.html)から**RcloneViewをダウンロード**します。
2. SeafileサーバーとKoofrアカウントをリモートとして追加します。
3. Seafileライブラリごとに1つのCopyジョブを作成し、それぞれDry Runで確認します。
4. ジョブを実行し、Seafileを停止する前にFolder Compareで結果を確認します。

コピー、比較、同期はすべてFREEライセンスに含まれているため、サーバーをオフラインにする前に移行全体を実行して検証できます。

---

**関連ガイド：**

- [Seafileストレージの管理 — RcloneViewでファイルを同期・バックアップする](https://rcloneview.com/support/blog/manage-seafile-cloud-sync-backup-rcloneview)
- [Koofrストレージの管理 — RcloneViewでファイルを同期・バックアップする](https://rcloneview.com/support/blog/manage-koofr-cloud-sync-backup-rcloneview)
- [BoxからKoofrへの移行 — RcloneViewでファイルを転送する](https://rcloneview.com/support/blog/migrate-box-to-koofr-rcloneview)

<CloudSupportGrid />
