---
slug: copy-files-from-a-university-hpc-or-lab-server-without-the-command-line-rcloneview
title: "コマンドラインを使わずに大学の HPC クラスターや研究室サーバーからファイルをコピーする — RcloneView"
authors:
  - morgan
description: "RcloneView で大学の HPC クラスターや研究室サーバーのファイルをノートパソコンや OneDrive にコピーします。SFTP・SMB の設定、SSH 鍵ログイン、ドラッグ＆ドロップを解説します。"
keywords:
  - コマンドラインを使わずに大学の HPC クラスターや研究室サーバーからファイルをコピー
  - HPC クラスターからノートパソコンへファイルをダウンロード
  - HPC ファイル転送 GUI
  - 研究者向け SFTP クライアント
  - 研究室サーバーのファイルを OneDrive にコピー
  - SSH 鍵 SFTP ログイン GUI
  - クラスター データ転送ノード SFTP
  - SMB 研究室共有 ファイルコピー
  - RcloneView SFTP
tags:
  - RcloneView
  - sftp
  - smb
  - onedrive
  - university
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# コマンドラインを使わずに大学の HPC クラスターや研究室サーバーからファイルをコピーする — RcloneView

:::tip[クイックアンサー]

- クラスターのファイル転送ノードを SFTP リモートとして（研究室のファイル共有なら SMB として）RcloneView に追加し、自分のディスクや OneDrive と並べて開き、結果をドラッグします。
- 全 4 ステップです。転送ホスト名、ポート、ユーザー名、クラスターに登録済みの SSH 鍵を用意してください。コピー自体にターミナルは不要です。
- 接続、閲覧、プレビュー、ドラッグ＆ドロップはすべて無料です。スケジュールでコピーを繰り返すには Job Scheduling（PLUS）が必要です。

:::

夜のうちにジョブが終わり、クラスターのフォルダーに 40 GB の結果があります。グループミーティングの前にノートパソコンにグラフが必要で、生の出力は大学の OneDrive に入れなければなりません。クラスターのガイドの答えは `scp` と `rsync` ですが、両方のフォルダーを見ながらドラッグしたいところです。

<!-- truncate -->

## 始める前に

