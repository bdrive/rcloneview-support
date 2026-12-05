---
slug: google-access-blocked-app-request-is-invalid-redirect-uri-rcloneview
title: "\"Access blocked: This app's request is invalid\" (Error 400: redirect_uri_mismatch) 自分の client ID を使う場合 — Google Drive の解決方法"
authors:
  - steve
description: "RcloneView が自分の client ID で Google Drive にサインインするときに出る \"Access blocked: This app's request is invalid\" (Error 400: redirect_uri_mismatch) を解決します。"
keywords:
  - '"Access blocked: This app''s request is invalid" (Error 400: redirect_uri_mismatch) 自分の client ID'
  - rclone redirect_uri_mismatch Google Drive
  - Error 400 redirect_uri_mismatch rclone
  - rclone http://127.0.0.1:53682/ リダイレクト URI
  - Google Drive 自分の client ID デスクトップ アプリ
  - Access blocked This app's request is invalid rclone
  - RcloneView Google Drive client_id client_secret
  - Google Cloud コンソール OAuth クライアントの種類 rclone
  - RcloneView Google Drive サインインエラーの解決
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# "Access blocked: This app's request is invalid" (Error 400: redirect_uri_mismatch) 自分の client ID を使う場合 — Google Drive の解決方法

:::tip[クイックアンサー]

- Google がサインインを拒否するのは、作成した OAuth クライアントが rclone の戻り先アドレス `http://127.0.0.1:53682/` を受け付けないためです。多くの場合、クライアントが **Desktop app** ではなく「Web application」として作成されています。
- 対処: 新しい **Desktop app** クライアントを作成し(または Web クライアントの承認済みリダイレクト URI に `http://127.0.0.1:53682/` を追加し)、新しい **client_id** と **client_secret** を RcloneView に貼り付けて、もう一度サインインします。約 6 ステップで、ターミナルは不要です。
- リモートの追加と編集は無料です。その上でスケジュールされたバックアップを行うには Job Scheduling(PLUS)を使います。

:::

あなたは正しいことをしました。RcloneView が Google Drive リモートで rclone の共有 client ID が使われていると警告したので、Google Cloud コンソールで自分の client ID を作成しました。ID とシークレットを貼り付けて **Save** をクリックしたところ、Google の同意画面ではなく、ブラウザーに「Access blocked: This app's request is invalid」と「Error 400: redirect_uri_mismatch」が表示されました。Drive にも RcloneView にも問題はありません。Google 側の設定を 1 つ変えるだけです。

<!-- truncate -->

## 「Access blocked: This app's request is invalid」の意味

