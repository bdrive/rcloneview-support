---
slug: google-storage-full-move-drive-files-to-another-cloud-rcloneview
title: "Google のストレージがいっぱい? Drive のファイルを別のクラウドへ移して追加料金をやめる — コピー、確認、そして削除"
authors:
  - jay
description: "Google のストレージがいっぱい? RcloneView で Google Drive のファイルを OneDrive や pCloud へ移動: クラウド間でコピーし、Folder Compare で確認してから安全に容量を空けます。"
keywords:
  - "Google のストレージがいっぱい? Drive のファイルを別のクラウドへ移して追加料金をやめる"
  - Google Drive のファイルを OneDrive へ移動
  - Google Drive を pCloud へ移動
  - アップグレードせずに Google ストレージを空ける
  - Google Drive ストレージがいっぱいのときの対処
  - ダウンロードせずに Google Drive を別のクラウドへコピー
  - 削除前にクラウド転送を確認
  - Gmail と Photos で共有される Google Drive の 15 GB
  - RcloneView Google Drive 移行
tags:
  - RcloneView
  - google-drive
  - migration
  - onedrive
  - pcloud
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google のストレージがいっぱい? Drive のファイルを別のクラウドへ移して追加料金をやめる — コピー、確認、そして削除

:::tip[クイックアンサー]

- 大きな Google Drive フォルダーを、すでに持っているクラウド(OneDrive、pCloud など)へ直接コピーし、Folder Compare で欠けているファイルがないことを確認してから、Drive から削除して Drive のゴミ箱を空にします。
- RcloneView で 7 ステップ。ターミナル不要で、先に自分のディスクへダウンロードする必要もありません。新しいクラウドのアカウントと、そこに十分な空き容量が必要です。
- Explorer、Copy ジョブ、Dry Run、Folder Compare、Job History は無料です。追加分のコピーをスケジュールするのは Job Scheduling(PLUS)です。

:::

「ストレージの空き容量がわずかです」というバナーが、Gmail から Drive までついて回るようになりました。すでに別の場所の容量にお金を払っています。Microsoft 365 に付いてくる OneDrive や pCloud のアカウントなどです。Google のプランをもう一つ追加するより、そちらを使いたいはずです。安全な方法は、Drive のファイルを移し、何かを削除する前にすべてのファイルが届いたことを確かめることです。

<!-- truncate -->

## 始める前に

