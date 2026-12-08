---
slug: cancelling-dropbox-copy-everything-out-and-verify-rcloneview
title: "Dropboxを解約する前に：すべてをコピーし、漏れがないことを確認する"
authors:
  - robin
description: "Dropboxを解約する前に、RcloneViewで全フォルダーをGoogle DriveやOneDriveにコピーし、無料のFolder Compareで漏れがないことを確かめてからアカウントを閉じましょう。"
keywords:
  - "Dropbox解約前にすべてコピーして漏れを確認"
  - "Dropbox解約前に全ファイルをコピー"
  - "解約前にDropboxをGoogle Driveへ移す"
  - "小規模事業者 DropboxからOneDriveへ"
  - "Dropbox移行 ファイル漏れの確認"
  - "DropboxとGoogle Driveのフォルダー比較"
  - "rclone copy Dropbox GUI"
  - "ファイルを失わずにDropboxをやめる"
  - "Dropboxエクスポート チェックリスト"
tags:
  - RcloneView
  - dropbox
  - google-drive
  - onedrive
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Dropboxを解約する前に：すべてをコピーし、漏れがないことを確認する

:::tip[クイックアンサー]

- Copyジョブ1つでDropbox全体をGoogle DriveまたはOneDriveにコピーし、2つのフォルダーでFolder Compareを実行します。サマリーに **Left Only 0** と **Different 0** と表示されれば、すべて届いています。
- ターミナル不要の6ステップ：両方のクラウドを接続、Copyジョブを作成、プレビュー、実行、比較、不足分の補完。
- リモート、Copyジョブ、Dry Run、Folder Compare、Job Historyは無料です。比較からフォルダーを除外するにはCompare & Filter（PLUS）、切り替え日まで毎晩再実行するにはJob Scheduling（PLUS）が必要です。

:::

小さなオフィスを運営していて、Dropboxの更新日が近づき、チームはすでにGoogle WorkspaceかMicrosoft 365で仕事をしています。IT担当者はいません。本当に怖いのはコピーそのものではなく、3か月後に顧客フォルダーが1つ移っていなかったと気づくことです。

<!-- truncate -->

## 始める前に

- Windows、macOS、Linuxのいずれか1台のコンピューターに **RcloneView 1.7以降**。ファイルはDropbox → このコンピューター → 新しいクラウドの順に流れるため、コピー中はスリープさせずオンラインのままにしてください。
- ファイルを所有するアカウントの **Dropboxのログイン情報** と、移行先（Google DriveまたはOneDrive）のログイン情報。
- 新しいクラウドの **移行先フォルダー**。例：Google Driveの最上位にある `Dropbox-Archive`。コピーを専用フォルダーに置くと、ステップ5の確認がすっきりします。
- **時間。** 更新日の少なくとも1週間前に始めましょう。大きなアカウントは数時間から数日かかることがあり、再実行と確認の余裕が必要です。

## ステップ1 — Dropboxと新しいクラウドを接続する

1. **Remote** タブで **+ New Remote** をクリックします。
2. **Provider** タブで **Dropbox** を選びます。`OfficeDropbox` のようなリモート名を入力します。個人アカウントや標準アカウントではオプションは不要です。
3. **Save** ステップに進み、**Save** をクリックします。ブラウザーが開くので、Dropboxにサインインしてアクセスを許可します。
4. 移行先も同様に追加します：**Google Drive**（名前は `OfficeGDrive`）または **Microsoft OneDrive**。

これで **Remote Manager** に両方のリモートが表示され、それぞれExplorerペインで開けます。Dropbox for Businessを使っている場合は、[Auto Loginガイド](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)のとおり、**Options** タブの **Advanced Options** で `dropbox_business` を `true` に設定してください。

## ステップ2 — Dropboxからアーカイブフォルダーへのコピージョブを1つ作る

**Sync** ではなく **Copy** を使います。Copyは移行先にファイルを追加・更新するだけです。移行期間中はこれが重要です。切り替え前夜に誰かがDropboxを整理すると、Syncはその削除をアーカイブにも反映してしまいます。

1. 左ペインで `OfficeDropbox` を、右ペインで `OfficeGDrive:Dropbox-Archive` を開きます。
2. **Home** タブで **Copy** をクリックします。ジョブダイアログが両方のフォルダーが入力された状態で **Configure Storage** から開きます。
3. コピー元（Dropboxのルート、または移行するチームフォルダー）とコピー先を確認します。
4. 英字、数字、`-`、`_` だけで **Job Name** を入力します。例：`dropbox-exit`。
5. **Next** をクリックします。初回は **Advanced Settings** を既定値のままにします。**Next** で **Filtering Settings** を通過し、**Save to Jobs** をクリックします。

