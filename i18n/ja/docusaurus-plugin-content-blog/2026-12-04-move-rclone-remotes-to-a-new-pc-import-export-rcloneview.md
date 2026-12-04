---
slug: move-rclone-remotes-to-a-new-pc-import-export-rcloneview
title: "rclone のリモートを新しい PC へ移す：リモートのインポート / エクスポート — ステップバイステップ"
authors:
  - robin
description: "RcloneView のリモートのインポート / エクスポートで rclone のリモートを新しい PC へ。rclone.conf を読み込み、名前の重複を整理し、必要な所だけ再ログインします。"
keywords:
  - rclone リモート 新しい PC へ移す
  - rclone リモート インポート エクスポート
  - rclone 設定 別のマシンへ移行
  - rclone.conf 新しいパソコンへコピー
  - RcloneView Import remotes from a file
  - 新しいノート PC rclone リモート Google Drive OneDrive S3
  - パスワードとトークンなしで rclone リモートをエクスポート
  - rclone 設定ファイルの場所
  - empty token found rclone config reconnect
  - RcloneView Remote Manager インポート
tags:
  - RcloneView
  - rclone
  - migration
  - feature
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# rclone のリモートを新しい PC へ移す：リモートのインポート / エクスポート — ステップバイステップ

:::tip[クイックアンサー]

- 古いマシンから `rclone.conf` を取得し（RcloneView からエクスポートするか、rclone CLI が使うファイルをコピー）、新しい PC で **Remote Manager** を開いて **Import remotes from a file…** を選びます。
- 4 ステップで、新しい PC ではターミナル不要です。RcloneView 1.7 以降と、古いマシンのファイルへのアクセスが必要です。
- インポートとエクスポートは Remote Import & Export（PLUS、独自の 7 日間トライアルあり）です。**Undo a recent import** と **Where are my remotes saved?** は無料です。

:::

何年もコマンドラインで rclone を使ってきました。自分のクライアント ID を使う Google Drive リモート、仕事用の OneDrive リモート、アーカイブ用の Amazon S3 バケット。いま机の上には新しい PC があり、`rclone config` を 3 回やり直したり、コピーしたファイルのせいで後から「empty token found」に出会ったりするのは避けたいところです。このガイドでは、すべてのリモートを一度に移し、どこでまだサインインが必要かを正確に示します。

<!-- truncate -->

## 新機能

Windows、macOS、Linux の RcloneView 1.7 以降には Remote Import & Export（PLUS — 14 日間の無料トライアルに含まれ、FREE でも独自の 7 日間トライアルあり）が追加されました。**Remote Manager** に、ツールチップが「Back up or restore remotes」のメニューがあります。どの rclone 設定ファイルでも読み込み、既存のリモートと比較し、リモートごとにどうするかを決められます。リモートをファイルに書き出すこともでき、必要ならパスワードとトークンを除外できます。RcloneView は rclone CLI と同じ `rclone.conf` 形式を使うため、CLI だけのマシンのファイルも、RcloneView からエクスポートしたファイルと同じようにインポートできます。

## 始める前に

