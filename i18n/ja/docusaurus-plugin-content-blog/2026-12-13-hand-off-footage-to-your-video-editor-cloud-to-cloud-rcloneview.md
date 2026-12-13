---
slug: hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview
title: "先にダウンロードせずに動画編集者の Google Drive へ素材映像を送る — Dropbox や NAS から直接コピー"
authors:
  - jay
description: "先にダウンロードせずに素材映像を編集者の Google Drive へ送りましょう。RcloneView なら Dropbox や Synology NAS のクリップを共有フォルダへ直接ドラッグできます。"
keywords:
  - 先にダウンロードせずに動画編集者の Google Drive へ素材映像を送る
  - 編集者の Google Drive に大容量動画ファイルを送る
  - ダウンロードせずに Dropbox から Google Drive へコピー
  - 動画編集者と素材映像を共有
  - NAS から Google Drive 共有フォルダへコピー
  - Google Drive 共有アイテム アップロード rclone
  - クラウド間の動画ファイル転送
  - Google Drive 750 GB 1 日のアップロード上限 映像
  - RcloneView クラウド間ドラッグ＆ドロップ
tags:
  - RcloneView
  - video-production
  - google-drive
  - dropbox
  - cloud-to-cloud
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 先にダウンロードせずに動画編集者の Google Drive へ素材映像を送る — Dropbox や NAS から直接コピー

:::tip[クイックアンサー]

- 編集者が共有した Google Drive フォルダを RcloneView にリモートとして追加し、もう一方のペインで Dropbox または NAS を開いて、クリップをドラッグします。RcloneView はリモートからリモートへコピーするため、ローカルにダウンロードしてから再アップロードする手間はありません。
- 6 ステップ、ターミナル不要。必要なもの: 編集者があなたの Google アカウントにフォルダを共有(編集権限付き)していること、Dropbox または NAS のログイン情報、RcloneView 1.7 以降。
- ドラッグ＆ドロップでのコピー、Transfer タブ、1 日の上限での停止は無料です。「編集者向け」フォルダを定期的に送り直すには Job Scheduling (PLUS) を使います。

:::

撮影が終わり、A カムと B カムのカードはすでに Dropbox か Synology NAS に取り込み済み。編集者は自分の Google Drive で作業しています。よくあるのは、空き容量のないノート PC に 200 GB のクリップをダウンロードし、再びアップロードしながらブラウザのタブが一晩もつことを祈るやり方です。

<!-- truncate -->

## 始める前に