これで **Job Manager** に `dropbox-exit` が表示されます。[同期ジョブの作成ガイド](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)で各ページのすべての項目を説明しています。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Windows版RcloneViewのジョブダイアログのConfigure Storageステップ。コピー元はGoogle Drive、コピー先はaliasリモートで、方向の設定と警告が表示されている" class="img-large img-center" />

*デモ用リモートの画面です。あなたのCopyジョブも同じConfigure Storageページを使い、左にDropbox、右にアーカイブフォルダーが入ります。*

## ステップ3 — Dry runでプレビューしてから実行する

1. **Job Manager** で `dropbox-exit` を選び、**Dry run** をクリックします。
2. プレビューを確認します：コピーされるファイルの一覧です。Copyジョブでは削除対象は表示されません。全ファイル一覧を見るには **See details** をクリックします。
3. 問題なければプレビューで **Run** をクリックします。プレビューしたジョブがそのまま実行されます。

これで **Transfer** タブに進行状況、ファイル数、サイズとともにジョブが表示されます。Google Driveへのコピー中に **Google Drive daily upload limit reached** でジョブが止まった場合、それはGoogleの1日あたりのアップロード上限（約750 GB）です。翌日ジョブを再実行してください。コピー済みのファイルはスキップされます。

## ステップ4 — Job Historyで結果を読む

1. **Job Manager** でジョブの横にある **History** アイコンをクリックします。
2. 最新の実行を確認します：**Status** が **Completed** で、**Files** と **Total Size** が入っているはずです。
3. 実行の詳細を開きます。**Changed Items** に各ファイルとその処理が表示されます。**Failed** の行がないか確認します。

**Completed** はジョブが終わったことを示すだけで、必要なフォルダーがすべてアーカイブにあることまでは示しません。それを次のステップで確かめます。

## ステップ5 — Dropboxとアーカイブを比較する

Folder Compareは無料で、ジョブ自身の報告を信じる代わりに、結果を外側から確認します。

1. 左に `OfficeDropbox`、右に `OfficeGDrive:Dropbox-Archive` を、コピーしたのと同じ階層で開きます。
2. **Home** タブで **Compare** をクリックします。
3. **Comparison Completed** のサマリーを待ちます。**Left Only**、**Right Only**、**Different**、**Identical** のファイル数が表示されます。

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="RcloneViewのComparison Completedサマリー：Left Only 10、Right Only 0、Different 0、Identical 27" class="img-large img-center" />

読み方は次のとおりです：

- **Left Only** = まだDropboxにしかないファイル。この数を0にする必要があります。
- **Different** = 両側にあるがサイズが異なるファイル。
- **Right Only** = アーカイブにしかないファイル。自分で追加したのであれば正常です。

