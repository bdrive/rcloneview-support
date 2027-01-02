---
slug: archive-finished-video-projects-free-up-editing-drive-rcloneview
title: "編集用ドライブがいっぱい？完了した動画プロジェクトをクラウドに保管し、抜けがないか確認する"
authors:
  - jay
description: "RcloneViewで完了した動画プロジェクトをBackblaze B2やGoogle Driveに保管し、両側を比較してから、クリップを失わずに編集用ドライブを空けましょう。"
keywords:
  - 編集用ドライブがいっぱい？完了した動画プロジェクトをクラウドに保管し、抜けがないか確認する
  - 動画プロジェクト クラウド 保管
  - 編集用ドライブ 容量不足
  - プロジェクト終了後の撮影素材の扱い
  - 完了したPremiere Proプロジェクトの保管
  - Backblaze B2 動画アーカイブ
  - Google Drive 撮影素材 アーカイブ
  - 素材を削除する前のバックアップ確認
  - ローカルフォルダーとクラウドの比較
  - 編集用SSDの空き容量を増やす
tags:
  - RcloneView
  - video-production
  - archive
  - backblaze-b2
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 編集用ドライブがいっぱい？完了した動画プロジェクトをクラウドに保管し、抜けがないか確認する

:::tip[クイックアンサー]

- 完了したプロジェクトのフォルダーをBackblaze B2またはGoogle Driveにコピーし、左側だけのファイルや異なるファイルがなくなるまでFolder Compareを実行し、クリップを1つ試してから、最後にローカルフォルダーを削除します。
- 6ステップで、ターミナルは不要です。プロジェクトフォルダーと、クラウドのログイン情報またはB2のキーを用意してください。
- Copy、Dry Run、Folder Compareは無料です。時刻を決めて夜間にアップロードする機能はJob Scheduling (PLUS)です。

:::

動画は公開済みで、クライアントの承認も下りたのに、次の編集に必要なSSDには400 GBの4K素材が残ったままです。捨てたくはありません。削除したクリップに限って、3月になって誰かに頼まれるからです。そのときになって、フォルダーの半分がアップロードされていなかったと知るのも避けたいところです。

<!-- truncate -->

## 始める前に

- 編集用コンピューターに**RcloneView 1.7以降**（Windows、macOS、またはデスクトップ環境のあるLinux）。
- **完了したプロジェクト。** フォルダーへの書き出しや保存が続いていない状態にします。
- **次のいずれかのクラウドの空き容量**（他社に関する情報は2027年1月時点）:

