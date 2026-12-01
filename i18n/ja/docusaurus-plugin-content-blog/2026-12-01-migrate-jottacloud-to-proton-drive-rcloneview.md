---
slug: migrate-jottacloud-to-proton-drive-rcloneview
title: "JottacloudからProton Driveへ移行 — RcloneViewでファイルを転送する"
authors:
  - jay
description: "RcloneViewでJottacloudからProton Driveへ移行します。両方のリモートを接続し、Dry Runでプレビューし、クラウド間でコピーして、Folder Compareですべてのフォルダを検証します。"
keywords:
  - Jottacloud Proton Drive 移行
  - Jottacloud Proton Drive 転送
  - Jottacloud Proton Drive 移行方法
  - RcloneView Proton Drive
  - RcloneView Jottacloud
  - クラウド間移行
  - Jottacloud ファイル 移動
  - プライバシー クラウドストレージ 移行
  - rclone GUI Proton Drive
tags:
  - RcloneView
  - jottacloud
  - proton-drive
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# JottacloudからProton Driveへ移行 — RcloneViewでファイルを転送する

> JottacloudのアーカイブをクラウドからクラウドへProton Driveに移動します。コピー前にプレビューし、コピー後はフォルダごとに確認します。

Proton Driveへの集約を決めたJottacloudユーザーの多くは、すべてをノートPCにダウンロードしてから再アップロードしています。これは時間がかかり、最初のネットワーク障害で止まってしまう方法です。RcloneViewはJottacloudとProton Driveを並べて接続し、その間で直接転送を実行するため、1つのウィンドウから移行を計画、プレビュー、検証できます。RcloneViewは、Windows、macOS、Linuxで、1つのウィンドウから90以上のプロバイダーをマウントし同期できます。

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## JottacloudとProton Driveをリモートとして接続する

**Remote**タブを開き、**New Remote**をクリックしてまずJottacloudを追加し、アカウントの案内に従います。次にProton Driveを追加します。Protonのメールアドレスとパスワードを使用し、アカウントで2要素認証が有効な場合は任意で2FAコードを入力します。Proton Driveのサポートにはrclone v1.69以降が必要です。RcloneViewに同梱されているembedded rcloneはこの条件を満たしており、フッターでバージョンを確認できます。

> **Proton Driveに関する注意:** Proton Drive用のrcloneバックエンドは実験的(experimental)な機能です。Protonがサービスを更新すると動作しなくなったり挙動が変わったりする可能性があるため、重要なファイルは別のコピーを保管し、転送結果を(たとえばCompareで)確認してから利用してください。

<img src="/support/images/en/blog/new-remote.png" alt="Adding Jottacloud and Proton Drive remotes in RcloneView" class="img-large img-center" />

両方のリモートを保存したら、2つのExplorerパネルで開きます。Jottacloudの最上位フォルダで**Get Size**を使って移動するデータ量を確認し、Proton Driveに`Jottacloud-Import`のような移行先フォルダを作成して、移行したコンテンツを既存のものと分けておきましょう。

## Dry Runで移行をプレビューする

Homeタブで**Sync**をクリックします。Step 1でJottacloudのフォルダをソース、Proton Driveのフォルダを移行先に選び、`jotta-to-proton-photos`のような分かりやすいジョブ名を付けます。方向は一方向(「Modifying destination only」)のままにして、Jottacloudを予備のコピーとしてそのまま残しましょう。

本番の実行前に**Dry Run**を使います。何も変更せずに、コピーされるファイルと移行先で削除されるファイルを一覧表示します。写真とスキャン文書300 GBの家族アーカイブなら、予期しないフォルダや除外しすぎるフィルターにここで気づけます。

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="Cloud-to-cloud transfer from Jottacloud to Proton Drive in RcloneView" class="img-large img-center" />

## 調整して転送を実行する

Step 2(Advanced Settings)では、エラーや速度低下が見られる場合、ファイル転送数とequality checker数を下げることを検討してください。RcloneViewは低速なバックエンドに対してequality checkerを4以下にすることを推奨しています。一時的なエラーでジョブが終了しないよう、**Retry the entire operation if it fails this many times**はデフォルトの3のままにしておきます。Step 3では`.tmp`ファイルのような不要なファイルを除外したり、サイズでファイルを制限したりできます。

ジョブを実行し、**Transferring**タブで進行状況を確認します。大きなライブラリは、最上位フォルダごとに1つずつ複数のジョブに分けると、それぞれが完了した時点で個別に確認できるため管理しやすくなります。

<img src="/support/images/en/tutorials/wasabi-real-time-monitoring-transferring.png" alt="Monitoring Jottacloud to Proton Drive transfer progress in RcloneView" class="img-large img-center" />

## Folder CompareとJob Historyで検証する

各ジョブの後、左にJottacloudのフォルダ、右にProton Driveのフォルダを置いて**Compare**を開きます。左側のみのファイルと差異のあるファイルで絞り込んで届いていないものを見つけ、**Copy right**で不足分を埋めます。**Job History**はすべての実行のステータス、サイズ、ファイル数を記録するため、移行の記録として使えます。

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Comparing Jottacloud and Proton Drive folders after migration in RcloneView" class="img-large img-center" />

## はじめに

1. [rcloneview.com](https://rcloneview.com/src/download.html)から**RcloneViewをダウンロード**します。
2. **New Remote**でJottacloudとProton Driveをリモートとして追加します。
3. 最上位フォルダごとに一方向のSyncジョブを作成し、**Dry Run**でプレビューします。
4. ジョブを実行し、**Folder Compare**と**Job History**で結果を確認します。

1フォルダずつ移行し、すべての比較結果が問題なしになるまでJottacloudはそのまま残しておきましょう。

---

**関連ガイド:**

- [RcloneViewでProton Driveのファイル管理とクラウド同期](https://rcloneview.com/support/blog/manage-proton-drive-cloud-sync-rcloneview)
- [pCloudからProton Driveへ移行 — RcloneViewでファイルを転送する](https://rcloneview.com/support/blog/migrate-pcloud-to-proton-drive-rcloneview)
- [Jottacloudの同期エラーを修正 — RcloneViewでトラブルシューティング](https://rcloneview.com/support/blog/fix-jottacloud-sync-errors-rcloneview)

<CloudSupportGrid />