比較は名前とサイズで行われます。rcloneの[概要表](https://rclone.org/overview/)（2026年12月時点）によると、DropboxとGoogle Drive（またはOneDrive）は異なるハッシュ形式を保存するため、両者の間でハッシュ比較を行っても照合する対象がありません。

上の例では、右側にまだ10個のファイルがありません。

## ステップ6 — 不足分を補って再比較する

1. Compare画面で **Show left-only files** と **Show different files** をクリックし、すでに一致しているものをすべて非表示にします。
2. ファイルを選択し（Ctrl+クリックまたはShift+クリック）、**Copy →** をクリックしてアーカイブにコピーします。コピーしたファイルは一致として表示されます。
3. もう一度 **Compare** を実行します。

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="Musicの3ファイルとsummer_010〜summer_012が緑の矢印でLeft Onlyと表示され、残りは同一のRcloneView Compare画面" class="img-large img-center" />

これで **Left Only 0** と **Different 0** が表示されます。不足ファイルが多い場合は、手で選ぶより `dropbox-exit` ジョブを再実行するほうが早いです。この画面のすべてのボタンについては[フォルダー内容の比較](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)を参照してください。

<RvCta title="希望ではなく証拠を持ってDropboxを離れる" subtitle="RcloneViewはジョブ1つでDropboxをGoogle DriveやOneDriveにコピーしてから両側を比較するので、解約前に0を自分の目で確認できます。" bullets={["Dry RunプレビューつきのCopyジョブ、無料", "Folder Compareで不足ファイル数を確認、無料", "比較からフォルダーを除外 (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## うまくいったか確認する

解約する前に、次の3つを画面で確認しましょう：

1. **Job History**：`dropbox-exit` の最後の実行が **Completed** で、**Changed Items** に **Failed** の行がない。
2. **Compareのサマリー**：移したフォルダーについて **Left Only 0** と **Different 0**。
3. **抜き取り確認**：Explorerペインからアーカイブのファイルをいくつか開く。特に最近のファイルと大きなファイル。

チームがDropboxへの保存をやめた後、切り替え当日にジョブと比較を最後にもう一度実行してください。以降の実行は新規・変更ファイルだけをコピーするので、最後の実行は短時間で済みます。

## さらに進む

一部のフォルダーは意図的に残します：古い個人フォルダーや作業用の一時領域などです。これらは毎回 **Left Only** として表示されます。Compare & Filter（PLUS — 14日間の無料トライアルに含まれます）を使うと、それらを除外して、移すつもりのものだけをサマリーで数えられます：

1. Compare画面で **Filter** アイコンをクリックします。
2. `Old-Scratch/` のようなフォルダールールを入力し、**Add** をクリックします。**Others** カテゴリーに表示されます。
3. チェックを入れて **OK** をクリックし、比較を再実行します。

移行に数週間かかる場合は、Job Scheduling（PLUS）で `dropbox-exit` を毎晩再実行し、切り替え日までアーカイブを最新に保てます：ジョブを編集して **Scheduling** ステップに進み、**Simple** と **Every day** を選び、**Simulate** をクリックして時刻を確認します。スケジュールされたジョブが開始するには、RcloneViewが起動している必要があります。

## 失敗するとき

| 症状 | 原因 | 対処 |
|---|---|---|
| ログに `too_many_requests` の通知が出てジョブが遅い | Dropboxが一度に多すぎるリクエストや書き込みを拒否し、rcloneは続行する前に15秒、ときには300秒待つ（[rclone Dropboxドキュメント](https://rclone.org/dropbox/)） | **Advanced Settings** で **Number of file transfers** を下げて再実行します。[Dropboxのレート制限エラーの修正](https://rcloneview.com/support/blog/fix-dropbox-rate-limit-api-errors-rcloneview)を参照 |
| Dropbox Paperのドキュメントが **Different** と表示される、または `.html` / `.md` で届く | Paperドキュメントはrcloneが別の形式でエクスポートする（`--dropbox-export-formats`、既定値 `html,md`） | 想定どおりです。エクスポートされたファイルを開いて内容を確認します |
| 共有されたファイルが見つからない | 個別に共有されたファイルは自分のフォルダーにはなく、rcloneは読み取り専用の `shared_files` モードでのみ扱える | 所有者にファイルを依頼するか、コピー前に共有フォルダーを自分のDropboxに追加します |
| **Google Drive daily upload limit reached** | 移行先でのGoogleの1日あたりのアップロード上限 | 翌日ジョブを再実行します。コピー済みのファイルはスキップされます |
| ジョブが **Errored** | 一部のファイルが失敗（ネットワーク、コピー中の名前変更） | **Changed Items** を開き、ジョブを再実行してから再度比較します |

## よくある質問

**Dropboxのデスクトップアプリは必要ですか？** いいえ。RcloneViewはブラウザーでDropboxにサインインし、クラウドから直接ファイルを読むので、先にハードドライブへ同期する必要はありません。

**外付けドライブにもコピーを置けますか？** はい。**Configure Storage** ページの **Add Destination** で、Copyジョブに2つ目のコピー先を追加できます（無料）。それぞれを個別にDropboxと比較してください。

## 無料の機能とPLUSが必要な機能

- Dropbox、Google Drive、OneDriveのリモート：無料。
- Copyジョブ、Dry Run、Job History：無料。
- Folder Compareと、そこからの不足ファイルのコピー：無料。
- Compare & Filter（比較からフォルダーを除外）：PLUS。
- Job Scheduling（切り替え日までの毎晩の再実行）：PLUS。

PLUSの機能は14日間の無料トライアルに含まれています。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

比較結果が0になったら、チームに新しいフォルダーを案内し、しばらくアーカイブを読み取り専用にしておきましょう。独立した2つ目のコピーも欲しい場合は、[クラウドファイルの整合性を確認する](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)で同じように比較する方法を紹介しています。

**[RcloneViewをダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linuxで無料。

**出典：** [rclone：Dropboxバックエンド](https://rclone.org/dropbox/) · [rclone：クラウドストレージシステムの概要](https://rclone.org/overview/)

---

**関連ガイド：**

- [フォルダー内容の比較](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [同期ジョブの作成](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Dropboxのレート制限とAPIエラーの修正](https://rcloneview.com/support/blog/fix-dropbox-rate-limit-api-errors-rcloneview)
- [クラウドファイルの整合性を確認する](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)
- [Dropbox BusinessをGoogle Workspaceへ移行](https://rcloneview.com/support/blog/migrate-dropbox-business-to-google-workspace-rcloneview)

<CloudSupportGrid />