Google Drive リモートを保存すると、RcloneView に組み込まれた rclone がサインインを開始します。ブラウザーで Google のページを開き、結果を自分のコンピューター上の小さなリスナーへ返すよう Google に依頼します。rclone はそのアドレスをログに出力します: `Make sure your Redirect URL is set to "http://127.0.0.1:53682/" in your custom config`([rclone フォーラム](https://forum.rclone.org/t/notice-make-sure-your-redirect-url-is-set-to-http-127-0-0-1-53682-in-your-custom-config/34852))。

Google はそのアドレスを、入力した ID の OAuth クライアントと照合します。2026 年 12 月時点で、Google の[デスクトップ アプリ向け OAuth ガイド](https://developers.google.com/identity/protocols/oauth2/native-app)は、リダイレクト URI がクライアントの承認済みリダイレクト URI のいずれかと完全に一致する必要があること、そしてリダイレクト URI がそのクライアントの種類に対して有効でない場合にも `redirect_uri_mismatch` が出ることを説明しています。`http://127.0.0.1:port` のようなループバック アドレスが、Google がデスクトップ クライアント向けに説明している方法です。

つまり、このエラーは作成したクライアントに関するもので、Drive のファイルとは無関係です。`client_id` が空のとき、rclone は rclone の共有 client ID を使うため、変更する前はリモートにサインインできていたのです。RcloneView は独自の Google client ID を同梱していません。

## 原因と対処

| 原因 | 確認方法 | 対処 |
|---|---|---|
| クライアントがアプリケーションの種類「Web application」で、リダイレクト URI なしで作成された | Google Cloud コンソール > **Clients**: クライアントの種類が Web application | **Desktop app** クライアントを作成する(ステップ 3)か、リダイレクト URI を追加する(ステップ 4) |
| Web クライアントのリダイレクト URI が正確でない: `https`、`localhost`、ポートの欠落、末尾のスラッシュの欠落 | 登録された URI が `http://127.0.0.1:53682/` と異なる | 正確に `http://127.0.0.1:53682/` に変更する(ステップ 4) |
| RcloneView の client ID が別のクライアントやプロジェクトのもの | **Show advanced options** の `client_id` が編集したクライアントと一致しない | 同じクライアントから **Client ID** と **Client secret** をもう一度コピーする(ステップ 5) |
| サインインが別のマシンで実行されている(サーバー上の rclone) | 組み込みの rclone ではなく外部の rclone を使っている | 下の FAQ を参照。リダイレクトには rclone が動いているマシン上のブラウザーが必要 |

## ステップごとの解決方法

### ステップ 1 — リモートが使っている client ID を確認する

1. **Remote** タブで **Remote Manager** をクリックし、Google Drive リモートのカードの **Edit** をクリックします。
2. **Show advanced options** をクリックします。
3. **client_id** の値を控えます。`.apps.googleusercontent.com` で終わっています。

Google Cloud コンソールで探す ID がわかりました。

### ステップ 2 — Google Cloud コンソールでクライアントの種類を確認する

1. [Google Cloud コンソール](https://console.cloud.google.com/)にサインインし、クライアントを作成したプロジェクトを選びます。
2. 左パネルで、クライアントを作成したページである **Clients** を開きます。
3. その ID のクライアントを見つけて開きます。

Desktop クライアントか Web application クライアントかがわかります。よくある原因は Web クライアントです。[元のフォーラムスレッド](https://forum.rclone.org/t/rclone-configuration-access-blocked-this-apps-request-is-invalid/36637)のユーザーも、リダイレクト URI を `http://127.0.0.1:53682/` に設定するよう助言されていました。

### ステップ 3 — 方法 A: Desktop app クライアントを作成する(推奨)

[rclone のガイド](https://rclone.org/drive/#making-your-own-client-id)と当社の [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) ガイドが使っている方法です。

1. **Clients** で新しいクライアントを作成します。**Create OAuth client ID** ページで **Application type** を **Desktop app** に設定します。既定の **Name** のままで構いません。
2. **Create** をクリックします。
3. **OAuth client created** ダイアログで **Client ID** と **Client secret** をコピーするか **Download JSON** をクリックし、**OK** をクリックします。ダイアログを閉じるとシークレットは二度と表示できません。

一覧に新しい Desktop クライアントが表示されます。リモートが動作したら、古い Web クライアントは後で削除してください。

### ステップ 4 — 方法 B: Web クライアントにリダイレクト URI を追加する

既存の Web application クライアントを使い続けたい場合はこちらを使います。

1. クライアントを開き、承認済みリダイレクト URI を探します。
2. `http`、IP アドレス、ポート、末尾のスラッシュを含めて、この値を正確に追加します:

```
http://127.0.0.1:53682/
```

3. クライアントを保存します。

クライアントに URI が登録されたことが確認できます。ID とシークレットは変わらないので、ステップ 6 へ進んでください。

### ステップ 5 — 新しい ID とシークレットを RcloneView に貼り付ける

1. リモートの **Edit Remote** ダイアログをもう一度開き(ステップ 1)、**Show advanced options** をクリックします。
2. **client_id** と **client_secret** をステップ 3 の値に置き換えます。両方とも同じクライアントからコピーしてください。
3. **Save** をクリックします。

新しいリモートを設定する場合は? **Remote** タブで **New Remote** をクリックし、**Google Drive** を選び、**Remote name** を入力したら、**Add Remote** をクリックする前に **Show advanced options** の下にある同じ 2 つのフィールドに入力します。`client_id` が空の間、フォームには共有 client ID の案内が表示されます:

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="リモート名 Team Drive、rclone の共有 client ID に関する案内、How to create your own client ID リンクがある Add Google Drive フォーム" class="img-large img-center" />

ブラウザーで Google のサインインページが開きます。

### ステップ 6 — もう一度サインインする

1. Drive を所有する Google アカウントでサインインします。同意画面の対象が External で、アプリが Testing の場合、そのアカウントはアプリのテストユーザー一覧に入っている必要があります。
2. Google が「確認されていないアプリ」の警告を表示したら、**Advanced** をクリックし、**Go to rclone (unsafe)** をクリックします。Google には自分で付けたアプリ名が表示されます。
3. アクセスを許可します。

ブラウザーに rclone の成功ページが表示されます。タブを閉じて RcloneView に戻ってください。

## 解決したことを確認する

- リモートが Explorer ペインで開き、Drive のフォルダーが一覧表示される。
- **Edit Remote** をもう一度開く: `client_id` が入力されていれば、共有 client ID の案内は表示されなくなる。
- 小さなテストを実行する。たとえばフォルダー 1 つを先に **Dry run** で **Copy** し、**Job History** で結果を確認する。

<RvCta title="自分の Google client ID でサインイン" subtitle="RcloneView は Google Drive リモートがまだ共有 client ID を使っているかを示し、client_id と client_secret を rclone config のプロンプトではなくフォームで受け付けます。" bullets={["client_id が空のリモートに案内を表示", "詳細オプションの client_id と client_secret", "Windows、macOS、Linux で無料"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 次回の予防策

- **rclone 用のクライアントは Desktop app を選ぶ。** Google のデスクトップ アプリ ガイドはループバック アドレスをこのクライアントの種類のリダイレクト方式として説明しているため、入力を間違えるリダイレクト URI がありません。
- **Testing の有効期限に注意する。** rclone のドキュメントによると、アプリが Testing のままの間、Google の許可は約 1 週間で失効します。先週は動いていたリモートが今は更新に失敗するなら、必要なのは新しいクライアントではなく再サインインです。[期限切れの OAuth トークンを修正する](https://rcloneview.com/support/blog/fix-cloud-oauth-token-expired-refresh-rcloneview)を参照してください。
- **バックアップが止まったときに気付けるようにする。** Job Scheduling(PLUS — 14 日間の無料トライアルに含まれます)のジョブが毎晩この Drive をバックアップしている場合、サインインの期限が切れるとジョブは失敗します。自分の SMTP サーバーを使う Email Notifications は無料で、RcloneView Email Relay(PLUS)なら SMTP の設定なしで通知を送れます。

## FAQ

**当面は共有 client ID に戻せますか?** はい。**client_id** と **client_secret** を消去して、もう一度サインインしてください。2026 年 11 月 26 日、rclone の作者は、Google が共有 client ID を残す一方で 2027 年 4 月 1 日から厳しくレート制限すると[発表](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)しました。一時的な手段と考えてください。

**ブラウザーに 127.0.0.1:53682 に接続できないと表示されます。** それは別の問題です。ブラウザーが rclone とは別のマシンで動いています。rclone フォーラムのあるユーザーは、rclone が動いているマシンでブラウザーを実行するか、[rclone のリモートセットアップ](https://rclone.org/remote_setup/)を使うよう助言されていました。RcloneView の組み込み rclone なら、ブラウザーは自分のコンピューターで開きます。

**コンソールの Google アカウントが Drive を所有している必要はありますか?** いいえ。rclone のガイドによると、どの Google アカウントでもクライアントを作成できます。Drive の所有者はステップ 6 でサインインします。

## それでも解決しない場合

ログを収集します: **Settings** > **Embedded Rclone** > **Enable rclone Logging** をオンにし、**Log level** を `DEBUG` に設定して **Restart Embedded Rclone** をクリックし、もう一度サインインを試してから **Open log folder** でファイルを見つけます。client ID とシークレットを削除したうえで、[RcloneView フォーラム](https://forum.rcloneview.com)に投稿してください。

## 無料の機能と PLUS が必要な機能

- New Remote、Edit Remote、**Show advanced options**、共有 client ID の案内: 無料。
- 手動で実行する Copy ジョブ、Dry Run、Job History: 無料。
- 自分の SMTP を使う Email Notifications: 無料。
- Job Scheduling: PLUS。
- RcloneView Email Relay: PLUS。

PLUS の機能は 14 日間の無料トライアルに含まれます。[料金](https://rcloneview.com/src/pricing.html)を参照してください。

## 次のステップ

同意画面とスコープの設定がまだなら、[Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) のステップ 2 から進めてください。すべての画面を順番に説明しています。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料。

**出典:** [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) · [Google: iOS およびデスクトップ アプリ向け OAuth 2.0](https://developers.google.com/identity/protocols/oauth2/native-app) · [rclone フォーラム: リダイレクト URL の注意](https://forum.rclone.org/t/notice-make-sure-your-redirect-url-is-set-to-http-127-0-0-1-53682-in-your-custom-config/34852) · [rclone フォーラム: Access blocked のスレッド](https://forum.rclone.org/t/rclone-configuration-access-blocked-this-apps-request-is-invalid/36637)

---

**関連ガイド:**

- [自分の Google Drive Client ID を使う](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [RcloneView でリモートストレージを追加・管理する](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Google Drive の 403 エラーとレート制限を解決する: RcloneView 実践ガイド](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview)
- [RcloneView で Google Drive のファイルとクラウド同期を管理する](https://rcloneview.com/support/blog/manage-google-drive-cloud-sync-backup-rcloneview)
- [クラウドストレージの期限切れ OAuth トークンを修正 — RcloneView で再接続](https://rcloneview.com/support/blog/fix-cloud-oauth-token-expired-refresh-rcloneview)

<CloudSupportGrid />