- **何がカウントされるかを知る。** 2026 年 12 月時点で、Google は各アカウントのストレージ(無料プランでは最大 15 GB)を Gmail、Google Drive、Google Photos が共有すると説明しています([Google One ヘルプ](https://support.google.com/googleone/answer/9312312))。この記事で移すのは **Drive のファイル**です。Photos と Gmail は別に整理する必要があります。
- **Google Photos は対象外です。** RcloneView は既存の Photos ライブラリを読み取れません(Google の API はサードパーティ製アプリに、そのアプリ自身がアップロードしたアイテムしか見せず、Google Photos のリモートには自分の OAuth client ID が必要です)。写真をエクスポートするには Google Takeout を使ってください。[Google Photos を外付けドライブや NAS にバックアップする方法](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)を参照してください。
- **移動先のアカウント**: 移すフォルダーより空き容量の多い OneDrive または pCloud。
- **RcloneView 1.7 以降**(Windows、macOS、Linux)。
- **時間**: セットアップに約 15 分。コピー自体は 2 つのクラウド間で行われ、データ量に応じた時間がかかります。

現実的な例: 15 GB のうち 14.6 GB を使っていて、`Drive/Clients/Archive` に完了したクライアントのプロジェクトが 9 GB あるフリーランスのデザイナー。それらのプロジェクトは pCloud へ移し、進行中の作業は Drive に残します。

## ステップ 1 — 容量を使っているフォルダーを見つける

1. (ブラウザーで)Google Drive の保存容量ページを開き、Drive、Gmail、Photos がそれぞれどれだけ使っているかを確認します。
2. RcloneView で、Google Drive のリモートを Explorer ペインで開きます(まだ接続していない場合はステップ 2 で接続します)。
3. 大きそうなフォルダーを右クリックし、**Get Size** を選びます。

そのフォルダーの合計サイズが表示されます。最上位のフォルダーごとに繰り返し、大きい 2〜3 個を書き留めてください。それが移動する対象です。

## ステップ 2 — Google Drive と新しいクラウドを接続する

1. **Remote** タブで **New Remote** をクリックし、**Google Drive** を選び、`gdrive` などの **Remote name** を入力して **Add Remote** をクリックします。ブラウザーで Google のサインインが開くので、アクセスを許可します。
2. 移動先についても繰り返します: **Microsoft OneDrive** または **pCloud** を選びます。どちらもブラウザーでサインインします。

画面付きの手順は [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) にあります。Google Drive のフォームに共有 client ID の案内が表示されてもリモートは動作します。大量に移す場合は、[自分の client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) を使うと一覧表示の遅さや 403 エラーを避けられます。

空の Explorer ペインに、両方のリモートがカードとして表示されます。

## ステップ 3 — 2 つのクラウドを並べて開く

1. 左のペインで、ペインのヘッダーにある **+** をクリックし、Google Drive のリモートを選びます。
2. 右のペインで **+** をクリックし、移動先のリモートを選びます。
3. 右のペインで右クリックして **New Folder** を選び、`From-Google-Drive` と名前を付けて開きます。

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="2 つの Explorer ペイン: 左に Google Drive のルートフォルダー、右に 2 つ目のクラウドリモートのルートフォルダー" class="img-large img-center" />

スクリーンショットでは別の移動先リモートを使っていますが、OneDrive や pCloud でも同じように見えます。右のペインのパスバーに移動先の空き容量("`{free} free`")が表示されるので、ステップ 1 のサイズと比べてください。

左に Google Drive、右に空の `From-Google-Drive` フォルダーが表示されます。

## ステップ 4 — Sync ではなく Copy ジョブを設定する

Copy を使う理由: 一方向の **Sync** は移動先を移動元と同じにするため、ステップ 7 の後に再実行すると、新しいクラウドからも移したファイルが削除されます。**Copy** は移動先で何も削除しません。

1. 左のペインで移すフォルダー(例: `Clients/Archive`)を選びます。右のペインは `From-Google-Drive` のままにします。
2. **Home** タブで **Copy** をクリックします。両方のパスが入力された状態で **Configure Storage** ステップが開きます。
3. 英字、数字、`-` または `_` で **Job name** を入力します。例: `gdrive-archive-to-pcloud`。
4. **Advanced Settings** と **Filtering Settings** は **Next** で進みます。今回の移動では既定値で問題ありません。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="移動元が Google Drive、移動先が 2 つ目のクラウドリモートになっているジョブダイアログの Configure Storage ステップと、方向および警告の文言" class="img-large img-center" />

スクリーンショットは **Sync** から開いた同じ **Configure Storage** ステップです。Copy のダイアログも同じレイアウトです。Google ドキュメント、スプレッドシート、スライドは通常のファイルではありません。rclone は既定でこれらを `.docx`、`.xlsx`、`.pptx` としてエクスポートします([rclone の Google Drive ドキュメント](https://rclone.org/drive/#import-export-of-google-documents))。

実行準備のできたジョブ設定が表示されます。

## ステップ 5 — Dry Run でプレビューしてから実行する

1. **Dry run** をクリックします。まだ何もコピーされません。RcloneView が転送・削除される予定の項目を一覧表示します。
2. 概要を確認します。転送サイズはステップ 1 のサイズに近く、**0 files deleted** になっているはずです。
3. プレビューで **Run** をクリックします。プレビューしたジョブがそのまま実行されます。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="転送されるサイズ、0 files deleted、10/10 のファイル数、Run と Cancel ボタンが表示された Dry run の結果" class="img-large img-center" />

下部の **Transfer** タブに、進捗、速度、ファイル数とともにジョブが表示されます。コピーはクラウドからクラウドへ行われ、自分のディスクは関与しません。ジョブを後で使うために保存するには、ダイアログで **Save to Jobs** をクリックし、**Job Manager** から再実行します。詳細: [Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)。

## ステップ 6 — うまくいったか確認する

ファイルを 1 つでも削除する前に行ってください。

1. 左に Google Drive のフォルダー、右にコピーしたフォルダーを開いたままにします。
2. **Home** タブで **Compare** をクリックします。
3. **Comparison Completed** の概要を読みます。

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Left Only 10、Right Only 0、Different 0、Identical 27 が表示された Comparison Completed の概要" class="img-large img-center" />

目標は **Left Only 0** です。スクリーンショットでは 10 個のファイルが左にだけあり右にはありません。届いていないということです。**Show left-only files** をクリックして一覧を表示し、選択して **Copy →** をクリックします。コピーされたファイルは **equal** になります。その後、もう一度 Compare を実行します。

ジョブの **Job History** も開いてください。ステータスは **Errored** ではなく **Completed** であるべきで、**Changed Items** に転送されたすべてのファイルが一覧表示されます。Compare の詳しい手順は [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents) にあります。

<RvCta title="Drive を別のクラウドへコピーして確認" subtitle="RcloneView は Google Drive のフォルダーを OneDrive や pCloud へ直接コピーし、届かなかったファイルを Folder Compare で示します。" bullets={["移動する前に Dry Run", "Compare で左にだけあるファイルを一覧表示", "Windows、macOS、Linux で無料"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## ステップ 7 — Drive から削除してゴミ箱を空にする

1. 左のペインで移したフォルダーを右クリックし、**Delete** を選んで確定します。または Google Drive のウェブサイトで削除します。
2. ブラウザーで Google Drive を開き、ゴミ箱を空にします。rclone は既定で削除した Drive のファイルをゴミ箱へ送ります([rclone ドキュメント](https://rclone.org/drive/#deleting-files))。また Google は、ゴミ箱を空にすることを容量がいっぱいのアカウントの短期的な対処として案内しています([Google ドライブ ヘルプ](https://support.google.com/drive/answer/6374270))。

Google の保存容量ページに空いた容量が表示されます。Google によると、数値はしばらくしてから更新されます。

## さらに進む

- **切り替え中も追加分をコピーし続ける。** あと数週間 Drive のフォルダーに保存し続けるなら、Job Scheduling(PLUS — 14 日間の無料トライアルに含まれます)で、**Scheduling** ステップから同じ Copy ジョブを毎日実行できます。[Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution) を参照してください。
- **確認からフォルダーを除外する。** あえてサブフォルダーを 1 つ Drive に残すなら、Folder Compare with Filter(PLUS)でそれを除外し、移したファイルだけを概要で数えられます。

## うまくいかないとき

| 症状 | 原因 | 対処 |
|---|---|---|
| Google Drive の一覧表示が遅い、またはジョブが **403** エラーで止まる | リモートが rclone の共有 client ID を使っている | 自分の client ID を作成: [手順を説明した記事](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview) |
| Google ドキュメントのファイルが **Show different files** に表示される | rclone はエクスポート前に Google ドキュメントのサイズを知ることができない([rclone ドキュメント](https://rclone.org/drive/#limitations-of-google-docs)) | 移動先でコピーされた `.docx` / `.xlsx` ファイルをいくつか開き、完全であることを確認 |
| 削除後もストレージがいっぱい | ファイルが Drive のゴミ箱にある、または Gmail と Photos が残りを使っている | ゴミ箱を空にする。Google の保存容量ページで内訳を確認 |
| 共有されたファイルがコピーされない | それらはマイドライブではなく「共有アイテム」にあり、自分ではなくオーナーのストレージにカウントされる | 空ける容量はない。自分用のコピーが欲しければコピーする |
| ジョブが移動先のエラーで途中で止まる | 移動先の容量が足りない | "`{free} free`" の数値をステップ 1 と比べ、フォルダーを 1 つずつ移す |

## FAQ

**Google Photos も同じ方法で移せますか?** いいえ。既存のライブラリには Google Takeout を使い、エクスポートしたものをコピーしてください: [Google Photos を外付けドライブや NAS にバックアップする](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)。

**アカウントを上限超過のまま放置するとどうなりますか?** 2026 年 12 月時点で、Google は容量を超過すると Drive へのアップロードや Gmail の送受信ができなくなり、2 年間超過したままだとコンテンツが削除される可能性があると説明しています([Google One ヘルプ](https://support.google.com/googleone/answer/9312312))。

## 無料の機能と PLUS が必要な機能

- Explorer、New Remote、Get Size: 無料。
- 手動で実行する Copy ジョブ、Dry Run、Job History: 無料。
- Folder Compare: 無料。Folder Compare with Filter: PLUS。
- Job Scheduling: PLUS。

PLUS の機能は 14 日間の無料トライアルに含まれます。[料金](https://rcloneview.com/src/pricing.html)を参照してください。

## 次のステップ

容量が戻ったら、何を Drive に残し、何を新しいクラウドに置くかを決めましょう。新しいクラウドが OneDrive なら、[Google Drive から OneDrive へ移行する方法](https://rcloneview.com/support/blog/migrate-google-drive-to-onedrive-rcloneview)でアカウントの残りの移行を扱っています。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料。

**出典:** [Google One ヘルプ: Google ストレージの仕組み](https://support.google.com/googleone/answer/9312312) · [Google ドライブ ヘルプ: 保存容量を管理する](https://support.google.com/drive/answer/6374270) · [rclone: Google Drive](https://rclone.org/drive/)

---

**関連ガイド:**

- [Sync ジョブを作成する](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [フォルダーの内容を比較する](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [rclone 用の Google Drive client ID を自分で作成する — ステップバイステップ(2026)](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)
- [Google Drive を pCloud へ移行 — RcloneView でファイルを転送](https://rcloneview.com/support/blog/migrate-google-drive-to-pcloud-rcloneview)
- [Dry Run プレビュー — RcloneView で実行前にクラウド同期をテスト](https://rcloneview.com/support/blog/dry-run-preview-cloud-sync-rcloneview)

<CloudSupportGrid />
