---
slug: google-workspace-to-personal-google-drive-leaving-company-rcloneview
title: "Workspace から個人の Google Drive へ: アカウントが閉鎖される前にファイルをコピーする — ステップバイステップ"
authors:
  - tayson
description: "RcloneView で Workspace から個人の Google Drive へ。アカウントが閉鎖される前に、持ち出してよいファイルを自分の Drive と外付けディスクに 1 回の実行でコピーします。"
keywords:
  - "Workspace から個人の Google Drive へ: アカウントが閉鎖される前にファイルをコピー"
  - Google Workspace から個人の Google Drive へ
  - Google Drive の仕事用アカウントを個人の Gmail に移行
  - 退職 Google Drive ファイル
  - Google Workspace のファイルを個人アカウントにコピー
  - 組織外にオーナー権限を譲渡できない Google Drive
  - 2 つの Google Drive アカウント間でファイルを移動
  - Google Drive を 2 つのコピー先にコピー
  - RcloneView Google Workspace
tags:
  - RcloneView
  - google-drive
  - workspace
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Workspace から個人の Google Drive へ: アカウントが閉鎖される前にファイルをコピーする — ステップバイステップ

:::tip[クイックアンサー]

- Google では仕事用ファイルのオーナー権限を個人アカウントに渡せないため、コピーを作成します。両方の Google アカウントを RcloneView に追加し、持ち出してよいフォルダーを個人の Drive に **Copy** します。もう 1 つコピーが欲しい場合は、同じ実行で外付けディスクにもコピーできます。
- 6 つのステップで、ターミナルは不要です。必要なのは、勤務先の了承、まだサインインできる仕事用アカウント、そしてサードパーティ製アプリをブロックしていない Workspace 管理者です。
- リモート、複数のコピー先へのコピー、Dry run、Folder Compare は無料です。最終出社日までスケジュールでコピーを繰り返すには Job Scheduling (PLUS) が必要です。

:::

退職届を出したあなたの仕事用 Drive のどこかには、自分のものがあります。給与明細、資格証明書、推薦状、持ち出してよいと上司が認めたポートフォリオなどです。IT 部門がアカウントを閉鎖すれば、そこに入る手段も同時になくなります。

<!-- truncate -->

## オーナーを変更するだけでは済まない理由

