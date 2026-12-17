---
slug: onedrive-config-403-forbidden-failed-to-query-drives-rcloneview
title: "アカウント追加時の OneDrive \"403 Forbidden\" / \"Failed to query available drives\" — 欠けているドライブ ID を補って解決"
authors:
  - jay
description: "RcloneView や rclone で個人用 OneDrive アカウントを追加するときの \"403 Forbidden\" / \"Failed to query available drives\" を解決：drive_id と drive_type を追加します。"
keywords:
  - 'アカウント追加時の OneDrive "403 Forbidden" / "Failed to query available drives"'
  - rclone onedrive Failed to query available drives 403
  - rclone config onedrive 403 Forbidden 個人用アカウント
  - OneDrive me/drives accessDenied rclone
  - rclone onedrive drive_id drive_type personal
  - Graph Explorer で OneDrive のドライブ ID を調べる
  - OneDrive Database Is Read Only serviceReadOnly rclone
  - RcloneView OneDrive リモート追加エラー
  - RcloneView 内蔵 rclone の更新
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - rclone
  - microsoft-365
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# アカウント追加時の OneDrive "403 Forbidden" / "Failed to query available drives" — 欠けているドライブ ID を補って解決

:::tip[クイックアンサー]

- サインインは成功しており、その次の手順が失敗しています。rclone は Microsoft にドライブの一覧を要求しますが、一部の個人用アカウントでは Microsoft が 403 を返し、リモートに `drive_id` が保存されません。
- 解決策：Microsoft Graph Explorer でドライブ ID を一度調べ、リモートに 2 行（`drive_id`、`drive_type = personal`）を追加します。所要時間は約 10 分で、rclone のプロンプトは不要です。内蔵 rclone の更新は 2 つ目に試す方法です。
- リモートの追加と編集、閲覧、手動の Copy ジョブは無料です。その後のバックアップのスケジュール化は Job Scheduling（PLUS）です。

:::

個人のファイルは OneDrive に、それ以外は職場のアカウントに置いていて、両方を 1 つのウィンドウに並べ、ダウンロードせずにファイルを移動したいとします。個人用 OneDrive を追加すると、Microsoft のサインインページは完了と表示しますが、リモートのセットアップは `Failed to query available drives: HTTP error 403 (403 Forbidden)` で止まります。ファイルもパスワードも問題ありません。API 呼び出しが 1 つ拒否されているだけで、回避できます。

<!-- truncate -->

## "Failed to query available drives" の意味

OneDrive リモートを追加すると、rclone は 2 つの段階を実行します。まずブラウザで Microsoft の OAuth サインインを開き、受け取ったトークンを保存します。次に Microsoft Graph を呼び出して、アカウントがアクセスできるドライブの一覧（`/me/drives`）を取得し、正しい `drive_id` と `drive_type` をリモートに保存します。403 はこの 2 つ目の呼び出しから返されます。

