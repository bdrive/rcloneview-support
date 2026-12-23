---
slug: copy-vs-sync-vs-move-cloud-files-explained-rcloneview
title: "Copy vs Sync vs Move:ファイルを削除するのはどれ?(クラウドバックアップの基本)"
authors:
  - morgan
description: "Copy vs Sync vs Move:Copy は何も削除せず、Sync は同期先で、Move は元の場所で削除します。まず RcloneView の Dry run でプレビューしましょう。"
keywords:
  - "Copy vs Sync vs Move:ファイルを削除するのはどれ?(クラウドバックアップの基本)"
  - "クラウドバックアップ copy sync 違い"
  - "同期するとファイルは削除されるか"
  - "rclone copy vs sync"
  - "同期でファイルが消えた"
  - "クラウドバックアップの基本"
  - "Google Drive から OneDrive へバックアップ"
  - "rclone move vs copy"
  - "dry run クラウド同期"
  - "RcloneView copy ジョブ"
tags:
  - RcloneView
  - sync
  - copy
  - backup
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Copy vs Sync vs Move:ファイルを削除するのはどれ?(クラウドバックアップの基本)

:::tip[クイックアンサー]

- **Copy** は何も削除しません。**Sync** は、ソースにないファイルを宛先から削除します。**Move** は、ファイルが届いたあとにソースから削除します。
- バックアップには **Copy** を使いましょう。以下の手順は Google Drive と OneDrive を使った 5 ステップで、ターミナルは不要です。実際に何かが起こる前に、Sync が何を削除するかを確認できます。
- Copy、一方向の Sync、Dry run は Free です。変更・削除されたすべてのファイルの旧バージョンを残すのは Keep old versions(PLUS)です。

:::

Google Drive の写真の 2 つ目のコピーを OneDrive に置きたいのに、どれも「自分のファイルを向こうに置く」ように聞こえる 3 つの操作が並んでいます。選び間違えると、片方を整理しただけで、もう片方のバックアップまで空になることがあります。このページでは、どの操作が何を削除するのかを示し、小さなフォルダーで 1 つずつ試します。

<!-- truncate -->

## ファイルを削除するのはどれ?

| | Copy | Sync(一方向) | Move |
|---|---|---|---|
| ソースの新しいファイル | 宛先に追加 | 宛先に追加 | 宛先に追加 |
| ソースで変更されたファイル | 宛先で上書き | 宛先で上書き | 宛先で上書き |
| 宛先にあってソースにないファイル | 残る | **削除される** | 残る |
| 実行後のソースのファイル | 残る | 残る | **削除される** |
| 用途 | バックアップ | 完全なミラー | ファイルの引っ越し |

