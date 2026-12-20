---
slug: back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview
title: "研究データをS3またはBackblaze B2にオフサイトバックアップし、チェックサムで全ファイルを検証する — コマンドライン不要"
authors:
  - alex
description: "RcloneViewで研究データをAmazon S3またはBackblaze B2にオフサイトバックアップし、Enable checksumとハッシュベースのFolder Compareで全ファイルをチェックサム検証します。"
keywords:
  - 研究データをS3またはBackblaze B2にオフサイトバックアップしチェックサムで全ファイルを検証
  - 研究データのオフサイトバックアップ
  - チェックサムでバックアップを検証
  - 研究室データのAmazon S3バックアップ
  - Backblaze B2で研究データをバックアップ
  - MD5 SHA1チェックサムでクラウドバックアップを検証
  - 研究データの3-2-1ルール
  - フォルダー比較でハッシュを使う
  - rcloneチェックサムGUI
  - RcloneView研究データ
tags:
  - RcloneView
  - backup
  - amazon-s3
  - backblaze-b2
  - university
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 研究データをS3またはBackblaze B2にオフサイトバックアップし、チェックサムで全ファイルを検証する — コマンドライン不要

:::tip[クイックアンサー]

- **Enable checksum**をオンにしたCopyジョブでデータフォルダーをS3またはB2のバケットにコピーし、**Use hashes for comparison**をオンにして**Compare**を実行し、すべてのファイルがハッシュで一致することを確認します。
- 4ステップ、ターミナル不要。用意するもの：バケットとアクセスキー、ローカルディスクまたはSFTPで接続できる研究室サーバー上のデータ、RcloneView 1.7以降。
- Copyジョブ、Enable checksum、ハッシュを使うFolder Compare、Dry Run、Job Historyは無料です。毎晩の実行はJob Scheduling（PLUS）、上書きされたバージョンの保持はKeep old versions（PLUS）を使います。

:::

