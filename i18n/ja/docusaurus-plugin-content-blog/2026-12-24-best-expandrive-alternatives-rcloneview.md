---
slug: best-expandrive-alternatives-rcloneview
title: "クラウドストレージのマウントと同期に使える ExpanDrive の代替 — S3、B2、Google Drive を 1 つのアプリで"
authors:
  - alex
description: "クラウドストレージのマウントと同期に使える ExpanDrive の代替：対応プラットフォームと機能範囲を比べ、RcloneView で S3、B2、Drive をマウント、比較、同期します。"
keywords:
  - クラウドストレージのマウントと同期に使える ExpanDrive の代替
  - ExpanDrive 代替
  - ExpanDrive と RcloneView の比較
  - S3 バケットをドライブとしてマウント
  - Backblaze B2 デスクトップクライアント
  - S3 と B2 のバケットを比較
  - Linux 向けクラウドドライブアプリ
  - rclone GUI
  - S3 を Backblaze B2 に同期
tags:
  - RcloneView
  - comparison
  - mount
  - amazon-s3
  - backblaze-b2
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# クラウドストレージのマウントと同期に使える ExpanDrive の代替 — S3、B2、Google Drive を 1 つのアプリで

:::tip[クイックアンサー]

- マウントしたクラウドドライブで用が足りるなら、ExpanDrive を使い続けましょう。個人利用は無料で、macOS、Windows、Linux で動作します。
- 2 つのバケットの違いを確認し、足りないファイルだけをコピーし、一方向の同期ジョブも実行したいなら、RcloneView を選びましょう。90 以上のストレージサービスに対応しています。
- RcloneView では、マウント、一方向の同期、基本の Folder Compare は無料です。Multi-Window (PLUS) と Job Scheduling (PLUS) は必要に応じて使えます。

:::

ビルド成果物は Amazon S3 に、2 つ目のコピーは Backblaze B2 に、共有ドキュメントは Google Drive に置いているとします。ドライブとしてマウントすれば、1 つのバケットは快適に開けます。しかし、どのファイルがもう一方のバケットに届いていないかは教えてくれません。開発者がほかのツールを探し始めるのは、たいていこのときです。この記事では選択肢を比較したうえで、その確認作業を最初から最後まで行います。

<!-- truncate -->

## ひと目でわかる比較

他社製品に関する情報はすべて 2026 年 6 月時点のものです。

| | 対応 OS | 主な役割 | 無料での利用 |
|---|---|---|---|
| **ExpanDrive** | macOS、Windows、Linux | クラウドストレージをドライブとしてマウント、一部の同期機能 | 個人利用は無料 |
| **RcloneView** | Windows、macOS、Linux | マウント、一方向の同期、Folder Compare、ファイルエクスプローラー | FREE ライセンス、広告なし。一部の機能は PLUS が必要 |
| **Mountain Duck** | macOS、Windows | マウント専用 | メジャーバージョンごとの有料ライセンス |
| **CloudMounter** | macOS、Windows | マウント専用 | 機能制限のある無料版 |
| **RaiDrive** | Windows 中心、macOS アプリなし | マウント専用 | 広告付きの無料プラン、ドライブは最大 8 台 |

個人ユーザーにとって ExpanDrive と RcloneView の価格に大きな差はないため、価格は乗り換える理由になりません。Linux で作業するなら、macOS と Windows が対象の Mountain Duck と CloudMounter は候補から外れます。最初の 2 行を分けるのは、マウントの前後で行う作業です。

## ExpanDrive が優れている点

- **無料の個人向けプラン。** 個人利用でマウントしたドライブだけが必要なら、すでに手元にそろっています。
- **用途を絞ったツール。** マウントしたドライブを中心に作られ、マルチスレッドの転送エンジンを備えています。RcloneView はパネル、ジョブ、設定が多く、使いこなすにはまず覚える必要があります。

マウント専用ツールにもそれぞれの強みがあります。CloudMounter はクライアント側の AES-256 暗号化を提供し、Mountain Duck は Cyberduck ファミリーのプロトコル対応を受け継いでいます。

## RcloneView が向いている場面

RcloneView は、オープンソースの rclone エンジンを基に作られたデスクトップアプリです。想定する状況はこうです。あるデータエンジニアが S3 に `reports` バケットを、B2 にそのコピーを持っていて、コピーが完全かどうかを知る必要があります。