RcloneView の中で動くエンジン rclone は、次のように定義しています。[copy](https://rclone.org/commands/rclone_copy/) は「宛先からファイルを削除しない」、[sync](https://rclone.org/commands/rclone_sync/) は「必要ならファイルの削除も含めて」宛先をソースに一致させ、[move](https://rclone.org/commands/rclone_move/) は転送後に元のファイルを取り除きます。

1 か月後にはこんな違いになります。`Photos/2025 Summer` を Google Drive から OneDrive にバックアップし、その後うっかり Google Drive から写真を 40 枚削除したとします。

- **Copy** をもう一度実行:40 枚の写真は OneDrive に残っています。
- **Sync** をもう一度実行:40 枚の写真は OneDrive からも削除されます。

Copy にも穴が 1 つあります。上書きはするのです。Google Drive 側で写真が壊れたり、編集に失敗したりすると、次の Copy が OneDrive の正常なバージョンを置き換えてしまいます。これは「さらに進める」のセクションで扱います。

## 始める前に

- Windows、macOS、Linux のいずれかで動く RcloneView 1.7 以降。
- リモートとして追加済みの Google Drive と OneDrive。どちらもブラウザーでのサインインです:[自動ログイン(OneDrive、Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)。
- Google Drive の小さなテスト用フォルダー。たとえば写真が十数枚入った `Photos/2025 Summer`。
- OneDrive の同じ名前の空フォルダー。たとえば `Backup/2025 Summer`。rclone が転送するのはソースフォルダーそのものではなく中身なので、バックアップごとに専用のフォルダーを用意します。

## ステップ 1 — 両方のフォルダーを並べて開く

1. 左のエクスプローラーペインで **+** タブをクリックし、Google Drive を開いて `Photos/2025 Summer` に移動します。
2. 右のペインで OneDrive を開き、`Backup/2025 Summer` に移動します。

左に写真、右に空のフォルダーが表示されるはずです。左のタブがソース、右のタブが宛先になるので、先へ進む前に左右を確認してください。

## ステップ 2 — Copy でバックアップする

1. **Home** タブで **Copy** をクリックします。
2. **Configure Storage** で、**Source** が Google Drive、**Destination** が OneDrive であることを確認します。
3. **Next**、続いて **Dry run** をクリックします。まだ何も転送されません。
4. 概要を読みます。Copy なら、削除されるファイル数は 0 のはずです。
5. **Run** をクリックします。プレビューしたとおりのジョブが実行されます。

ウィンドウ下部の **Transfer** タブにジョブが表示され、完了すると右のペインに写真が表示されるはずです。

## ステップ 3 — Sync を設定する(まだ実行しない)

違いを見るために、Sync が削除する対象を用意します。

1. OneDrive の `Backup/2025 Summer` に、何でもよいのでファイルを 1 つ追加します。たとえば `only-in-backup.jpg`。
2. **Home** タブで **Sync** をクリックします。**Source** と **Destination** をもう一度確認します。
3. **Sync direction** は **Modifying destination only** のままにします。これが一方向同期です。
4. オレンジ色の注意書きを読みます:"Performing a sync operation may delete existing data in the destination folder."(同期を実行すると、宛先フォルダーの既存データが削除される場合があります。)

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Configure Storage の Sync ダイアログ。Source は Google Drive、Destination は MEGA、Modifying destination only が選択され、同期で宛先フォルダーの既存データが削除される場合があるというオレンジ色の注意書きが表示されている" class="img-large img-center" />

ダイアログに 2 つのフォルダーが表示されるはずです。スクリーンショットの宛先は MEGA ですが、あなたの画面では OneDrive と表示されます。ガイド **リモートストレージを即座に同期する** で[このダイアログの全項目](https://rcloneview.com/support/howto/rcloneview-basic/synchronize-remote-storages)を説明しています。

## ステップ 4 — Dry run の削除の行を読む

1. **Next**、続いて **Dry run** をクリックします。
2. 「will be deleted」で終わる行を探します。
3. **See details** をクリックすると、ファイルが名前で一覧表示されます。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Dry run の結果。7 MB will be transferred、0 files, 0 dirs will be deleted、10/10 files will be transferred と、See details、Cancel、Run が表示されている" class="img-large img-center" />

スクリーンショットの実行では削除するものがないため、「0 files, 0 dirs will be deleted」と表示されています。あなたの画面には 1 ファイル、`only-in-backup.jpg` が表示されるはずです。Copy と Sync の違いは、これがすべてです。

4. ファイルを残すなら **Cancel** をクリックします。OneDrive を完全なミラーにしたく、一覧のすべてのファイルが消えてもよい場合に限って **Run** をクリックしてください。

## ステップ 5 — 慎重にファイルを移動する

Move はバックアップではなく、ファイルの引っ越しのための操作です。終わったあとに残るのは、新しい場所の 1 つだけです。

- **直接移動する:** ファイルを右クリックして **Cut** を選び、もう一方のペインで右クリックして **Paste** を選びます。
- **途中で確認する:** ステップ 2 のように **Copy** を実行し、**Home** タブの **Compare** で 2 つのフォルダーを比較して、欠けているものがなければ自分で元のファイルを削除します。

ファイルが宛先に表示され、ソースからなくなっているはずです。替えのきかないファイルなら、2 つ目の方法を選んでください。

ドラッグには独自のルールがあります。異なる 2 つのリモート間のドラッグは**コピー**です。同じリモート内のドラッグは**移動**です。

## うまくいったか確認する

1. **Transfer** タブを開きます。Copy が 100% で **Success** と表示され、ファイルごとに行があるはずです。
2. 2 つのペインの下部の集計を比べます。Copy のあとはファイル数と合計サイズが一致するはずです。ステップ 3 のテスト用ファイルの分、OneDrive 側が 1 つ多くなります。
3. あとで見返すには、**Save to Jobs** でジョブを保存し、**Job Manager** から実行して、そこで **History** を開きます。**Job Type** の項目で、その実行が Copy だったのか Sync だったのかがわかります。

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-02.png" alt="左に Google Drive のフォルダー、右に Home NAS のフォルダー。どちらも 12 ファイル、13.7 MB で、Transfer タブの Copy ジョブが 100% で Success になっている" class="img-large img-center" />

スクリーンショットは NAS への Copy が完了した状態です。OneDrive への Copy も同じように表示されます。

<RvCta title="削除される前に確認する" subtitle="RcloneView で 2 つのクラウド間の Copy や Sync をプレビューし、削除されるファイルの一覧を読んでから、そのジョブをそのまま実行できます。" bullets={["Dry run でコピーと削除を一覧表示", "Run でプレビューしたジョブを開始", "Windows、macOS、Linux で無料"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## さらに進める

**Keep old versions**(PLUS — 14 日間の無料トライアルに含まれます)が、上書きの穴をふさぎます。実行時に上書き・削除されるはずのファイルを、代わりに日時付きのフォルダーへ移します。

1. **Copy** または **Sync** をもう一度開き、**Advanced Settings** に進みます。
2. **Keep old versions** をオンにします。
3. **Backup folder** を確認します。宛先フォルダーと重なってはいけません。
4. 任意:**Auto-clean old versions** をオンにし、**Versions to keep** を設定します。たとえば `10`。

<img src="/support/images/en/captures/windows/backup-versioning-win-dark-01.png" alt="Sync ダイアログの Advanced Settings。Keep old versions がオン、Backup folder は Home NAS、Auto-clean old versions がオン、Versions to keep は 10" class="img-large img-center" />

フォルダー欄の下に、日付と時刻の入った例のパスが表示されるはずです。次に何かが変更される実行のあと、置き換えられたファイルがそのフォルダーに入っています。

バックアップが思いどおりに動いたら、Job Scheduling(PLUS)で保存したジョブを毎日または毎週実行でき、記憶に頼らずに済みます。

## うまくいかないとき

| 症状 | 原因 | 対処 |
|---|---|---|
| 「Copy ジョブがファイルを削除した」 | そのジョブはおそらく Sync でした。[rclone フォーラムのあるスレッド](https://forum.rclone.org/t/rclone-copy-deleting-data-in-destination/35702)では、ユーザーが「copy」として投稿したログが sync のものだと rclone の開発者が指摘しています | ジョブの **History** で **Job Type** を確認し、**Copy** で作り直します |
| Dry run が予想よりはるかに多く削除しようとする | ソースが 1 階層深すぎるか、宛先にほかのフォルダーも入っている | **Cancel** をクリックし、ソース専用の宛先フォルダーを用意します |
| Sync が古いファイルを残す:`not deleting files as there were IO errors` | rclone は、実行中にエラーが 1 つでもあると[削除をスキップします](https://rclone.org/commands/rclone_sync/)。ある[フォーラムユーザー](https://forum.rclone.org/t/sync-not-removing-deleted-files/30865)は、読み取れないファイルが 1 つだけと思われる状況でこのエラーを報告しました | **Log** タブで失敗したファイルを探し、直すか除外して、Sync をもう一度実行します |
| ずっと前に削除したファイルがバックアップに残っている | Copy の仕様どおりの動作です | 宛先で手動で削除するか、Dry run のあとに Sync を使います |

## FAQ

**Sync で削除されたファイルは取り戻せますか?** 早く気づけば、多くの場合は可能です。rclone は既定で、削除したファイルを [Google Drive](https://rclone.org/drive/#deleting-files) と [OneDrive](https://rclone.org/onedrive/#deleting-files) のゴミ箱に送ります。2026 年 12 月時点で、[Google Drive](https://support.google.com/drive/answer/2375102) は 30 日後にゴミ箱を空にし、個人用の [OneDrive](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-ios) は削除されたファイルを 30 日間保持します。ほかのストレージにはゴミ箱がない場合もあるので、Sync による削除は元に戻せないものと考えてください。

**Bidirection は何をしますか?** 削除も含めて、両側の変更を統合します。双方向同期は Beta なので、唯一のバックアップには使わないでください。

**Sync がバックアップに向く場合はありますか?** ソースと完全に一致させたいミラーなら、あります。Keep old versions と組み合わせるか、別に Copy を残しておきましょう。

## 無料の機能と PLUS が必要な機能

- Copy、一方向の Sync、クラウド間の Cut/Paste:Free。
- Dry run と、そのプレビューからの Run:Free。
- Compare と Job History:Free。
- Keep old versions:PLUS。
- Job Scheduling:PLUS。

PLUS 機能は 14 日間の無料トライアルに含まれます。[価格](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

テスト用フォルダーのバックアップができたので、大事なフォルダーごとにステップ 2 を繰り返し、それぞれジョブとして保存しましょう。手順は[同期ジョブを作成する](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)にあります。スマホの写真もバックアップしたい場合は、RcloneView Mobile([Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753))の Media Backup(PLUS)で[自分のクラウドにバックアップ](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)できます。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料。

**出典:** [rclone copy](https://rclone.org/commands/rclone_copy/) · [rclone sync](https://rclone.org/commands/rclone_sync/) · [rclone move](https://rclone.org/commands/rclone_move/) · [Google Drive ヘルプ:Google Drive のファイルを削除する](https://support.google.com/drive/answer/2375102)

---

**関連ガイド:**

- [リモートストレージを即座に同期する](https://rcloneview.com/support/howto/rcloneview-basic/synchronize-remote-storages)
- [ジョブの実行と管理](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [自宅で 3-2-1 バックアップ:NAS とクラウド 1 つを、デスクトップから設定する](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Google のストレージがいっぱい? Drive のファイルを別のクラウドへ移す — コピー、確認、そして削除](https://rcloneview.com/support/blog/google-storage-full-move-drive-files-to-another-cloud-rcloneview)

<CloudSupportGrid />