- **編集者からの共有フォルダ。** 共有は RcloneView ではなく Google Drive で行います。編集者が `Incoming – Episode 42` のようなフォルダを、あなたがサインインする Google アカウントと共有し、**Editor** 権限を付与します([Google の共有ヘルプ](https://support.google.com/drive/answer/2494822))。Viewer 権限ではフォルダは見えますが、コピーして入れることはできません。
- **ソース。** Dropbox アカウント、または同じネットワーク上にあり DSM で WebDAV、SMB、SFTP のいずれかを有効にした Synology NAS。
- Windows、macOS、Linux 用の **RcloneView 1.7 以降**。後述の 1 日の上限での停止は 1.7 で追加されました。
- **時間。** 設定は数分です。コピー自体はアップロード帯域によります。データはソースからあなたのコンピューターの回線を通って Google へ送られるため、Transfer タブに Success と表示されるまでコンピューターを起動したままにしてください。

## ステップ 1 — 映像ソースを接続する

1. **+ New Remote** をクリックします。
2. Dropbox の場合は **Provider** タブで **Dropbox** を選び、**Options** は飛ばして **Save** をクリックし、開いたブラウザページでサインインします。
3. Synology NAS の場合は、RcloneView の自動検出で NAS を一覧に表示させ、**WebDAV**(既定)を選んで、URL、ポート、DSM のユーザー名とパスワードを入力します。すべての項目は [Synology NAS チュートリアル](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)にあります。

これで Explorer ペインに新しいリモートと映像フォルダの一覧が表示されます。

## ステップ 2 — 編集者のフォルダを「Shared with me」リモートとして追加する

他人が所有するフォルダはあなたの My Drive にはないため、通常の Google Drive リモートには表示されません。代わりに「Shared with me」一覧を読む 2 つ目の Google Drive リモートを作成します。

1. **+ New Remote** をクリックし、**Provider** タブで **Google Drive** を選択します。
2. 分かりやすい名前を付けます。例: `editor-shared`。
3. **Options** タブで **Show advanced options** をクリックし、`shared_with_me` を探して **true** に設定します。
4. **Save** をクリックし、編集者がフォルダを共有した Google アカウントでサインインします。

これで新しいリモートの最上位に編集者のフォルダが表示されます。rclone はこのオプションが共有アイテムの一覧表示と共有アイテムへのコピーの両方に使えると文書化しています([rclone Google Drive ドキュメント](https://rclone.org/drive/))。[Auto Login ガイド](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)にも同じ Advanced Options 画面があります。

New Remote に rclone の共有クライアント ID は遅いか 403 を返すことがあるという通知が出たら、大きなジョブを送る前に **How to create your own client ID** に従ってください。[独自クライアント ID ガイド](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)で手順を説明しています。

## ステップ 3 — ソースと宛先を並べて開く

1. 左ペインで Dropbox または NAS のリモートを開き、撮影フォルダ(例: `2026/Episode-42/RAW`)へ移動します。
2. 右ペインで **+** タブをクリックし、`editor-shared` を選んで編集者の受け取りフォルダを開きます。
3. ペインの並びが意図と違う場合は **Settings > Layout** で切り替えます。

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="Windows の RcloneView で 2 つの Explorer ペインを並べた画面: 左に Google Drive のルート、右に別のリモートのフォルダ一覧" class="img-large img-center" />

これで一方にクリップ、もう一方に編集者の(おそらく空の)フォルダが表示されます。

## ステップ 4 — クリップを選択する

1. 最初のクリップをクリックし、最後のクリップを **Shift + Click** して範囲を選択します。
2. **Ctrl + Click** で個別のファイルを追加または除外します。送りたくない破損テイクなどを外せます。
3. 送る前に合計を確認するには、選択範囲を右クリックして **Get Size** を選びます。

これで選択したファイルが強調表示され、**Get Size** の後には編集者が受け取る合計が表示されます。

## ステップ 5 — 編集者のフォルダへドラッグする

1. 左ペインから選択範囲をドラッグし、右ペインにドロップします。
2. 異なる 2 つのリモート間のドラッグは常に **Copy** なので、Dropbox や NAS からは何も削除されません。
3. 項目を宛先フォルダへコピーしてよいか確認するダイアログで確定します。

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-01.png" alt="RcloneView の確認ダイアログ: Are you sure you want to copy 6 items to 2025 Summer? という文言と、チェックされた Confirm drag and drop チェックボックス" class="img-large img-center" />

これでウィンドウ下部の **Transfer** タブに新しい Copy 行が表示されます。次回からダイアログを省くには **Confirm drag and drop** のチェックを外します。**Settings > General settings** で再びオンにできます。

## ステップ 6 — Transfer タブを見守る

**Transfer** タブには、コピーの進捗、速度、ファイル数とサイズ、キャンセル用の ✕ が表示されます。1 本数 GB ある 1 時間の収録は時間がかかるので、そのまま待ちましょう。エクスプローラーの転送を誤ってキャンセルした場合は **Retry** ボタンが表示されます。

## うまくいったか確認する

1. **Transfer** タブで Copy 行が **Success** と 100% になるまで待ちます。
2. 右ペインで F5(Mac では Cmd+R)を押して編集者のフォルダを再読み込みします。
3. そこでコピーしたクリップを選択し、右クリックして **Get Size** を選び、ステップ 4 で控えた合計と比較します。

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-02.png" alt="RcloneView でドラッグ＆ドロップのコピーが終わった後: 宛先ペインにコピーされた写真が並び、Transfer タブにファイルごとの行と Success 100% の Copy ジョブが表示されている" class="img-large img-center" />

サイズが一致したら編集者に連絡しましょう。編集者はいつも通り自分の Google Drive でフォルダを開くだけで、RcloneView は不要です。

<RvCta title="クラウド間で素材映像を受け渡す" subtitle="2 つのペイン間でドラッグして、Dropbox や NAS のクリップを編集者の共有 Google Drive フォルダへコピーします。" bullets={["リモート間のドラッグは移動ではなく常にコピー", "Google の 1 日のアップロード上限できれいに停止", "Windows、macOS、Linux で無料"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Google Drive の 1 日のアップロード上限

2026 年 12 月時点で、Google は各ユーザーが 24 時間以内に Drive へアップロード・コピーできる量を 750 GB としています([Google Drive の上限](https://support.google.com/a/answer/172541))。この上限はコピーを行うアカウント、つまりあなたのアカウントに適用されます。6K 映像 1 シーズン分ならこれを超えることがあります。

バージョン 1.7 以降、RcloneView は何日も再試行する代わりに、この時点で「Google Drive daily upload limit reached」と表示してジョブを停止します。上限がリセットされた後に同じコピーを再実行すると、コピー済みのファイルはスキップされ、残りだけがアップロードされます。上限を回避する設定はないため、大きな受け渡しは 2 日に分けて計画してください。詳しくは [750 GB の上限](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)に関する記事をご覧ください。

## さらに進める

数日おきに編集者へ新しい素材を送るなら、NAS 上の `to-editor` フォルダに入れておき、そのフォルダから `editor-shared` への保存済み Copy ジョブにしましょう([同期ジョブの作成](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs))。保存済みジョブを手動で実行するのは無料で、**Dry Run** で何がコピーされるかを先に確認できます。**Job Scheduling** (PLUS — 14 日間の無料トライアルに含まれます)を使えば毎時または毎晩自動で実行され、**Email Notifications** で完了を知らせることもできます。独自の SMTP サーバーなら無料、メール設定不要の RcloneView Email Relay は PLUS です。

## 失敗したとき

| 症状 | 原因 | 対処 |
|---|---|---|
| `editor-shared` に編集者のフォルダが表示されない | リモートに `shared_with_me` が設定されていない、または編集者が共有したものと別の Google アカウントでサインインした | リモートを編集して `shared_with_me` を **true** にし、正しいアカウントで再認証 |
| フォルダは見えるが Transfer タブでファイルが失敗する | Viewer 権限しかない | 編集者に Google Drive で権限を Editor に変えてもらい、もう一度ドラッグ |
| 「Google Drive daily upload limit reached」 | ユーザーあたり 1 日 750 GB の割り当てに達した | リセットを待ってからコピーを繰り返す。コピー済みのファイルはスキップされる([詳細](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)) |
| Google Drive で一覧表示が遅い、または 403 エラー | リモートが rclone の共有クライアント ID を使っている | 独自のクライアント ID を作成([ガイド](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)) |
| NAS リモートで **Sign-in failed** | NAS がパスワードを拒否した。RcloneView は IP ブロックを避けるため再試行を止める | **Edit Remote** をクリックしてパスワードを直し、**Retry**([NAS 接続エラー](https://rcloneview.com/support/blog/fix-synology-nas-detection-connection-errors-rcloneview)) |

## FAQ

**クリップを先にコンピューターへダウンロードする必要はありますか?** いいえ。RcloneView は 1 回の操作でリモートからリモートへコピーします。データは第三者のサーバーではなく、あなたのコンピューターのインターネット回線を経由するため、コピーが終わるまでコンピューターをオンラインにしておいてください。

**編集者にも RcloneView のアカウントやアプリが必要ですか?** いいえ。編集者は Google Drive でフォルダを共有し、いつも通り作業します。

**Dropbox と NAS から一度に送れますか?** ソースごとに 1 回ずつ、2 回ドラッグしてください。2 つのコピーは Transfer タブに別々の行として表示されます。

## 無料の機能と PLUS が必要な機能

- リモートの追加、デュアルペインの Explorer、リモート間のドラッグ＆ドロップコピー: 無料
- Transfer タブ、キャンセルした転送の Retry、1 日の上限での停止: 無料
- 手動で実行する保存済み Copy ジョブと Dry Run: 無料
- Job Scheduling: PLUS
- Email Notifications: 独自の SMTP サーバーなら無料、RcloneView Email Relay は PLUS

PLUS 機能は 14 日間の無料トライアルに含まれます。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

定期的な受け渡しなら、[同期ジョブの作成](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)でコピーをジョブとして保存しましょう。スマートフォンで B ロールを撮っていますか? RcloneView Mobile なら 68 のクラウドを無料で閲覧・転送でき、PLUS でストリーミング、同期、写真のバックアップ、空き容量の確保が加わります: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) — [スマートフォン向け RcloneView Mobile](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)をご覧ください。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料。

**出典:** [Google Drive のストレージとアップロードの上限](https://support.google.com/a/answer/172541) · [Google Drive からファイルを共有する](https://support.google.com/drive/answer/2494822) · [rclone Google Drive バックエンド (`shared_with_me`)](https://rclone.org/drive/)

---

**関連ガイド:**

- [RcloneView でのファイル管理](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage)
- [RcloneView で簡単 Synology NAS 連携](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [YouTube チャンネルの素材映像を毎晩 Backblaze B2 または Wasabi にバックアップする](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [Google Drive の共有アイテムを管理 — RcloneView でファイルを同期・バックアップ](https://rcloneview.com/support/blog/manage-google-drive-shared-with-me-rcloneview)
- [Google Drive の 1 日のアップロード上限を解説](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)

<CloudSupportGrid />