### ステップ 1 — S3、B2、Google Drive を追加する

1. **Remote** タブで **New Remote** をクリックし、`s3` を検索します。プロバイダーに **AWS** を選び、**Access Key ID**、**Secret Access Key**、バケットの **region** を入力します。`s3-reports` という名前で保存します。
2. もう一度 **New Remote** をクリックし、**Backblaze B2** を選択します。**account** に Application Key ID、**key** に Application Key を入力します。`b2-reports` という名前で保存します。
3. 同じ方法で **Google Drive** を追加し、開いたブラウザーウィンドウでサインインします。

これで **Remote Manager** に 3 つのリモートがすべて表示されるはずです。項目ごとの説明：[S3](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3)、[Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)。

### ステップ 2 — 毎日開くバケットをマウントする

1. **Remote** タブで **Mount Manager** をクリックし、続けて **New mount** をクリックします。
2. `s3-reports` を選択し、**Browse** でバケットを選びます。
3. 種類に **Standard** を選び、**Mount location** を設定します。Windows ではドライブ文字、macOS と Linux ではフォルダーです。
4. 本番用のバケットでは **Read only** をオンにして、手元のコンピューターからマウント経由で変更できないようにします。
5. **Save and mount** をクリックします。

これで行に **Mounted** と表示され、ファイルマネージャーでバケットが開くはずです。

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Windows 版 RcloneView の Mount Manager。Google Drive:/Music が M: に、Home NAS:/Family Photos が P: にマウントされ、どちらも状態は Mounted、方式は WinFsp" class="img-large img-center" />

*Google Drive と NAS のリモートを使い、Windows で撮影した画面です。macOS と Linux では、**Mount point** 列にドライブ文字ではなくフォルダーが表示されます。*

Linux でマウントするには FUSE が必要です（fuse3 を推奨）。

### ステップ 3 — 2 つのバケットを比較する

1. 左の Explorer ペインで `s3-reports`、右のペインで `b2-reports` を開き、両方で同じフォルダーに移動します。
2. **Home** タブで **Compare** をクリックします。

これで **Comparison Completed** と、**Left Only**、**Right Only**、**Different Files**、**Identical Files** の 4 つの件数が表示されるはずです。

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="RcloneView の Comparison Completed の概要。Left Only 10 ファイル、Right Only 0 ファイル、Different Files 0 ファイル、Identical Files 27 ファイル" class="img-large img-center" />

*このステップと次のステップのスクリーンショットは、Google Drive と MEGA を比較したものです。2 つのバケットでも画面は同じです。*