2026 年 8 月、rclone フォーラムで複数のユーザーが OneDrive **personal** リモートを作成するときに[このエラーを報告し](https://forum.rclone.org/t/onedrive-config-403-forbidden/54161)、OneDrive for Business のリモートは引き続き動作していました。別のユーザーは本文が `"message":"Database Is Read Only"` と `"code":"serviceReadOnly"` の[同じ 403 を報告し](https://forum.rclone.org/t/onedrive-wizard-fails-to-fetch-me-drives-for-some-accounts/54170)、Graph Explorer で `/me/drives` は失敗する一方 `/me/drive`（自分のドライブ）は動作することを確認しました。rclone のメンテナーは、Microsoft 側で何かが変わったようだと書いています。そのスレッドで rclone の OneDrive セットアップへの変更がマージされました。

同じスレッドのユーザーは、失敗したセットアップでも有効なトークンを持つリモートが残り、`drive_id` と `drive_type = personal` を手で追加すると動作したと報告しています。それが以下の解決策です。

完全なメッセージは通常次のようになります。

```
Failed to query available drives: HTTP error 403 (403 Forbidden) returned body: "{"error":{"code":"accessDenied","message":"Access denied", ...}}"
```

## 原因と解決策

| 原因 | 確認方法 | 解決策 |
|---|---|---|
| Microsoft が個人用アカウントのドライブ一覧（`/me/drives`）を拒否 | ブラウザでのサインイン成功直後にエラーが出て、onedrive.com ではアカウントが正常に開く | リモートに `drive_id` と `drive_type` を追加（ステップ 2–4） |
| 同じ拒否が `Database Is Read Only` / `serviceReadOnly` として報告される | 403 の本文に `serviceReadOnly` が含まれる | 同じ解決策：`/me/drive` のドライブ ID が使える |
| 何も保存されないうちにセットアップが止まった | Remote Manager に、入力したリモート名のカードがない | 内蔵 rclone を更新してリモートを追加し直す（ステップ 5） |
| 自分のクライアント ID で解決すると考えた | **Show advanced options** で `client_id` を入力しても 403 になる | フォーラムのユーザーが自分のクライアント ID でも同じ 403 を報告しています。ドライブ ID の方法を使ってください |

## 手順どおりに解決する

### ステップ 1 — リモートを追加し、失敗箇所を確認する

1. RcloneView で **Remote** タブを開き、**+ New Remote** をクリックして **Microsoft OneDrive** を選びます（[Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) を参照）。
2. **Remote name** を入力します。例：`Personal OneDrive`。詳細フィールドは空のままにします。

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-01.png" alt="リモート名フィールド、Launch CLI Terminal、Show advanced options、Cancel と Add Remote ボタンのある Add Microsoft OneDrive フォーム" class="img-large img-center" />

3. **Add Remote** をクリックし、ブラウザで Microsoft アカウントにサインインします。

ブラウザにサインイン完了と表示された後、403 のメッセージが表示されるはずです。ブラウザ自体にエラーが表示される場合、この記事の解決策は当てはまりません。FAQ を参照してください。

### ステップ 2 — リモートが保存されたか確認する

1. **Remote** タブを開き、**Remote Manager** をクリックします。
2. 入力した名前のカードを探します。
3. 任意で、ウィンドウ下部の **Terminal** タブで確認します。

```
rclone listremotes
rclone config show "Personal OneDrive"
```

`type = onedrive` と `token` の行はあるものの `drive_id` がないリモートが表示されるはずです。リモートがない場合はステップ 5 に進んでください。

### ステップ 3 — Graph Explorer でドライブ ID を調べる

1. Microsoft [Graph Explorer](https://developer.microsoft.com/en-us/graph/graph-explorer) を開き、同じ個人用 Microsoft アカウントでサインインします。
2. リクエストを `GET` に、URL を次のように設定します。

```
https://graph.microsoft.com/v1.0/me/drive
```

3. **Run query** をクリックします。Graph Explorer がファイルの読み取り権限を求めたら、同意してもう一度実行します。
4. レスポンスの `id` の値をコピーし、`driveType` の値を控えます。2026 年 12 月時点で、Microsoft の [Get Drive](https://learn.microsoft.com/en-us/graph/api/drive-get?view=graph-rest-1.0) リファレンスは `/me/drive` をサインインしたユーザーの OneDrive を返す呼び出しとして記載しています。

`"id": "a1b2c3d4e5f6a7b8"` や `"driveType": "personal"` のような値が得られたはずです。

### ステップ 4 — リモートに drive_id と drive_type を追加する

`drive_id` と `drive_type` は rclone の OneDrive オプションです（[rclone ドキュメント](https://rclone.org/onedrive/)：`drive_type` は `personal`、`business`、`documentLibrary` のいずれか）。フォーラムのユーザーはこれらを `rclone.conf` に直接追加しました。

1. **Remote Manager** で、ツールチップが "Back up or restore remotes" のメニューを開き、**Where are my remotes saved?** を選びます。`rclone.conf` のパスが表示され、コピーできます。
2. 編集中にファイルへ書き込みが起きないよう、RcloneView を終了します。
3. テキストエディタ（プレーンテキストモードの TextEdit、メモ帳、または任意のコードエディタ）で `rclone.conf` を開き、リモートのセクションを見つけます。その下に 2 行を追加します。

```
[Personal OneDrive]
type = onedrive
token = {...leave as it is...}
drive_id = a1b2c3d4e5f6a7b8
drive_type = personal
```

4. ファイルを保存し、RcloneView を再び起動します。

リモートが Explorer ペインで OneDrive のフォルダーとともに開き、パスバー（breadcrumb）にドライブの空き容量が表示されるはずです。

### ステップ 5 — 方法 B：内蔵 rclone を更新してリモートを追加し直す

リモートが保存されなかった場合や、ファイルを編集したくない場合に使います。

1. ウィンドウ下部のフッターで rclone のバージョンを確認します。
2. **Settings** タブで **Rclone Connections** をクリックし、**Embedded Rclone** の横の **Self Update** をクリックします（[RcloneView で Rclone Connections を管理する](https://rcloneview.com/support/howto/rcloneview-basic/connection-manager) を参照）。**Update Embedded Rclone** ダイアログに **Latest stable version** と **Latest beta version** が表示されます。**Install Stable \{version\}** をクリックします。
3. ステップ 1 を繰り返します。

セットアップが正常に終わるか、同じ 403 が出るかのどちらかになります。新しい rclone でアカウントの結果が変わるかどうかはわからないため、確実な解決策ではなく試す価値のある選択肢の 1 つと考えてください。それでも 403 が出る場合は、ステップ 3 と 4 を使ってください。Linux では、RcloneView は同梱の rclone を更新できず、ユーザーが所有する rclone バイナリのみ更新できます。

## 解決したことを確認する

1. OneDrive リモートのフォルダーをいくつか閲覧します。ファイルが多いフォルダーも含めてください。
2. 2 つ目のペインで職場のリモートを開きます。**Home** タブで **Copy** をクリックし、職場アカウントのテストフォルダーをソースに、個人用 OneDrive のフォルダーを宛先に選んで **Dry run** を実行します。プレビューにコピー対象が一覧表示されたら **Run** をクリックします。
3. **Transfer** タブを確認します。ジョブが終わると、**Completed at** 列に終了時刻が表示されます。

<RvCta title="リモートを一度直せば、アカウント間でコピーできます" subtitle="RcloneView は個人用と職場用の OneDrive を並べて表示し、PC にダウンロードせずに両者の間でコピーします。" bullets={["rclone CLI と同じ rclone.conf", "毎回のコピー前に Dry run でプレビュー", "Job Scheduling（PLUS）で毎晩実行"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 次回に備える

- **動作するリモートのコピーを残しておく。** Remote Import & Export（PLUS — 14 日間の無料トライアルに含まれ、この機能には独自の 7 日間トライアルもあります）の **Export remotes to a file…** でエクスポートします。ファイルを共有する予定がある場合にのみ **Leave out passwords and tokens** をオンにしてください。後で別の PC にリモートを追加するときは、セットアップをやり直す代わりにファイルをインポートします。
- **コピーの前にプレビューする。** Dry run は無料です。ジョブのソースや宛先を変更するたびに使いましょう。
- **スケジュール化する。** Job Scheduling（PLUS）は、ジョブダイアログの **Scheduling** ステップからコピーを毎日実行します。[Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution) を参照してください。

## まだ解決しない場合

ログを収集します：**Settings** > **Embedded Rclone** で **Enable rclone Logging** をオンにし、**Log level** を `DEBUG` に設定して **Restart Embedded Rclone** をクリックし、リモートを追加し直してから **Open log folder** でファイルを見つけます。[RcloneView フォーラム](https://forum.rcloneview.com)に投稿する前に、トークンと ID を削除してください。

## FAQ

**OneDrive for Business でも起きる問題ですか？** フォーラムのテスターは、個人用リモートが失敗する中でも Business リモートは作成できました。Business アカウントには別のエラーがあります。関連ガイドの "Need admin approval" の記事を参照してください。

**rclone.conf を編集するとファイルに影響しますか？** いいえ。このファイルは接続情報だけを保存しています。OneDrive の内容には触れません。

**ブラウザにエラーが表示され、サインイン完了と出ません。** その場合はドライブの照会ではなく、トークンの段階で失敗しています。アカウントを確認してから、[invalid_grant ガイド](https://rcloneview.com/support/blog/onedrive-invalid-grant-aadsts-token-revoked-fix-rcloneview)を参照してください。

## 無料の機能と PLUS が必要な機能

- New Remote、Remote Manager、**Where are my remotes saved?**、Terminal：無料。
- 手動で実行する Copy と Sync のジョブ、Dry run、Job History：無料。
- Job Scheduling：PLUS。
- Remote Import & Export：PLUS（FREE では 7 日間のトライアル）。
- PLUS の機能は 14 日間の無料トライアルに含まれます。[料金](https://rcloneview.com/src/pricing.html)を参照してください。

## 次のステップ

両方のアカウントを接続したら、ファイルを移しましょう。[退職しますか？職場の OneDrive ファイルを個人用 OneDrive にコピーする](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview)でジョブの手順を説明しています。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料。

**出典：** [rclone フォーラム：OneDrive config 403 Forbidden](https://forum.rclone.org/t/onedrive-config-403-forbidden/54161) · [rclone フォーラム：OneDrive wizard fails to fetch me/drives](https://forum.rclone.org/t/onedrive-wizard-fails-to-fetch-me-drives-for-some-accounts/54170) · [rclone OneDrive ドキュメント](https://rclone.org/onedrive/) · [Microsoft Graph：Get Drive](https://learn.microsoft.com/en-us/graph/api/drive-get?view=graph-rest-1.0)

---

**関連ガイド：**

- [RcloneView でリモートストレージを追加・管理する](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [退職しますか？職場の OneDrive ファイルを個人用 OneDrive にコピーする](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview)
- [OneDrive for Business 接続時の "Need admin approval" — 管理者の同意または独自アプリで解決](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)
- [rclone リモートを新しい PC に移す：リモートのインポート / エクスポート](https://rcloneview.com/support/blog/move-rclone-remotes-to-a-new-pc-import-export-rcloneview)

<CloudSupportGrid />