| | Backblaze B2 | Google Drive |
|---|---|---|
| 必要なもの | バケット、Application Key ID、Application Key（[Backblaze](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)） | 十分な空き容量のあるGoogleアカウント |
| 知っておきたいこと | バケットとキーは自分で管理します | 1ユーザーが24時間以内にアップロードできるのは750 GBまで、1ファイルは最大5 TBです（[Google](https://support.google.com/a/answer/172541)） |
| 向いている用途 | めったに開かない長期保管 | クライアントや共同編集者と共有するプロジェクト |

そのため、たまった素材が3 TBあると、回線の速さに関係なくGoogle Driveの1日のアップロード枠を4回分使い切ります。

## ステップ1 — プロジェクト全体を1つのフォルダーにまとめる

比較すれば、フォルダーが届いたことは証明できます。しかし、音楽トラックがずっと**Downloads**にあったことまでは教えてくれません。

1. 編集ソフトでプロジェクトを開き、プロジェクトフォルダーの外に保存されたメディア（音楽、ロゴ、ナレーション、ストック映像、LUT）を探します。それらをフォルダー内にコピーし、リンクし直します。
2. プロキシ、レンダリングプレビュー、キャッシュファイルなど、編集ソフトが再作成できるものを削除します。カメラの元データ、プロジェクトファイル、最終書き出しは残します。
3. 編集ソフトを閉じ、後で検索できる名前をフォルダーに付けます:

```text
E:\Projects\2026-11_lisbon-travel-vlog\
  01_footage\
  02_audio\
  03_graphics\
  04_project-files\
  05_final-export\
```

これで、メディアの欠落なしに開けるフォルダーが1つできているはずです。アップロード前の整理はステップ4で効いてきます。フォルダーに残っているものは、すべてクラウドにもなければならないからです。

## ステップ2 — クラウドを接続する

1. **Remote**タブで**New Remote**をクリックします。
2. **Backblaze B2:** **Backblaze B2**を選び、`ProjectArchive`のような**Remote name**を入力し、Key IDを**account**に、Application Keyを**key**に入れて、**Add Remote**をクリックします。入力画面は[Backblaze B2ガイド](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)で確認できます。
3. **Google Drive:** **Google Drive**を選び、ブラウザーが開いたらサインインします。rcloneの共有client IDに関する警告が表示されたら、数TBのアップロードを始める前に[自分のclient IDを作成](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)してください。

これで、Explorerペインでリモートを開けるはずです。

## ステップ3 — プレビューしてからプロジェクトをコピーする

**Sync**や移動ではなく、**Copy**を使います。Syncは削除も反映するため、後でローカルフォルダーを空にして再び同期すると、保管先も空になってしまいます。

1. 左ペインでプロジェクトフォルダーを開きます。右ペインでは保管先を開きます。例: `ProjectArchive:my-videos/2026-11_lisbon-travel-vlog`。まだなければ、右クリックメニューの**New Folder**を使います。
2. **Home**タブで**Copy**をクリックします。**Configure Storage**で、**Source**が編集用ドライブ、**Destination**がクラウドのフォルダーになっていることを確認します。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="RcloneViewのSyncウィンドウのConfigure Storage画面。Source、Destination、Add Destinationと、同期により宛先フォルダーの既存データが削除される可能性があるというオレンジ色の警告が表示されている" class="img-large img-center" />

*これは2つのクラウド間の**Sync**ウィンドウです。保管作業中にこのオレンジ色の警告が出たら、ウィンドウを閉じて**Copy**をクリックしてください。*

3. **Next**をクリックして**Advanced Settings**に進み、**Dry run**をクリックします。
4. 結果を読みます。転送サイズはプロジェクトフォルダーのサイズに近く、削除されるファイル数は0になるはずです。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="RcloneViewのDry run結果。転送される容量、削除されるファイル0件とディレクトリ0件、ファイル数、See detailsリンク、CancelボタンとRunボタンが表示されている" class="img-large img-center" />

5. **Run**をクリックします。

これで、**Transfer**タブにクリップが表示されるはずです。アップロードが途中で切れたら、同じコピーをもう一度実行します。完了済みのファイルはスキップされます。

## ステップ4 — 2つのフォルダーを比較する

「Completed」はジョブが終わったことを示します。Folder Compareは両側をファイル単位で見せてくれます。

1. ローカルのプロジェクトフォルダーを左、クラウドのフォルダーを右にしたまま、**Home**タブで**Compare**をクリックします。
2. **Comparison Completed**の要約を読みます。

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="RcloneViewのComparison Completedウィンドウ。Left Only 10 files、Right Only 0 files、Different Files 0 files、Identical Files 27 filesと表示されている" class="img-large img-center" />

**Left Only**と**Different Files**は、どちらも0でなければなりません。上の例は不合格です。10個のファイルが左側にしか存在しません。

3. 足りないファイルを見つけるには、**Display**の横にある**Show left-only files**アイコンをクリックします。ファイルを選択し、 **Copy →** をクリックします。

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="RcloneViewのCompareウィンドウ。右側に対応するファイルがない音楽と写真の横に緑の矢印があり、上部にUse hashes for comparisonチェックボックスがある" class="img-large img-center" />

4. **Reload**をクリックし、もう一度数字を読みます。

既定では、Folder Compareは内容ではなく、名前と**サイズ**を確認します。撮り直せない素材では、**Use hashes for comparison**にもチェックを入れてください。その場合、コンピューターがローカルのファイルをすべて読み取るので、昼休みの間に実行しておきましょう。rcloneはB2でSHA1、Google DriveでMD5に対応しているため、ここで扱う両方のクラウドで使えます（[rclone overview](https://rclone.org/overview/)）。

これで、左側だけのファイルが0、異なるファイルが0になっているはずです。その他のアイコンは[Compareガイド](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)で説明しています。

## ステップ5 — クリップを1つ戻してみる

1. プロジェクトの外に`E:\RestoreTest`のようなフォルダーを作成し、左ペインで開きます。
2. クラウド側のペインから、大きなカメラファイル1つとプロジェクトファイルをそこへドラッグします。異なるリモート間のドラッグはコピーになるので、保管先はそのまま残ります。
3. クリップを再生し、プロジェクトファイルが開くことを確認します。

これで、必要になる前に復元の流れがわかったはずです。

## ステップ6 — 編集用ドライブを空ける

ステップ4が、左側だけのファイル0、異なるファイル0で終わった場合にのみ進んでください。

1. ローカル側のペインでプロジェクトフォルダーを右クリックします。パスをもう一度読んでください。クラウドではなく、編集用ドライブでなければなりません。
2. **Delete**をクリックして確定します。

これで、パスバーの空き容量が増えるはずです。エクスプローラーやFinderで削除した場合は、ごみ箱を空にすると容量が戻ります。

<RvCta title="プロジェクトを保管し、届いたことを証明する" subtitle="RcloneViewは完了したプロジェクトをBackblaze B2やGoogle Driveにコピーし、元データを削除する前に、足りないファイルを一覧で示します。" bullets={["Dry Runでコピー内容を先に確認", "サイズまたはハッシュで比較するFolder Compareは無料", "Job Scheduling (PLUS)で夜間アップロード"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## うまくいったか確認する

- クラウドのフォルダーがRcloneViewで開き、ステップ1と同じサブフォルダーが表示される。
- **Transfer**タブでコピーが**Success**になっていて、そこの**Failed/Canceled**フィルターにこのコピーの項目がない。
- 編集用ドライブの空き容量が戻り、テスト用のクリップが再生できる。

スプレッドシートやテキストファイルに、プロジェクト名、日付、クライアント、クラウドのパスを1行追加しておきましょう。2年後には、フォルダーを探し回るよりその一覧のほうが早く見つかります。

## さらに活用する

- **たまった素材を夜間にアップロードする。** Copyウィンドウで**Save to Jobs**を使い、Job Scheduling (PLUS — 14日間の無料トライアルに含まれます)で時刻を設定します。Google Driveに数TBを保管する場合は、毎日の実行が、前回上限で止まったところから続きを進めます。その時刻にRcloneViewが起動している必要があります。[スケジュール設定ガイド](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)を参照してください。
- **プロキシはドライブに残し、比較からは外す。** Folder Compare with Filter (PLUS)はルールに従ってフォルダーをスキップします。`Proxies/`を追加すると、左側だけのファイルとして数えられなくなります。

## うまくいかないとき

| 症状 | 原因 | 対処法 |
|---|---|---|
| コピー後に**Left Only**が0にならない | 一部のファイルが失敗したか、後から追加された | Compareウィンドウからコピーし、**Reload**をクリック |
| **Different Files**が0にならない | アップロード後にプロジェクトを再保存または再書き出しした | 編集ソフトを閉じ、コピーを再実行し、もう一度比較 |
| **Google Drive daily upload limit reached** | 1日に約750 GBを超えた | 翌日にコピーを再実行。[上限の仕組み](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview) |
| `can't copy - source file is being updated` | レンダリングや書き出しがまだファイルに書き込んでいる（[rcloneドキュメント](https://rclone.org/local/)） | 終わるのを待ってから、コピーを再実行 |
| B2が401エラーを返す | Application Key IDではなくアカウントIDを入力した（[rcloneドキュメント](https://rclone.org/b2/)） | リモートを編集し、**account**にKey IDを入力 |

## FAQ

**クラウドから直接プロジェクトを開き直せますか？** 先にローカルドライブへコピーし直すつもりでいてください。インターネット越しの大容量素材の編集は回線に左右されるため、この手順はそれを前提にしていません。

**古い素材は削除したほうがよいですか？** 誰が必要としそうかで分けましょう。クライアントの仕事と再利用できるB-rollは保管します。誰も開き直さないプロジェクトのNGテイクは、アップロード前に捨ててかまいません。

**クラウドのコピーは1つで足りますか？** ローカルフォルダーを削除すると、それが唯一のコピーになります。やり直せない仕事なら、**Configure Storage**で**Add Destination**をクリックし、同じ実行で2つ目のクラウドや外付けドライブにも送りましょう。削除する前に、それぞれの宛先と比較してください。

## 無料でできることとPLUSが必要なこと

- Backblaze B2とGoogle Driveのリモート: 無料。
- Copy、複数の宛先、Dry Run: 無料。
- サイズまたはハッシュによるFolder Compare: 無料。
- Job Scheduling: PLUS。
- Folder Compare with Filter: PLUS。

PLUSの機能は14日間の無料トライアルに含まれます。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

今日は完了した中で一番大きなプロジェクトを保管し、次に編集中のプロジェクトを守りましょう: [新しい素材を毎晩バックアップする](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)。

保管したクリップをスマートフォンから探すには、RcloneView Mobileを使います。無料で68のクラウドを閲覧・転送でき、PLUSではストリーミング、同期、写真のバックアップ、空き容量の確保が加わります。[アプリでできること](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)を見るか、[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)から入手してください。

**[RcloneViewをダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linuxで無料。

**出典:** [Google: 保存容量とアップロードの上限](https://support.google.com/a/answer/172541) · [Backblaze: アプリキー](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) · [rclone: クラウドストレージシステムの概要](https://rclone.org/overview/) · [rclone: Backblaze B2](https://rclone.org/b2/)

---

**関連ガイド:**

- [フォルダーの内容を比較する](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [リモートストレージをすばやく同期する](https://rcloneview.com/support/howto/rcloneview-basic/synchronize-remote-storages)
- [YouTubeチャンネルの撮影素材を毎晩バックアップする](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [動画編集者のGoogle Driveに撮影素材を送る](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)
- [Google Driveの1日750 GBのアップロード上限を解説](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)

<CloudSupportGrid />