既定では、ファイルは名前とサイズで照合されます。**Use hashes for comparison** は代わりにコンテンツのハッシュを比較しますが、両方のサービスが同じ種類のハッシュを提供する場合に限られます。S3 が提供するのは MD5、B2 が提供するのは SHA1 なので（[rclone の概要](https://rclone.org/overview/)、2026 年 12 月時点）、この組み合わせではサイズによる比較を使いましょう。

### ステップ 4 — 足りないファイルだけをコピーする

1. 概要を閉じます。左側にしかないファイルには緑色の矢印が付いています。
2. **Display** の横にある **Show left-only files** アイコンをクリックし、それ以外をすべて非表示にします。
3. Ctrl + クリックまたは Shift + クリックでファイルを選択し、**Copy →** をクリックします。

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="左に Google Drive、右に MEGA を表示した RcloneView の Compare ウィンドウ。3 つの Music ファイルと最後の夏の写真は左側にしかないため、緑色の矢印が付いている" class="img-large img-center" />

これで、コピーしたファイルが同一として表示されるはずです。ボタンとアイコンについては [フォルダーの内容を比較する](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents) で説明しています。

<RvCta title="2 つ目のバケットに足りないものを見つける" subtitle="RcloneView はバケットをマウントして並べて比較し、届いていないファイルだけをコピーできるようにします。" bullets={["S3、Backblaze B2、Google Drive をまとめて", "FREE ライセンスで使える Folder Compare", "Multi-Window でウィンドウを分離 (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

### ステップ 5 — 繰り返し使えるジョブにする

1. **Home** タブで **Sync** をクリックします。ソースに S3 のフォルダー、宛先に B2 のフォルダーを選び、方向は **Modifying destination only** のままにします。
2. **Dry run** をクリックして一覧を読みます。一方向の同期は、ソースにないファイルを宛先から削除します。B2 に残しておきたい場合は、**Sync** ではなく **Copy** を使いましょう。
3. プレビューの内容が正しければ **Run** をクリックするか、後で使えるようにジョブを保存します。

これで **Transfer** タブにジョブが表示されるはずです。保存したジョブを毎晩実行するには、Job Scheduling (PLUS — 14 日間の無料トライアルに含まれます) を使います。その時刻に RcloneView が起動している必要があります。

ステージングと本番を分けておくには、**Home** タブで **New Window** をクリックします。Multi-Window (PLUS) ではウィンドウごとに独立した状態が保たれ、EC2 サーバーなど別のマシンで動く rclone にウィンドウを接続することもできます（[ガイド](https://rcloneview.com/support/howto/rcloneview-advanced/multi-window)）。

## ExpanDrive から乗り換える

- **接続：** 各アカウントをリモートとして追加し直します。S3 と B2 のキーを用意しておきましょう。Google Drive はブラウザーでの再サインインが必要です。
- **ドライブ：** 同じドライブ文字やフォルダーを RcloneView に割り当てる前に、ExpanDrive のアップロードを完了させ、ドライブを切断します。
- **スクリプト内のパス：** 以前と同じ **Mount location** を設定するか、古いパスを指すスクリプトを更新します。
- **試用：** 両方のアプリをインストールしたままにできます。バケットを 1 つ移して 1 週間使ってみてから、残りを移しましょう。

## ExpanDrive が合う場合 / RcloneView が合う場合

**ExpanDrive が合う場合：**

- 個人利用でマウントしたドライブが欲しく、比較やジョブのツールは必要ない。
- 使っているサービスがすべて対応リストにあり、今の構成で問題なく動いている。

**RcloneView が合う場合：**

- クラウド間でデータを移動し、届いたことを確認する必要がある。
- あまり一般的でないストレージを使っていて、1 つのアプリで扱いたい。RcloneView は、多数の S3 互換サービスを含む 90 以上のサービスに接続できます。
- Windows、macOS、Linux で、rclone を土台にした同じアプリを使いたい。

## FAQ

**S3 と B2 への書き込みも含めて、RcloneView は無料ですか？** はい。読み取り、書き込み、マウント、一方向の同期は FREE ライセンスで使えます。

**マウントは同期ジョブの代わりになりますか？** いいえ。マウントは、クラウドに置かれたままのファイルを表示します。同期やコピーのジョブは、別の場所に 2 つ目のコピーを作ります。

**画面のないサーバーで実行できますか？** いいえ。RcloneView はデスクトップアプリです。サーバーでは rclone を実行し、手元のコンピューターの RcloneView から接続してください。

## 無料の機能と PLUS が必要な機能

- リモート、Explorer、手動マウント：無料。
- Folder Compare とその結果からのコピー：無料。
- Dry run 付きの一方向の Sync ジョブと Copy ジョブ：無料。
- Job Scheduling：PLUS。
- Multi-Window：PLUS。

PLUS の機能は 14 日間の無料トライアルに含まれます。[料金](https://rcloneview.com/src/pricing.html) をご覧ください。

## 次のステップ

2 つのバケットが一致したら、その状態を保ちましょう。[同期ジョブを作成する](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) では、S3 から B2 へのジョブをフィルターと転送設定付きで保存する方法を紹介しています。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料。

**出典：** [ExpanDrive](https://www.expandrive.com) · [Mountain Duck](https://mountainduck.io) · [CloudMounter](https://cloudmounter.net) · [RaiDrive の料金](https://www.raidrive.com/pricing) · [rclone の概要：ハッシュ](https://rclone.org/overview/)

---

**関連ガイド：**

- [フォルダーの内容を比較する](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [クラウドストレージをローカルドライブとしてマウントする](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [研究データを S3 または Backblaze B2 にバックアップし、チェックサムで検証する](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview)
- [Copy vs Sync vs Move：クラウドファイルの操作を解説](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)

<CloudSupportGrid />
