---
slug: google-drive-token-has-been-expired-or-revoked-rcloneview
title: "Google Drive \"Token has been expired or revoked\" — トークンが7日で失効する理由と解決策"
authors:
  - morgan
description: "rclone と RcloneView で Google Drive の \"Token has been expired or revoked\" を解決します。Testing 状態の OAuth アプリが7日で失効する理由と、アプリを公開して再ログインする方法を説明します。"
keywords:
  - 'Google Drive "Token has been expired or revoked" - トークンが7日で失効する理由と解決策'
  - '"Token has been expired or revoked" rclone'
  - rclone Google Drive トークン 7日ごとに失効
  - rclone invalid_grant Google Drive
  - Google OAuth アプリ Testing 公開ステータス
  - rclone 用 Google Cloud OAuth アプリを公開
  - rclone config reconnect Google Drive
  - rclone 独自 client ID トークン失効
  - RcloneView Google Drive リモート 再ログイン
  - rclone Google Drive refresh token 取り消し
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - rclone
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google Drive "Token has been expired or revoked" — トークンが7日で失効する理由と解決策

:::tip[クイックアンサー]

- 独自の Google Drive client ID を作成し、OAuth アプリを **Testing** のままにしている場合、Google は7日後にそのログインを失効させます。Google Cloud コンソールでアプリを公開し、リモートに再ログインしてください。
- 5つのステップ: リモートの確認、公開ステータスの確認、公開(または毎週の再ログインを受け入れる)、そして **Edit Remote** から再ログイン。ターミナルは不要です。
- 再ログイン、client ID の案内、自前の SMTP サーバーによるメール通知は無料です。スケジュールジョブ(PLUS)と RcloneView Email Relay(PLUS)は14日間の無料トライアルに含まれます。

:::

アドバイスに従って rclone 用に独自の Google Drive client ID を作成し、すべて順調に動いていました。ところが1週間後、夜間のコピーが失敗し、`rclone lsd` がエラーになり、ログには `Token has been expired or revoked` と出ています。何も変更していないのに、なぜトークンが失効したのでしょうか。そして毎週月曜日に繰り返さないようにするにはどうすればよいのでしょうか。

<!-- truncate -->

## "Token has been expired or revoked" の意味

rclone は OAuth で Google Drive にログインします。Google は有効期間の短い access token と長い refresh token を発行し、rclone は refresh token を新しい access token にこっそり交換し続けます。このエラーは、その refresh token が無効になったときの Google の応答です。rclone だけでは直せず、リモートがブラウザで再ログインする必要があります。