- **ログインノードではなく転送ホスト。** 多くのクラスターには、ファイル移動専用のマシンが別にあります。たとえば USC の研究計算センターは、`hpc-transfer1.usc.edu` または `hpc-transfer2.usc.edu` に接続するよう案内しています（[CARC ガイド](https://www.carc.usc.edu/user-guides/research-data-management/transferring-data/transferring-data-gui)、2026 年 12 月時点）。お使いのクラスターのガイドで「transferring data」を探し、ホストとポートを控えてください。
- **クラスターが受け付ける SSH 鍵。** 作成と登録の方法はクラスターのガイドに書かれています。通常は一度だけの作業で、コマンドが必要な場合もあります。
- **VPN 接続** — 学外からサーバーに到達できない場合に必要です。
- **データを移動する許可。** USC のガイドは、可能な限り機密情報を除くよう求めています。ノートパソコンやクラウドに移す前に、自分のデータの規則を確認してください。
- **RcloneView 1.7 以降** — Windows、macOS、Linux のいずれかのパソコンで使います。外部からクラスターに接続するデスクトップアプリなので、クラスターには何もインストールしません。

### パスワード、鍵、それとも Duo？

できれば鍵を使ってください。接続のたびに Duo などの第 2 要素を求めるクラスターもあります。転送ツールは複数の接続を開くことがあり、対話型のプロンプトが手元に表示されないこともあります。USC のガイドでは Duo が必須とされているため、お使いのクラスターが SFTP で鍵認証を提供しているか、その後もプロンプトが出るかを確認してください。

## ステップ 1 — サーバーをリモートとして追加する

**クラスターまたは Linux の研究室サーバーの場合（SFTP）：**

1. **Remote** タブで **+ New Remote** をクリックし、**SFTP** を選びます。
2. **Remote name:** `Cluster` など、見てわかる名前を入力します。
3. **host:** 転送ノードを入力します（例：`transfer.hpc.example.edu`）。 **port:** ガイドに別の指定がなければ `22` です。
4. **user:** クラスターのユーザー名です。メールアドレスとは異なる場合があります。
5. **pass** は空のままにします。**Show advanced options** をクリックし、`key_file` に秘密鍵のパスを入力します（例：`C:\Users\you\.ssh\id_ed25519` または `~/.ssh/id_ed25519`）。`.pub` ファイルではなく秘密鍵を選んでください。
6. **Add Remote** をクリックします。

鍵にパスフレーズがある場合：2026 年 12 月時点の [rclone の SFTP ページ](https://rclone.org/sftp/)によると、新しい OpenSSH 形式のパスフレーズ付き鍵は ssh-agent 経由でしか読み込めません。その場合は、パソコンのエージェントに鍵を読み込み、`key_file` と **pass** を両方とも空にしてください。

**Windows 形式の研究室共有の場合（SMB）：**

1. **+ New Remote** をクリックし、**SMB / CIFS** を選びます。
2. **host**、**user**、**pass** を入力します。**port** は `445` のままにします。
3. IT 部門からドメインを指定されている場合は、**domain** の `WORKGROUP` を大学のドメインに置き換えます。
4. **Add Remote** をクリックします。

サーバーが Explorer ペインに開きます。SFTP リモートはホームディレクトリから、SMB リモートは共有の一覧から始まります。基本の入力欄は [SFTP ガイド](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)で説明しています。

## ステップ 2 — ファイルの保存先を開く

1. サーバーは右側のペインに置いたまま、結果のフォルダーに移動します。
2. **パソコンへ：** 左側のペインで **Local Disk** タブを開き、フォルダーを選びます。
3. **OneDrive へ：** 左側のペインで **+**、続いて **New Remote** をクリックし、**Microsoft OneDrive** を選びます。名前を入力して **Add Remote** をクリックします。ブラウザーのウィンドウが開くので、大学のアカウントでログインします。
4. 今回の実行用のフォルダーを作ります。右クリックして **New Folder** を選びます。

両方の場所が隣り合って表示され、ストレージが情報を返す場合はペインの上部に空き容量が表示されます。

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-01.png" alt="Windows 版 RcloneView の 2 つの Explorer ペイン。左は写真 12 枚の Google Drive フォルダー、右は写真 6 枚の SFTP サーバーのフォルダーで、それぞれフォルダーツリーと空き容量が表示されている" class="img-large img-center" />

スクリーンショットはデモ用の SFTP サーバーと Google Drive です。クラスターと OneDrive も同じ 2 つのペインに並びます。

OneDrive でログイン画面の代わりに承認メッセージが表示される場合、大学が外部アプリを制限しています。[OneDrive for Business 接続時の「Need admin approval」](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)をご覧ください。

## ステップ 3 — プレビューして必要なものを選ぶ

1. サーバーのペインで画像または PDF をクリックします。50 MB までのファイルなら、一覧の横にプレビューが開きます。
2. コピーするファイルを選択します。**Ctrl + Click** で 1 つずつ、**Shift + Click** で範囲を選べます。
3. フォルダー全体の場合は、ノートパソコンのディスクを使う前に、右クリックして **Get Size** を選びます。

一覧で選択した項目にチェックが付きます。

<img src="/support/images/en/captures/windows/file-preview-win-dark-01.png" alt="SFTP サーバー上の画像が 1 つ選択され、ウィンドウの右端にプレビューが開いている RcloneView" class="img-large img-center" />

## ステップ 4 — ファイルをドラッグする

1. 選択したファイルをサーバーのペインからコピー先のペインへドラッグします。
2. 確認のポップアップが出たら、コピーを承認します。
3. 下部の **Transfer** タブで進行状況を確認します。

異なる 2 つのリモート間のドラッグは **コピー** で、元のファイルはサーバーに残ります。同じリモート内のドラッグは **移動** になるため、両方のペインにクラスターを表示しているときは注意してください。

**Transfer** タブに、ファイルごとの行を含む **Copy** の項目が表示されます。

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-02.png" alt="ドラッグ＆ドロップによるコピー後の RcloneView。両方のペインに 12 個のファイルがあり、Transfer タブには 100% で Success と表示された Copy ジョブとファイルごとの行が並んでいる" class="img-large img-center" />

スクリーンショットは逆方向、つまり Google Drive からデモサーバーへのコピーです。その方向でも操作は同じで、入力ファイルやスクリプトをパソコンからサーバーのペインへドラッグします。

クラスターから OneDrive へコピーするときは、お使いのパソコンが処理を行います。コピーが終わるまでスリープさせず、VPN が必要な場合は接続したままにしてください。

## うまくいったか確認する

1. **Transfer** タブに **Success** と 100% が表示されるはずです。**Failed/Canceled** フィルターは空のはずです。
2. 両方のペインのフッターで、ファイル数と合計サイズを比べます。
3. 大きなフォルダーの場合は、両側で同じフォルダーを開き、**Home** タブの **Compare** をクリックします。**Show left-only files** と **Show right-only files** で、片側に足りないものがわかります（[フォルダーの内容を比較する](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)）。
4. クラスターのスクラッチ領域を片付ける前に、この確認を済ませてください。

<RvCta title="クラスターとノートパソコンを並べて表示" subtitle="SFTP で転送ノードに接続し、結果をプレビューして、自分のディスクや OneDrive にドラッグできます。" bullets={["フォーム入力で SSH 鍵ログイン", "サーバーとクラウド間のドラッグ＆ドロップ", "Windows、macOS、Linux で無料"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## さらに進める

毎日同じフォルダーに新しい結果が入るなら、コピーをジョブとして保存しましょう。両方のフォルダーを開き、**Home** タブの **Copy** をクリックし、ジョブに名前を付けて **Save to Jobs** をクリックします。手動での実行は無料で、すでにあり変更のないファイルはスキップされます。

自分で操作せずに実行するには、ジョブのスケジュール設定のステップで **Job Scheduling**（PLUS — 14 日間の無料トライアルに含まれます）を追加します。その時刻に RcloneView が起動していて、プロンプトなしでログインできる必要があります。これも鍵を使う理由の 1 つです。スクリプトが同じ名前のファイルを上書きする場合は、**Keep old versions**（PLUS）が以前のコピーを置き換えずに日付付きのフォルダーへ移します。

何かをスケジュールする前に、クラスターが無人転送を許可しているか確認してください。

## うまくいかないとき

| 症状 | 原因 | 対処 |
|---|---|---|
| **Sign-in failed** と表示され、「ssh: unable to authenticate」「no supported methods remain」とある | ユーザー名やパスワードの誤り、未登録の鍵、または第 2 要素を必須とするサーバー | **Edit Remote** をクリックし、`user` と `key_file` を確認する。クラスターで Duo が必要なら、鍵認証の SFTP についてサポートに問い合わせる（[鍵に関するその他の対処](https://rcloneview.com/support/blog/fix-sftp-public-key-authentication-errors-rcloneview)） |
| 接続がタイムアウトする | 学外から VPN なしで接続している、またはホストかポートが違う | VPN に接続し、ガイドに記載の転送ノードを使う（[タイムアウトの対処](https://rcloneview.com/support/blog/fix-sftp-connection-refused-timeout-rcloneview)） |
| ほかでは使える鍵がここでは使えない | パスフレーズ付きで、新しい OpenSSH 形式になっている | ssh-agent に読み込み、`key_file` を空にする |
| ホームフォルダーは見えるがプロジェクトフォルダーが見えない | プロジェクト領域やスクラッチ領域は、ホームディレクトリの外にあることが多い | フルパスを問い合わせて Path Bar に入力する。開けない場合は、ホームフォルダーにリンクを作ってもらえるかサポートに依頼する |
| 一部のファイルだけ失敗し、残りは届く | サーバー上で自分のアカウントに読み取り権限がない | 所有者に読み取り権限を依頼し、そのファイルをもう一度コピーする |

RcloneView 1.6 以降は、パスワードを一度だけ確認し、サーバーに拒否されると停止します。再試行を続けないので、1 回の入力ミスで試行回数を使い切ってアカウントがロックされることはありません。**Retry** をクリックする前に、入力内容を直してください。

## よくある質問

**代わりにクラスターに RcloneView をインストールできますか？** いいえ。画面が必要なデスクトップアプリです。自分のパソコンで実行して接続してください。

**本物のサーバーと通信しているか確認しますか？** 既定では確認しません。[ドキュメント](https://rclone.org/sftp/)の説明のとおり、rclone は `known_hosts_file` オプションを設定しない限り、サーバーのホスト鍵を検証しません。セキュリティポリシーで求められている場合は設定してください。

**サーバーから別のサーバーへ直接コピーできますか？** はい。それぞれをリモートとして開き、ペイン間でドラッグします。データはお使いのパソコンを経由します。

## 無料の機能と PLUS が必要な機能

- SFTP、SMB、OneDrive のリモート：無料
- Explorer、ファイルプレビュー、ドラッグ＆ドロップ：無料
- Folder Compare と手動で実行する Copy ジョブ：無料
- Job Scheduling：PLUS
- Keep old versions：PLUS

PLUS の機能は 14 日間の無料トライアルに含まれます。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

クラスターから結果を取り出したら、2 つ目の保管場所を用意しましょう：[研究データをオフサイトにバックアップし、チェックサムで検証する](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview)。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料。

**出典：** [USC CARC：グラフィカルユーザーインターフェイスによるデータ転送](https://www.carc.usc.edu/user-guides/research-data-management/transferring-data/transferring-data-gui) · [rclone SFTP バックエンド](https://rclone.org/sftp/) · [rclone SMB バックエンド](https://rclone.org/smb/)

---

**関連ガイド：**

- [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [RcloneView でのファイル管理](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage)
- [研究データを S3 または Backblaze B2 にオフサイトバックアップし、すべてのファイルをチェックサムで検証する](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview)
- [Copy、Sync、Move の違い：ファイルを削除するのはどれ？](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)

<CloudSupportGrid />