研究室の装置出力、解析スクリプト、来年の論文の基になるデータセットが、1台のワークステーションまたは研究室サーバーにあります。2つの大学のデータ管理ガイドは同じ助言をしています。2種類のストレージに3つのコピーを置き、そのうち1つはオフサイトに置くことです（[Indiana University](https://rdc.iu.edu/faqs/storage-compute-analysis/best-practices-for-backing-up-research-data/)、[University of Cambridge](https://data.cam.ac.uk/data-management-guide/looking-after-your-data)）。Indiana Universityは、データを復元できるか定期的にテストするよう付け加えています。この記事では、オフサイトのコピーと「本当に全部あるか」の確認を作ります。

<!-- truncate -->

## 始める前に

- **ストレージの承認。** オフサイトの保存先は、データのセキュリティ区分に合い、所属機関が承認したサービスである必要があります。機密データをアップロードする前に、研究データ担当部署やITセキュリティに確認してください。この記事はS3やB2についていかなるコンプライアンス上の主張もしません。
- **バケットとキー。** Amazon S3：Access Key ID、Secret Access Key、バケットのリージョン（[AWSキーガイド](https://rcloneview.com/support/howto/cloud-storage-setting/aws-account-info)）。Backblaze B2：Application Key IDとApplication Key（[B2ガイド](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)）。
- **ソース。** ワークステーション上のフォルダー、外付けドライブ、または**SFTP**で接続する研究室サーバー（[SFTPガイド](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)）。
- Windows、macOS、Linux上の**RcloneView 1.7以降**。ジョブの再試行とDry RunからのRunは1.7から動作します。
- **時間。** セットアップは約15分。大きなデータセットの最初のアップロードには数時間から数日かかることがあり、その後のハッシュ確認ではすべてのファイルを再度読み込みます。

## チェックサムには両側で同じハッシュが必要な理由

チェックサム確認は、両端が**同じ種類**のハッシュを報告できる場合にのみ機能します。rcloneのドキュメントには、2つのストレージ間でチェックサムを検証するには「they must support a common hash type」とあります（[rclone overview](https://rclone.org/overview/)）。2026年12月時点で、その表は次のとおりです：

| ストレージ | rcloneが読めるハッシュ |
|---|---|
| ローカルディスク | すべての種類 |
| SFTPサーバー | MD5、SHA-1（サーバーが許可する場合） |
| Amazon S3 | MD5 |
| Backblaze B2 | SHA-1 |
| SMB共有 | なし |

ローカルディスクまたはSFTPとS3はMD5を共有し、ローカルディスクまたはSFTPとB2はSHA-1を共有します。SMB共有にはハッシュがないため、SMBからのハッシュ比較では何も証明できません。代わりに研究室サーバーからSFTPで、またはローカルディスクからコピーしてください。大きなファイルについては、rcloneはアップロード時にハッシュを追加メタデータとして保存します。S3では`X-Amz-Meta-Md5chksum`（[rclone S3](https://rclone.org/s3/)）、B2では`large_file_sha1`（[rclone B2](https://rclone.org/b2/)）です。別のツールでアップロードされたオブジェクトにはこれがないことがあるため、検証に使うのと同じツールでバックアップしてください。

## ステップ1 — バケットをリモートとして追加する

1. **+ New Remote**をクリックします。
2. **Provider**タブで**Amazon S3**（または**Backblaze B2**）を選びます。
3. **Options**タブでキー（S3ではリージョンも）を入力し、リモート名を`lab-offsite`などにして**Save**をクリックします。
4. データが研究室サーバーにある場合は、同じ方法で**SFTP**リモートとして追加します。

これでExplorerのペインに`lab-offsite`が表示され、バケットが一覧に出ます。その中に`lab-backup/2026`のようなフォルダーを作成します。

## ステップ2 — Enable checksumをオンにしたCopyジョブを作る

1. 左のペインでデータフォルダー、右のペインで`lab-backup/2026`を開きます。
2. **Home**タブの**Copy**をクリックします。Copyはバケット内のものを何も削除しません。
3. **Configure Storage：** ジョブ名を`lab-offsite-copy`にします（英字、数字、`-`、`_`のみ）。
4. **Advanced Settings：** **Enable checksum**にチェックを入れます。rcloneは更新日時とサイズの代わりに、ハッシュとサイズでファイルを比較します。**Retry the entire operation if it fails this many times**は既定値の3のままにします。

<img src="/support/images/en/howto/rcloneview-basic/sync-advanced-settings-details.png" alt="RcloneViewジョブのAdvanced Settingsステップ：転送数、Enable checksumオプション、再試行回数" class="img-large img-center" />

5. **Filtering Settings：** オフサイトに不要な一時データ、たとえば`tmp/`フォルダーを除外します。すべてバックアップするなら空のままにします（[Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)）。
6. **Save to Jobs**をクリックします。

これで**Job Manager**に`lab-offsite-copy`が表示されます。

## ステップ3 — Dry runしてから実行する

1. **Job Manager**でジョブを選び、**Dry run**をクリックします。ファイル数とサイズがデータフォルダーと一致するか確認します。
2. プレビューで**Run**をクリックし、実際のコピーを開始します。

これで**Transfer**タブに進捗、速度、ファイル数が表示されます。完了するまでコンピューターをスリープさせないでください。

## ステップ4 — ハッシュ比較ですべてのファイルを検証する

コピーが終わったら、ジョブとは独立して確認します：

1. 左にデータフォルダー、右に`lab-backup/2026`を開いたままにします。
2. **Use hashes for comparison**をオンにして**Home**タブの**Compare**をクリックし、サイズではなくハッシュでファイルを比較します（[Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)）。
3. **Comparison Completed**の概要を読みます。

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Windows上のRcloneViewのComparison Completed概要：Left Only 10、Right Only 0、Different 0、Identical 27" class="img-large img-center" />

目指す結果は**Left Only 0**と**Different 0**で、すべてのファイルが同一として数えられることです。上の例では10ファイルが左側にしかないため、まだ宛先に届いていません。

4. 左のみ、または異なるファイルがあれば、**Show left-only files**と**Show different files**をクリックして一覧を表示し、ジョブを再実行します。

## うまくいったか確認する

1. **Job Manager**を開き、`lab-offsite-copy`の横の**History**アイコンをクリックします。
2. 最新の実行が**Completed**になっているはずです。詳細を開くと**Changed Items**に各ファイルがTransferredとして並び、Failedの行があればそれが調べるべきファイルです（[Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)）。
3. ジョブをもう一度実行します。何も変わっていなければ、転送されるファイルは0です。

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-02.png" alt="RcloneViewのバックアップジョブのJob historyウィンドウ：Manualの実行1件がcompleted、0 B、0 filesと表示され、日付フィルターボタンがある" class="img-large img-center" />

4. 復元テストを行います：バケットのサブフォルダーを1つ空のローカルフォルダーにコピーし、いくつかのファイルを開いてみます。

<RvCta title="ハッシュで確認する研究データのオフサイトバックアップ" subtitle="研究室データをS3またはBackblaze B2にコピーし、rcloneコマンドを書かずにハッシュベースのFolder Compareですべてのファイルを確認します。" bullets={["Enable checksumはすべてのジョブで無料", "サイズだけでなくハッシュで比較", "Job Scheduling（PLUS）で毎晩実行"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## さらに進める

Runを押すのを覚えていなければならないバックアップは、忙しい学期には後回しになりがちです。**Job Scheduling**（PLUS — 14日間の無料トライアルに含まれます）は、ジョブダイアログのステップ4から`lab-offsite-copy`を毎晩実行し、**Simulate**で次回の実行時刻を表示します。バケットに名前変更や整理を反映させるために一方向のSyncに切り替える場合は、**Keep old versions**（PLUS）をオンにしてください。上書きまたは削除されるファイルはタイムスタンプ付きのバックアップフォルダーに移され、**Versions to keep**で古いものが整理されます。各実行後に無人でハッシュ確認をしたい場合は、**Batch Jobs**（PLUS、7日間トライアル）のワークフローでCopy Folderステップと**Check**ステップをつなげられます。Checkはファイルが異なると失敗します。

## うまくいかないとき

| 症状 | 原因 | 対処 |
|---|---|---|
| コピー後のCompareでファイルが異なると表示される | コピー中にソースが変わった、または両側に共通のハッシュ種類がない | ジョブを再実行してから再度比較。SMBではなくSFTPかローカルディスクからコピー |
| ハッシュ比較は動くが何も証明できない | ソースがSMB共有（ハッシュなし） | 研究室サーバーをSFTPとして追加するか、ローカルディスクからコピー |
| バケットの一覧表示や書き込みでアクセス拒否 | キーにそのバケットの権限がない、またはリージョンが違う | キーの権限かリージョンを直してリモートを編集（[S3アクセスエラー](https://rcloneview.com/support/blog/fix-s3-access-denied-permission-errors-rcloneview)） |
| Job Historyに**Errored**と表示される | 長いアップロード中のネットワーク切断 | ジョブは実行全体を最大3回再試行する。再実行すれば不足分のファイルだけが送られる |
| Changed Itemsで一部のファイルが**Failed** | ソース側の権限、または読めないファイル | アカウントがソースでそのファイルを読めるか確認し、ジョブを再実行（[B2エラー](https://rcloneview.com/support/blog/fix-backblaze-b2-sync-errors-rcloneview)） |

## FAQ

**Enable checksumはバックアップを遅くしますか？** すべてのファイルのハッシュを読み込んで比較するため、大きなデータセットでは確認フェーズがサイズのみの実行より長くかかると考えてください。

**ハッシュが一致すれば完全性が保証されますか？** 両側が共通のハッシュ種類を持つ場合、確認時点でバケットのコピーがそのハッシュでソースと一致することを確認できます。復元テストや所属機関の保存規定の代わりにはなりません。

**代わりにOneDriveを使えますか？** 所属機関がOneDriveを承認していれば、同じ手順が使えます。比較を当てにする前に、rcloneのoverview表で両側に共通のハッシュ種類があるか確認してください。

## 無料の機能とPLUSが必要な機能

- 手動で実行するCopyとSyncジョブ、Enable checksumを含む：無料
- Use hashes for comparisonを使うFolder Compare：無料
- Dry RunとChanged Items付きのJob History：無料
- Job SchedulingとKeep old versions：PLUS
- Batch Jobs（Checkステップを含む）：PLUS、7日間トライアルあり

PLUS機能は14日間の無料トライアルに含まれます。[価格](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

最初のハッシュ比較で問題がなければ、オフサイトのコピーが最新に保たれるようジョブをスケジュールします。[Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)でスケジューラーの使い方を説明しています。

**[RcloneViewをダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linuxで無料。

**出典：** [rclone overview（ハッシュの種類）](https://rclone.org/overview/) · [rclone Amazon S3バックエンド](https://rclone.org/s3/) · [rclone Backblaze B2バックエンド](https://rclone.org/b2/)

---

**関連ガイド：**

- [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [AWS S3とS3互換ストレージ](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3)
- [自宅での3-2-1バックアップ：NASとクラウド1つ](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [RcloneViewでクラウド同期のチェックサム不一致エラーを解決する](https://rcloneview.com/support/blog/fix-cloud-sync-checksum-mismatch-rcloneview)
- [RcloneViewのCheckとCompare機能でクラウドファイルの完全性を検証する](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)

<CloudSupportGrid />