7日周期には、よく文書化された原因が1つあります。Google の OAuth ドキュメントによると、「外部ユーザータイプで OAuth 同意画面を構成し、公開ステータスが 'Testing' の」プロジェクトには「7日で失効する refresh token が発行されます」([Google Identity: refresh token expiration](https://developers.google.com/identity/protocols/oauth2#expiration)、2026年12月時点)。rclone の Drive ドキュメントもはっきり述べています。Testing では「すべての許可は1週間後に失効します」([rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id))。

RcloneView では、Job History でステータス **Errored** で終わるジョブと、**Log** タブの Google メッセージとして現れます。同じリモートはエクスプローラーでも読み込めなくなります。

## 原因と解決策

| 原因 | 確認方法 | 解決策 |
|---|---|---|
| 独自 client ID の OAuth アプリが **External** で、まだ **Testing** | Google Cloud コンソール → **Audience** で **Publishing status** が Testing。最後のログインから約1週間後に失敗する | アプリを公開(ステップ3)し、再ログイン(ステップ5) |
| Google アカウントでアプリのアクセス権を削除した | アクセス権のあるサードパーティアプリの一覧にアプリがもうない | 再ログイン(ステップ5) |
| リモートを6か月使っていない | Job History に数か月間成功した実行がない | 再ログイン(ステップ5) |
| 1つの client ID で1つの Google アカウントに100回を超えてログインした | 同じアカウントで多くの PC やリモートにログインした。Google は警告なしに最も古いトークンを破棄する | 失敗したマシンで再ログインし、新しいリモートを作らず1つのリモートを使い回す |
| Google Workspace 管理者がアクセスを制限した | ブラウザのログインが `admin_policy_enforced` で止まる | 管理者にアプリの許可を依頼する。ユーザー側では回避できない |

6か月ルールと100トークンのルールは同じ [Google のページ](https://developers.google.com/identity/protocols/oauth2#expiration)によるもので、管理者のケースは rclone フォーラムのスレッド [GDrive: Token has been expired or revoked](https://forum.rclone.org/t/gdrive-token-has-been-expired-or-revoked/26080) で報告されています。

## ステップごとの解決

### ステップ1 — リモートが使っている client ID を確認する

1. **Remote** タブで **Remote Manager** をクリックします。
2. Google Drive リモートのカードの **Edit** をクリックします(またはそのリモートを表示しているエクスプローラーペインの **gear icon** をクリック)。[Edit Remote Settings](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager#edit-remote-settings) を参照してください。
3. **Show advanced options** をクリックし、**client_id** を確認します。

次のどちらかが表示されます。rclone の共有 client ID は遅くなったり 403 を返したりすることがあるという案内と **How to create your own client ID** リンクが表示されれば、`client_id` は空です。この場合、7日の Testing ルールは原因ではありません。表の他の行を確認してからステップ5に進んでください。`client_id` に `.apps.googleusercontent.com` で終わる値があれば、ステップ2に進みます。

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="Windows ダークモードの RcloneView Add Google Drive ダイアログ。rclone の共有 client ID に関する案内、How to create your own client ID リンク、リモート名 Team Drive が表示されている" class="img-large img-center" />

同じ案内は、`client_id` が空のときは常に **Add Google Drive**(上図)と **Edit Remote** に表示されます。

### ステップ2 — Google Cloud で公開ステータスを確認する

1. [Google Cloud コンソール](https://console.cloud.google.com/)を開き、client ID のあるプロジェクトを選択します。
2. 左パネルの **Audience** をクリックします。

**Publishing status** が表示されます。**Test users** に自分のアカウントがあり **Testing** なら、7日の失効が確定です。ユーザータイプが **Internal**(Google Workspace)の場合は公開ステータスがなく、この原因は当てはまりません。

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-audience-add-test-users.png" alt="Publishing status が Testing で Publish app ボタンがグレーアウトし、テストユーザー1人の Add users パネルが表示された Google Cloud の Audience ページ" class="img-large img-center" />

### ステップ3 — 方法 A: アプリを公開する

1. **Audience** ページで **Publish app** をクリックし、確認します。
2. **Publish app** がグレーアウトしている場合("To publish your app, you must complete your configuration on the Branding page")、**Branding** を開いてアプリのホームページ、プライバシーポリシーのリンク、承認済みドメインを入力して保存し、**Audience** に戻ります。

**Publishing status** が In production になります。ユーザー100人未満の個人利用であれば、Google のアプリ審査は通常不要で、ログイン時に "unverified app" の警告が表示されますが、受け入れて構いません([rclone の Drive ドキュメント](https://rclone.org/drive/#making-your-own-client-id))。今あるトークンは Testing で発行されたものなので、ステップ5で再ログインして7日制限のないトークンを取得してください。

### ステップ4 — 方法 B: Testing のまま毎週ログインする

Branding ページを入力できない場合は、アプリを **Testing** のままにして、約1週間に1回ステップ5を繰り返します。rclone フォーラムでは、Branding のチェックで公開できなかったとき、あるユーザーが **Test users** に自分のアカウントを入れたまま Testing にとどまるよう助言しています([フォーラムスレッド](https://forum.rclone.org/t/token-creation-replacement-failing-google-drive/54279))。

これで予定が決まりました: 方法 A は1回だけ、方法 B は毎週。

### ステップ5 — リモートに再ログインする

1. Google Drive リモートの **Edit Remote** をもう一度開きます(ステップ1)。
2. **Save** をクリックします。ブラウザで Google のログインページが開きます。
3. Drive を所有する Google アカウントでログインします。**External** を選んだ場合、そのアカウントは **Test users** に登録されている必要があります。
4. Google が "unverified app" 警告を表示したら、**Advanced** をクリックし、**Go to rclone (unsafe)** をクリックします(ここには自分で付けたアプリ名が表示されます)。
5. ブラウザに rclone の成功ページが表示されたら、タブを閉じて RcloneView に戻ります。

エクスプローラーでリモートのフォルダーが再び読み込まれます。それでもリモートが失敗する場合は、同じ client ID と secret で新しい Google Drive リモートを追加し、**Remote Manager** で古いリモートを削除してください。[独自 client ID ガイド](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)に説明があります。

コマンドラインの方がよいですか? **Terminal** タブは rclone を直接実行するので、`rclone config reconnect gdrive:`(リモート名に置き換え)でも同じ再ログインができます([rclone config reconnect](https://rclone.org/commands/rclone_config_reconnect/))。

## 解決したことを確認する

1. エクスプローラーペインでリモートを開き、フォルダーを2〜3個参照します。
2. 失敗したジョブを実行します。Job History で新しい実行が **Completed** と表示されるはずです。
3. ステップ3で公開した場合、本当の確認は来週です。再ログインなしで7日を過ぎてもジョブが動き続けます。

<RvCta title="Google Drive にフォームから再ログイン" subtitle="RcloneView は独自 client ID のない Google Drive リモートを示し、rclone config のプロンプトなしで Edit Remote から Google ログインをやり直します。" bullets={["client_id が空のリモートに案内を表示", "Job History で失敗した実行を Errored と表示", "メール通知付きのスケジュール実行 (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 次回に備えて防ぐ

- **アプリを公開する**(ステップ3)。毎週の失効を根本からなくします。
- **当日に知る。** 自前の SMTP サーバーを使うメール通知は無料で、ジョブが終わるとメールを送るので、失敗した実行に1週間後ではなく受信トレイで気付けます。SMTP サーバーがない場合は、RcloneView Email Relay(PLUS — 14日間の無料トライアルに含まれます)が SMTP なしでメールを送ります。
- **スケジュールで実行する。** Job Scheduling(PLUS)は毎晩バックアップを実行し、スケジュール実行のメールにはこの機能が必要です。Remote Control(PLUS)は代わりに Slack、Discord、Telegram にジョブの状態を投稿できます。

共有 client ID を使っていますか? rclone の作者は2026年11月26日、Google が rclone の組み込み client ID を残すものの、2027年4月1日から大幅にレート制限すると報告しました([rclone フォーラム](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28))。独自の client ID を作成して公開すれば、両方の問題に対応できます。

## それでも解決しない場合

ログを集めて相談してください。

1. Settings → **Embedded Rclone** を開き、**Enable rclone Logging** をオンにします。
2. **Log level** を DEBUG に設定します。
3. **Restart Embedded Rclone** をクリックします。
4. 失敗したジョブをもう一度実行します。
5. **Open log folder** をクリックしてファイルを見つけ、rcloneview@bdrive.com に送るか、(秘密情報を削除して)[RcloneView フォーラム](https://forum.rcloneview.com)に投稿してください。

## FAQ

**Crypt リモートの下でトークンが失効した場合、暗号化したデータは失われますか?** いいえ。Crypt リモートは Google Drive リモートを包んでいます。Drive リモートが再ログインすれば、Crypt ビューは同じパスワードで動作します。

**Google の高度な保護機能(Advanced Protection)アカウントでもこの解決策は使えますか?** 使えないかもしれません。rclone フォーラムのあるユーザーは、Advanced Protection が Testing と本番の両方で未審査の client ID を `Error 400: policy_enforced` でブロックしたと報告しています([報告](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005))。

## 無料の機能と PLUS が必要な機能

- Edit Remote、再ログイン、共有 client ID の案内: 無料。
- Job History、Log タブ、Terminal タブ: 無料。
- 自前の SMTP サーバーを使うメール通知: 無料。RcloneView Email Relay: PLUS。
- Job Scheduling と Remote Control(Slack、Discord、Telegram): PLUS。

PLUS 機能は14日間の無料トライアルに含まれます。[料金](https://rcloneview.com/src/pricing.html)を参照してください。

## 次のステップ

まだ独自の client ID を作成していない、または公開アプリとして作り直したい場合は、[独自の Google Drive Client ID を使う](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)をステップごとに進めてください。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料。

**出典:** [Google Identity: Using OAuth 2.0 to Access Google APIs](https://developers.google.com/identity/protocols/oauth2#expiration) · [rclone: Google Drive](https://rclone.org/drive/#making-your-own-client-id) · [rclone フォーラム: Google Drive and Google Photos users — action required](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**関連ガイド:**

- [独自の Google Drive Client ID を使う](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [RcloneView でリモートストレージを追加・管理する](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [rclone 用 Google Drive client ID を作成する — ステップごとの手順](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)
- [メール SMTP ジョブ通知 — 同期状況を見逃さない](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