- 新しい PC に RcloneView 1.7 以降をインストール（[ダウンロードページ](https://rcloneview.com/src/download.html)）。
- 古いマシンへのアクセス、または USB メモリやアクセスできるフォルダーにあるその `rclone.conf` のコピー。
- 新しい PC が **Embedded Rclone**（既定）に接続されていること。RcloneView が外部の rclone に接続している間はインポートを使えません。
- 古い設定が設定パスワードで暗号化されている場合は、先にそのパスワードを外す準備（ステップ 1 参照）。
- 約 10 分と、再認可する OAuth リモートごとにブラウザーでのサインイン 1 回。

## ステップ 1 — 古いマシンから rclone.conf を取得する

古いマシンに合う方法を選んでください。

**方法 A — 古いマシンで RcloneView 1.7 以降を使っている場合**

1. **Remote** タブを開き、**Remote Manager** をクリックします。
2. ツールチップが「Back up or restore remotes」のメニューボタンをクリックし、**Export remotes to a file…** を選びます。
3. **Leave out passwords and tokens** をどうするか決めます。オンにするとダイアログはファイルを「Safe to share」と表示しますが、新しい PC ではすべての OAuth リモートで再サインインが必要です。オフにするとファイルに有効なトークンが含まれるため、パスワードと同様に扱い、移行が終わったら削除してください。
4. 新しい PC から読める場所にファイルを保存します。

選んだフォルダーにエクスポートしたファイルが表示されるはずです。

<img src="/support/images/en/captures/windows/remote-import-export-win-dark-01.png" alt="Windows の RcloneView：Remote Manager の上に開いた Export remotes ウィンドウ。Leave out passwords and tokens がオンで Safe to share と表示" class="img-large img-center" />

**方法 B — 古いマシンに rclone CLI しかない場合**

1. 古いマシンで `rclone config file` を実行します。[rclone のドキュメント](https://rclone.org/docs/#config-string)のとおり、設定ファイルの場所が表示されます。
2. その `rclone.conf` を USB メモリか共有フォルダーにコピーします。
3. 設定に設定パスワードがある場合（rclone がコマンドのたびにパスワードを尋ねる場合）、先に `rclone config` の `s) Set configuration password` で外してから、もう一度コピーします。RcloneView は暗号化された設定ファイルをインポートしません。

`[gdrive]` や `type = drive` のような行で始まるプレーンテキストの `rclone.conf` が手元にあるはずです。

## ステップ 2 — 新しい PC でインポートを開く

1. 新しい PC の RcloneView で **Remote** タブを開き、**Remote Manager** をクリックします。
2. ツールチップが「Back up or restore remotes」のメニューボタンをクリックします。
3. **Import remotes from a file…** を選び、ステップ 1 の `rclone.conf` を選択します。

ファイル内のすべてのリモートが、新規、同一、「Same name, different settings」に分類された一覧が表示されるはずです。

## ステップ 3 — 名前の重複を整理する

まっさらな新しい PC ではすべてのリモートが新規と表示されるので、決めることはありません。すでにリモートを 1 つか 2 つ手動で追加していれば、一部の名前が重複します。

1. 「Same name, different settings」と表示されたリモートごとに **See what's different** をクリックします。差分は秘密情報を隠すので、共有画面で見ても安全です。
2. 次の 3 つから選びます。
   - **Keep mine** — この PC のリモートをそのまま残します。
   - **Use imported** — ファイルの版に置き換えます。
   - **Keep both** — 既存のものを残し、インポートしたものを横に追加します。
3. インポートを確定します。

インポートしたリモートが **Remote Manager** にカードとして表示され、エクスプローラーペインで開けるはずです。

## ステップ 4 — トークンが除外された所で再サインインする

認証情報がファイルに含まれていたリモートはすぐに開きます。残りは次のとおりです。

1. **Remote Manager** で、Google Drive または OneDrive のカードの **Edit** をクリックします。
2. リモートを再認証し、そのアカウントのブラウザーサインインを完了します。Google Drive では、ファイルに含まれていた `client_id` と `client_secret` をそのまま残し、自分のクライアント ID を使い続けます。リモートにクライアント ID がない場合、RcloneView は **How to create your own client ID** のリンク付きの案内を表示します。
3. Amazon S3 では **Access Key ID** と **Secret Access Key** の欄を確認し、空の値を入力します。

各リモートを開いてフォルダー一覧を表示できるはずです。

## うまくいったか確認する

- 各リモートをエクスプローラーペインで開きます。フォルダー一覧が表示されれば認証情報は有効です。
- RcloneView がどのファイルを使っているか分からない場合は、同じメニューの **Where are my remotes saved?**（無料）が `rclone.conf` のパスを表示し、コピーします。
- 間違ったファイルをインポートした場合は、**Undo a recent import**（無料）が、インポート前に RcloneView が安全なストレージに保存したスナップショットを復元します。

<RvCta title="すべてのリモートを 1 回のインポートで移す" subtitle="RcloneView は手元の rclone.conf を読み込み、違いを表示し、rclone config の質問なしにリモートごとに保持、置換、複製を選べます。" bullets={["Import remotes from a file (PLUS)", "Undo a recent import は無料", "rclone CLI と同じ rclone.conf"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## さらに進める

リモートは設定の半分にすぎません。保存したジョブは別に保管されるので、次に移しましょう。**Job Manager** で、古いマシンの **Export** はジョブを `rclone_jobs_~.json` ファイルに保存し、新しい PC の **Import** がそれを読み込みます。これは Job Import & Export（PLUS、こちらも 7 日間トライアルあり、1.7 より前は無料）です。リモート名が変わらずに移っていれば、インポートしたジョブは正しいリモートを指します。

## うまくいかないとき

| 症状 | 原因 | 対処 |
|---|---|---|
| インポートがファイルを拒否する | 設定が設定パスワードで暗号化されている | 古いマシンでパスワードを外し、もう一度コピーします。[rclone 設定パスワードのエラーを解決](https://rcloneview.com/support/blog/fix-rclone-config-password-errors-rcloneview)を参照 |
| メニューでインポートを使えない | RcloneView が外部の rclone に接続している | **Settings** > **Rclone Connections** で Embedded Rclone に戻します |
| `empty token found - please run "rclone config reconnect gdrive:"` | トークンがファイルから除外された、または書き込まれなかった | リモートの **Edit** をクリックして再サインインします（ステップ 4） |
| 古いリモートで Google のサインインに失敗する | リモートが古い、または削除されたクライアント ID を使っている | 新しいクライアント ID を作成します：[ステップバイステップガイド](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview) |
| インポートしたリモートが残したかったものを置き換えた | 重複時に **Use imported** を選んだ | **Undo a recent import** の後、もう一度インポートして **Keep both** を選びます |

## よくある質問

**rclone.conf をそのまま所定の場所にコピーするだけでもよいですか？** はい。rclone フォーラムの回答はまさにその方法です。rclone をインストールし、`rclone config file` を実行して、古いファイルをそのパスに置きます（[スレッド](https://forum.rclone.org/t/how-to-move-rclone-to-a-new-pc-the-remote-drive-isnt-changing/34244)）。インポートは単純なコピーにないものを加えます。既存のリモートとの差分、リモートごとの選択、そして元に戻す機能です。

**コピーしたトークンは使い続けられますか？** 常にではありません。rclone フォーラムのあるユーザーは、コピーした Google Drive リモートが新しいマシンで動かなかったと[報告](https://forum.rclone.org/t/move-rclone-config-to-another-machine/33472)しており、提案された対処は `rclone config reconnect` でした。移行後にリモートが失敗したら、**Edit** から再サインインしてください。

## 無料の機能と PLUS が必要な機能

- Import remotes from a file / Export remotes to a file：PLUS（Remote Import & Export、7 日間トライアル）。
- Undo a recent import と Where are my remotes saved?：無料。
- Remote Manager、Edit Remote、リモートの閲覧：無料。
- Job Import & Export：PLUS（7 日間トライアル）。
- Send to Mobile：無料。

PLUS 機能は 14 日間の無料トライアルに含まれます。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

リモートを移したら、新しい設定そのものをバックアップしましょう。[RcloneView 設定のバックアップ、復元、移行](https://rcloneview.com/support/blog/config-backup-restore-migrate-rcloneview)で、次の移行に備えてコピーを残す方法を説明しています。

スマートフォンでも同じリモートを使えます。**Remote** タブの **Send to Mobile** が QR コードでリモートを RcloneView Mobile に渡し、無料アプリで 68 のクラウドを閲覧・転送でき、PLUS ではストリーミング、同期、写真のバックアップ、空き容量の確保が加わります。[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) または [App Store](https://apps.apple.com/app/id6773249753) で入手し、[RcloneView Mobile でできること](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)をご覧ください。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料。

**出典：** [rclone：設定ファイルの場所](https://rclone.org/docs/#config-string) · [rclone フォーラム：Move rclone config to another machine](https://forum.rclone.org/t/move-rclone-config-to-another-machine/33472) · [rclone フォーラム：How to move rclone to a new PC](https://forum.rclone.org/t/how-to-move-rclone-to-a-new-pc-the-remote-drive-isnt-changing/34244)

---

**関連ガイド：**

- [RcloneView でリモートストレージを追加・管理する](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [暗号化された Rclone 設定ファイルを使う](https://rcloneview.com/support/tutorials/use-encrypted-rclone-config)
- [RcloneView 設定のバックアップ、復元、移行 — 完全ガイド](https://rcloneview.com/support/blog/config-backup-restore-migrate-rcloneview)
- [rclone 用の Google Drive クライアント ID を自分で作成する — ステップバイステップ（2026）](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)

<CloudSupportGrid />