| 方法 | Google の説明 | この作業に合うか |
|---|---|---|
| Drive の共有ダイアログの**オーナー権限の譲渡** | 仕事用または学校用アカウントでは、組織内のユーザーにのみオーナー権限を譲渡できます([Google ドライブ ヘルプ](https://support.google.com/drive/answer/2494892)) | いいえ。Gmail アドレスは組織外です |
| 管理者がファイルを移す | 管理者は退職者のファイルを組織内の別のユーザーに割り当て直せますが、外部アカウントには割り当てられません([Google Workspace ヘルプ](https://support.google.com/a/answer/1247799)) | いいえ。ただし、チームがファイルを引き継ぐ方法です |
| Google データ エクスポート(Takeout) | データをアーカイブとして書き出します([Google アカウント ヘルプ](https://support.google.com/accounts/answer/3024190)) | はい。アーカイブを展開してアップロードし直す手間が構わなければ |
| アカウントからアカウントへコピー | 個人アカウントが所有する新しいファイルができます | はい。以下の手順で行います |

いずれも 2026 年 12 月時点の情報です。

## 始める前に

- **許可を得ます。** 会社のポリシーに従い、判断に迷うフォルダーは人事部に書面で確認してください。顧客データ、ソースコード、社内文書は、通常は会社に残します。
- **持ち出してよいフォルダーを書き出します。** 例: `Personal/Payslips`、`Portfolio-approved`。
- **空き容量を確認します。** Google アカウントには最大 15 GB が含まれ、Gmail、ドライブ、フォトで共有されます([Google One ヘルプ](https://support.google.com/googleone/answer/9312312)、2026 年 12 月時点)。
- **RcloneView 1.7 以降を用意します。** Windows、macOS、Linux に対応しています。この作業に使ってよいコンピューターで実行してください。

コピーを確認したり IT 部門に相談したりする時間が取れるよう、数日早めに終えましょう。ファイルはお使いのコンピューターのインターネット接続を経由します。RcloneView が一方のアカウントから読み取り、もう一方にアップロードします。

## ステップ 1 — 仕事用アカウントを読み取り専用で接続

1. **Remote** タブで **New Remote** をクリックし、**Google Drive** を選びます。
2. `WorkDrive` のような **Remote name** を入力します。
3. **Show advanced options** をクリックし、rclone の `scope` オプションを `drive.readonly` に設定します。rclone はこれをファイルのメタデータと内容への読み取り専用アクセスと説明しているため([rclone ドキュメント](https://rclone.org/drive/))、RcloneView で何をしても会社のファイルが変更されたり削除されたりすることはありません。
4. **Add Remote** をクリックし、ブラウザーで仕事用アカウントにサインインしてアクセスを許可します。

Explorer ペインに仕事用の Drive が表示されるはずです。

**Google にサインインを拒否された場合は、** 管理者がサードパーティ製アプリを制限している可能性があります。Workspace の管理者はアプリによる Drive データへのアクセスをブロックでき、表示されるメッセージも変更できます([Google Workspace ヘルプ](https://support.google.com/a/answer/7281227))。IT 部門にアプリの承認を依頼するか、ファイルを渡してもらってください。

リモートが rclone の共有クライアント ID を使う、という案内がダイアログに表示されることもあります。少量のコピーなら `client_id` は空のままで構いません。大量にコピーする場合は、[自分のクライアント ID を作成](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)してください。

## ステップ 2 — 個人アカウントを接続

1. もう一度 **New Remote** をクリックし、**Google Drive** を選んで、名前を `MyDrive` にします。
2. 詳細オプションはそのままにします。このリモートにはファイルの書き込みが必要です。
3. **Add Remote** をクリックし、ブラウザーで個人の Gmail アドレスを選びます。そのまま仕事用アカウントに進んでしまう場合は、アクセスを許可する前に Google のページでアカウントを切り替えてください。

これでリモートが 2 つになります。サインインの詳しい手順は [Auto Login ガイド](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)をご覧ください。

## ステップ 3 — 2 つを並べて開き、サイズを確認

1. 左ペインで `WorkDrive`、右ペインで `MyDrive` を開きます。
2. 左ペインで、書き出したフォルダーを 1 つずつ右クリックし、**Get Size** を選びます。
3. 合計を、右ペインのパスバーに表示される空き容量と比べます。
4. 右ペインで右クリックし、**New Folder** を選んで、たとえば `From-Work-2026` という名前を付けます。

画面は次のようになります。ここでは左が Google Drive、右が MEGA です。

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="左ペインに Google Drive のフォルダー、右ペインに MEGA のフォルダーを表示し、各パスバーに空き容量が出ている Windows 版 RcloneView" class="img-large img-center" />

Google ドキュメント、スプレッドシート、スライドは rclone が事前にサイズを読み取れないため([rclone ドキュメント](https://rclone.org/drive/))、容量に余裕を持たせてください。

## ステップ 4 — 1 つのコピーに 2 つのコピー先を設定

1. **Home** タブで **Copy** をクリックします。
2. **Configure Storage** で **Source** の横にあるフォルダーアイコンをクリックし、書き出したフォルダーを選びます。例: `WorkDrive:Personal`。
3. **Destination** を `MyDrive:From-Work-2026/Personal` に設定します。
4. 任意: **Add Destination** をクリックし、外付けディスクのフォルダーを選びます。1 回の実行で両方にコピーされます。
5. **Next** をクリックします。

次の画面は **Sync** ダイアログの **Configure Storage** ステップで、コピー先の下に **Add Destination** があります。今回の作業では **Copy** を選んでください。オレンジ色の警告は Sync に関するもので、Sync はコピー先をコピー元に一致させるため、コピー先のファイルを削除することがあります。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Source が Google Drive、Destination が MEGA の RcloneView の Sync ダイアログ、Configure Storage ステップ。Add Destination ボタンと、同期でコピー先のデータが削除される場合があるという警告が表示されている" class="img-large img-center" />

## ステップ 5 — フィルターを確認し、Dry run を実行

1. **Advanced Settings** では既定値のまま **Next** をクリックします。
2. **Filtering Settings** で、定義済みの **Google Docs** フィルターを確認します。チェックが入っているとそれらのファイルは除外されます。含めるにはチェックを外してください。
3. 会社のものであるサブフォルダーを除外するには、`Clients/` のようなカスタムルールを追加します。その名前のフォルダーがすべて除外されます。
4. **Dry run**、続いて **See details** をクリックし、会社に残すべきものが一覧に含まれていないか確認します。

次のような概要が表示されるはずです。転送される容量と、削除されるファイルが 0 件であることがわかります。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="7 MB が転送され、0 ファイルと 0 ディレクトリが削除され、10 件中 10 件のファイルが転送されると表示された RcloneView の Dry run 結果。See details、Cancel、Run がある" class="img-large img-center" />

Google ドキュメント、スプレッドシート、スライドは転送の途中で書き出され、既定では `docx`、`xlsx`、`pptx` になります([rclone ドキュメント](https://rclone.org/drive/))。編集できるファイルが手に入りますが、元のファイルのコメントのやり取りや変更履歴は含まれません。

## ステップ 6 — 実行する

1. Dry run の結果で **Run** をクリックします。プレビューしたジョブがそのまま実行されます。
2. 項目に **Completed at** の時刻が表示されるまで **Transfer** タブで見守ります。
3. 書き出した次のフォルダーについてステップ 4 と 5 を繰り返すか、ダイアログで **Save to Jobs** をクリックして、2 回目の実行用に設定を保存します。

個人の Drive にフォルダーが表示されるはずです。

## うまくいったか確認する

1. 左に仕事用フォルダー、右にそのコピーを開き、**Home** タブで **Compare** をクリックします。
2. **Show left-only files** をオンにします。ここに表示されるものはまだコピーされていません。選択して **Copy right** をクリックします。
3. 書き出された Google ファイルは、形式が変わったため差分として表示されることがあります。2、3 個開いて、正しく読めるか確かめてください。
4. 外付けディスクについても同じように確認します。

<RvCta title="自分のファイルを持っていく" subtitle="仕事用と個人の Google Drive を 1 つのウィンドウで開き、一覧をプレビューして、自分の Drive と外付けディスクに 1 回の実行でコピーできます。" bullets={["2 つの Google アカウントを並べて表示", "1 回のコピーで複数のコピー先へ", "退職まで繰り返し: Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## さらに活用する

退職まで数週間あり、許可されたファイルがまだ変わる場合は、コピーをジョブとして保存し、Job Scheduling (PLUS — 14 日間の無料トライアルに含まれます)に実行を任せましょう。ジョブのスケジュール設定ステップで **Simple** と **Every week** を選びます。その時刻に RcloneView が起動している必要があります([スケジュールのガイド](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution))。

コピーを繰り返すと、個人の Drive にある古いバージョンは置き換えられます。残しておくには、**Advanced Settings** で **Keep old versions** (PLUS) をオンにします。置き換えられたファイルは日付付きのバックアップフォルダーに移動します。

最終日に **Remote Manager** を開き、`WorkDrive` の **Delete** をクリックします。削除されるのは接続だけで、ファイルは削除されません。

## うまくいかないとき

| 症状 | 原因 | 対処法 |
|---|---|---|
| 仕事用アカウントのサインインが Google にブロックされる | 管理者がサードパーティ製アプリを制限している | IT 部門に承認を依頼するか、ファイルを渡してもらう |
| コピーにドキュメントやスプレッドシートがない | 定義済みの **Google Docs** フィルターにチェックが入っていた | チェックを外して再実行する |
| 個人の Drive がいっぱいでアップロードが止まる | 無料の容量を使い切った | 大きなフォルダーは外付けディスクに送るか、[Google の保存容量がいっぱいのとき](https://rcloneview.com/support/blog/google-storage-full-move-drive-files-to-another-cloud-rcloneview)を参照 |
| "Google Drive daily upload limit reached" | Google が許可するアップロードは、ユーザーごとに 24 時間で 750 GB です([Google Workspace ヘルプ](https://support.google.com/a/answer/172541)、2026 年 12 月時点) | 1 日後にジョブを再実行する。コピー済みのファイルはスキップされます |

## FAQ

**この作業をしたことは勤務先にわかりますか?** わかるものと考えてください。Google の管理コンソールには、組織のデータにアクセスしたサードパーティ製アプリが一覧表示されます([Google Workspace ヘルプ](https://support.google.com/a/answer/7281227))。

**共有ドライブはどうなりますか?** 共有ドライブのファイルは組織のものなので、このガイドでは扱いません。

## 無料の機能と PLUS が必要な機能

- Google Drive のリモート、2 ペインの Explorer、**Get Size**: 無料。
- 複数のコピー先へのコピー、フィルター、Dry run: 無料。
- Folder Compare と Job History: 無料。
- Job Scheduling: PLUS。
- Keep old versions: PLUS。

PLUS の機能は 14 日間の無料トライアルに含まれます。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

個人の Drive を別の場所にもバックアップし続けるには、[Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) を参考に、繰り返し実行できるジョブを設定してください。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料。

**出典:** [Google ドライブ ヘルプ: 別のユーザーをファイルのオーナーにする](https://support.google.com/drive/answer/2494892) · [Google Workspace ヘルプ: 管理者としてドライブのファイルを新しいオーナーに移行する](https://support.google.com/a/answer/1247799) · [Google Workspace ヘルプ: データにアクセスするアプリを制御する](https://support.google.com/a/answer/7281227) · [rclone: Google Drive](https://rclone.org/drive/)

---

**関連ガイド:**

- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Google の保存容量がいっぱい? Drive のファイルを別のクラウドへ移動する](https://rcloneview.com/support/blog/google-storage-full-move-drive-files-to-another-cloud-rcloneview)
- [退職が決まったら? 会社の OneDrive のファイルをコピー](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview)

<CloudSupportGrid />
