---
slug: create-google-drive-client-id-for-rclone-step-by-step-rcloneview
title: "rclone 用に自分の Google Drive クライアント ID を作成する — ステップバイステップ (2026)"
authors:
  - tayson
description: "rclone 用の Google Drive クライアント ID を手順どおりに自分で作成します。Google Cloud の設定、テストユーザー、Testing 状態の 7 日制限、RcloneView への入力方法まで解説します。"
keywords:
  - rclone 用 Google Drive クライアント ID の作成
  - rclone Google Drive クライアント ID
  - rclone client_id client_secret
  - rclone 共有クライアント ID 廃止
  - Google Drive OAuth クライアント デスクトップアプリ
  - Google OAuth Testing 7 日 トークン期限切れ
  - rclone access_denied テストユーザー
  - rclone redirect_uri_mismatch Google Drive
  - rclone Google Drive 403 userRateLimitExceeded
  - RcloneView Google Drive クライアント ID
tags:
  - RcloneView
  - google-drive
  - rclone
  - guide
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# rclone 用に自分の Google Drive クライアント ID を作成する — ステップバイステップ (2026)

:::tip[クイックアンサー]

- Google Cloud コンソールで **Desktop app** の OAuth クライアントを作成し、その `client_id` と `client_secret` を Google Drive リモートに貼り付けて、Google に再度サインインします。
- 全 8 ステップです。Google Cloud コンソールで 5 ステップ、RcloneView で 3 ステップで、ターミナルは不要です。Google アカウントと RcloneView 1.7 以降を用意してください。
- RcloneView 側の作業(共有クライアント ID の通知、New Remote、Edit Remote)は無料です。Google の 1 日あたりのアップロード上限を超えるコピーには、後からジョブスケジューリング(PLUS)が役立ちます。

:::

ターミナルから rclone を使っていて、Google Drive リモートの `client_id` がまだ空の場合、そのリモートは rclone の共有クライアント ID を使っています。多くのユーザーがこの ID のリクエスト上限を分け合っているため、一覧表示が遅くなったり 403 エラーで失敗したりすることがあり、rclone は現在、全ユーザーに自分専用の ID を作成するよう案内しています。以下では、まず Google Cloud コンソールでの作業を行い、続いて同じリモートを `rclone config` のプロンプトなしで RcloneView に設定します。

<!-- truncate -->

## はじめる前に

- Google Cloud プロジェクトを作成するための Google アカウント(接続する Drive の所有者でなくてもかまいません)と、Drive を接続する各アカウントのメールアドレス。
- Windows、macOS、Linux 向けの RcloneView 1.7 以降。ステップ 1 で通知が表示されない場合は、[ダウンロードページ](https://rcloneview.com/src/download.html)から更新してください。
- 別のマシンにあるリモート: Remote Manager の **Import remotes from a file…**(PLUS — 14 日間の無料トライアルに含まれ、Remote Import & Export には別途 7 日間のトライアルもあります)で、コピーした `rclone.conf` を読み込めます。

今行う理由: 2026 年 12 月時点で、rclone の[ドキュメント](https://rclone.org/drive/#making-your-own-client-id)は共有クライアント ID が「is being retired」(廃止されつつある)と記しています。また 2026 年 11 月 26 日に rclone の作者が[フォーラムで告知](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)したところでは、Google は廃止の代わりに、2027 年 4 月 1 日からこの ID に厳しいレート制限をかける予定です。

動画で確認したい方へ。この 3 分の動画が同じ手順を紹介しています。

<div style={{position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', marginBottom: '1.5rem'}}>
  <iframe src="https://www.youtube-nocookie.com/embed/Oi2yuvnki4s" title="Google Drive Client ID for rclone: Step-by-Step Setup in RcloneView" style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0}} allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen loading="lazy"></iframe>
</div>

## ステップ 1 — 共有クライアント ID を使っているリモートを探す

1. **Remote** タブを開き、**Remote Manager** をクリックして、Google Drive リモートのカードで **Edit** をクリックします。
2. リモートに `client_id` がなく rclone の共有クライアント ID を使っていることを示す通知と、**How to create your own client ID** というリンクがあるか確認します。新しいリモートでは **Add Google Drive** にも同じ通知が表示されます。
3. Google Drive リモートごとに繰り返します。ターミナルでは、`rclone config show gdrive:` の出力に `client_id` の行がなければ同じ意味です。

これで対象の一覧ができました。1 つのクライアント ID をすべてのリモートで使えますが、リモートごとに再度サインインする必要があります([rclone のお知らせ](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005))。

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="リモートが rclone の共有クライアント ID を使っているという通知、How to create your own client ID のリンク、リモート名 Team Drive が表示された RcloneView の Add Google Drive ダイアログ" class="img-large img-center" />

## ステップ 2 — プロジェクトを作成して Google Drive API を有効にする

ステップ 2〜6 は、ガイド [自分の Google Drive クライアント ID を使う](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) に沿っています。

1. [Google Cloud コンソール](https://console.cloud.google.com/)でプロジェクトピッカーを開き、プロジェクトを作成します。**Project name** に `rcloneview-client-id` などの名前を入力し、**Create** をクリックします。
2. そのプロジェクトを選択した状態で **Google Drive API** を検索して開き、**Enable** をクリックします。

これで、プロジェクトで API が有効になっているはずです。

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-enable-google-drive-api.png" alt="Enable ボタンがある Google Drive API の製品詳細ページ" class="img-large img-center" />

## ステップ 3 — OAuth 同意画面を設定する

1. **APIs & Services** › **Credentials** に移動します(**Create credentials** ではありません)。**Configure consent screen** をクリックし、続けて **Get started** をクリックします。
2. **App Information** で、**App name** に `rclone` などの名前を入力し、**User support email** を選んで **Next** をクリックします。
3. **Audience** で **External** を選び、**Next** をクリックします。組織内だけで使う Google Workspace アカウントなら **Internal** を選び、ステップ 5 を省略できます。
4. **Contact Information** にメールアドレスを入力し、**Next** をクリックします。**Finish** で **I agree to the Google API Services User Data Policy** にチェックを入れ、**Continue**、**Create** の順にクリックします。

これで、コンソール左上にアプリ名が表示されます。

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-consent-audience-external.png" alt="Internal と External の選択肢があり External が選ばれている、Project configuration ウィザードの Audience ステップ" class="img-large img-center" />

## ステップ 4 — Google Drive のスコープを 3 つ追加する

1. **Data Access** をクリックし、**Add or remove scopes** をクリックします。
2. **Manually add scopes** に下の 3 つのスコープを貼り付け、**Add to table**、**Update** の順にクリックします。
3. **Data Access** 下部の **Save** をクリックします。これを押さないと、スコープは保存されません。

```
https://www.googleapis.com/auth/docs
https://www.googleapis.com/auth/drive
https://www.googleapis.com/auth/drive.metadata.readonly
```

これで、**Your sensitive scopes** と **Your restricted scopes** の下にスコープが表示されます。

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-data-access-manually-add-scopes.png" alt="Manually add scopes に 3 つの Google Drive スコープを貼り付けた Update selected scopes パネル" class="img-large img-center" />

## ステップ 5 — 自分をテストユーザーに追加し、公開ステータスを選ぶ

1. **Audience** をクリックします。**Test users** の下で **+ Add users** をクリックします。
2. Drive を接続する全アカウントのメールアドレスを入力し、**Save** をクリックします。

これで **Publishing status** が **Testing** と表示され、入力したアドレスが一覧に載ります。

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-audience-add-test-users.png" alt="Publishing status が Testing で Publish app ボタンがグレーアウトしている Audience ページと、テストユーザー 1 名と Save ボタンがある Add users パネル" class="img-large img-center" />

2026 年 12 月時点で、Google の [Manage App Audience](https://support.google.com/cloud/answer/15549945) ページは 2 つのステータスを次のように説明しています。

| | Testing | In production |
|---|---|---|
| サインインできるユーザー | 登録したテストユーザーのみ(最大 100 人) | あらゆる Google アカウント |
| サインインの有効期間 | 同意から 7 日間(リフレッシュトークンを含む) | 7 日の期限なし |
| サインイン時の警告 | あり | あり(Google がアプリを確認するまで) |
| 必要なもの | テストユーザー | **Branding** ページを完成させた後の **Publish app** |

**Publish app** は、**Branding** にアプリケーションのホームページ、プライバシーポリシーのリンク、承認済みドメインを入力するまでグレーアウトのままです。すぐに使える **Testing** で始め、毎週のサインインが負担になったら後で公開してください。

## ステップ 6 — Desktop app クライアントを作成してシークレットを保存する

1. **Clients** をクリックしてクライアントを作成します。**Create OAuth client ID** で **Application type** を **Desktop app** に設定し、**Name** は既定のままにして **Create** をクリックします。
2. **OAuth client created** で **Client ID** と **Client secret** をコピーするか、**Download JSON** をクリックします。そのあと **OK** をクリックします。

これで、両方の値をブラウザの外に保存できました。

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-oauth-client-created.png" alt="Client ID、マスクされた Client secret、シークレットは再表示できないという警告、Download JSON ボタンと OK ボタンが表示された OAuth client created ダイアログ" class="img-large img-center" />

**OK** をクリックする前にコピーしてください。2026 年 12 月時点で、Google の [Manage OAuth Clients](https://support.google.com/cloud/answer/15549257) ページには、シークレットは「will not be visible or accessible again」(再び表示も参照もできなくなる)と書かれています。失くした場合は、クライアントに新しいシークレットを追加するか、新しいクライアントを作成してください。同じページによると、Google は 6 か月使われていないクライアントを削除します。

## ステップ 7 — RcloneView にクライアント ID を入力する

既存のリモートの場合([リモート設定の編集](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager#edit-remote-settings)):

1. **Remote Manager** でリモートのカードにある **Edit** をクリックします。
2. **Show advanced options** をクリックします。
3. **client_id** と **client_secret** に値を貼り付け、**Save** をクリックします。

新しいリモートの場合: **+ New Remote** › **Google Drive** を選び、**Remote name** を入力して **Show advanced options** をクリックし、両方の値を貼り付けて **Add Remote** をクリックします。

これで、**client_id** に値が入ると通知が消えるはずです。

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-client-id-entered.png" alt="client_id と client_secret が入力され、共有クライアント ID の通知が消えた Edit Google Drive ダイアログ" class="img-large img-center" />

## ステップ 8 — Google に再度サインインする

共有クライアント ID で取得したトークンは引き継がれません。

1. **Save**(または **Add Remote**)の後、ブラウザで Google のサインインページが開きます。
2. ステップ 5 のテストユーザーのアカウントを選びます。
3. Google から、アプリが確認されていないという警告が表示されます。これはステップ 3 で作成したアプリのことです([Unverified apps](https://support.google.com/cloud/answer/7454865)、2026 年 12 月時点)。**Advanced** をクリックし、**Go to rclone (unsafe)**(ここには入力した **App name** が表示されます)をクリックして、アクセスを許可します。
4. rclone の成功ページが表示されたら、タブを閉じます。

これで、RcloneView でリモートが動作しているはずです。ターミナルでは `rclone config reconnect gdrive:` で同じことができます([rclone ドキュメント](https://rclone.org/commands/rclone_config_reconnect/))。それでも失敗する場合は、同じ値で新しい Google Drive リモートを追加(ステップ 7)し、古いリモートを削除してください。あるブラウザでサインインページが失敗した場合に、別のブラウザで成功したと、フォーラムのユーザーが[報告](https://forum.rclone.org/t/token-creation-replacement-failing-google-drive/54279)しています。

## 動作の確認

1. リモートの **Edit** をもう一度開きます。通知は消えています。
2. Explorer ペインでリモートを開きます。Drive のフォルダが一覧表示されます。
3. ターミナルの rclone が別の設定ファイルを使っていますか? Remote Manager の **Where are my remotes saved?** で、RcloneView の `rclone.conf` のパスを確認できます。`--config` にそのパスを指定すると、`rclone config show gdrive:` に `client_id` が表示されます。

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-no-notice.png" alt="保存後に開き直した、共有クライアント ID の通知がない Edit Google Drive ダイアログ" class="img-large img-center" />

<RvCta title="クライアント ID をフォームに入力" subtitle="RcloneView は rclone の共有クライアント ID を使い続けている Google Drive リモートを知らせ、rclone config のプロンプトなしで client_id と client_secret を受け付けます。" bullets={["client_id がないリモートに通知を表示", "標準の rclone.conf ファイルに保存", "Windows、macOS、Linux で無料"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## さらに進むには

最初の大きなコピーは、Google の 1 日 750 GB のアップロード上限で止まることがあります。この上限はユーザー単位で数えられるため、自分のクライアント ID を使っても引き上げられません(Google の [usage limits](https://developers.google.com/workspace/drive/api/guides/limits) ページは、2026 年 12 月時点で Google Workspace ユーザー向けにこれを明記しています)。RcloneView は "Google Drive daily upload limit reached" と表示してジョブを停止し、後で再実行するとコピー済みのファイルはスキップされます。ジョブスケジューリング(PLUS)なら毎日再実行できます。**Simple** スケジュールで **Every day** を選んでください。

メディアを再生するには、リモートを **Media streaming** の種類でマウントします(マウントは無料です)。そのウィンドウにも、共有クライアント ID を使っているリモートの通知が表示されます。**Auto mount**(PLUS)は起動時に再マウントします。

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-01.png" alt="Google Drive の /Music に Media streaming の種類を選び、マウント先を M: にした、Windows 版 RcloneView の Mount ウィンドウと、リモートが rclone の共有クライアント ID を使っているというバナー" class="img-large img-center" />

*Windows の画面で、クライアント ID を設定する前のものです。マウントにはドライブレター M: が割り当てられます。macOS と Linux では、マウント先はドライブレターではなくフォルダです。*

## うまくいかないとき

出典: 2026 年 12 月時点の Google のドキュメントと、リンク先のフォーラム報告。

| 症状 | 原因 | 対処 |
|---|---|---|
| ブラウザに `redirect_uri_mismatch` と表示される | クライアントが **Desktop app** クライアントではないため、rclone のローカルリダイレクト先が許可されていない([Google](https://developers.google.com/identity/protocols/oauth2/native-app)) | **Desktop app** クライアントを作成する(ステップ 6) |
| `Error 403: access_denied`、"can only be accessed by developer-approved testers"([報告](https://forum.rclone.org/t/google-api-client-will-not-authorize/33664)) | アプリが **Testing** で、そのアカウントがテストユーザーではない | **Test users** にそのアカウントを追加する(ステップ 5) |
| 1 週間は動いていたのに `invalid_grant` になった | **Testing** のサインインは 7 日で期限切れになる | 再度サインインする(`rclone config reconnect`、またはステップ 8 のようにリモートを追加し直す)か、アプリを公開する(ステップ 5)。[OAuth トークン期限切れエラーを修正する](https://rcloneview.com/support/blog/fix-oauth-token-expired-cloud-sync-rcloneview) も参照 |
| `admin_policy_enforced`、または "app is not approved by Advanced Protection"([報告](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005)) | Workspace の管理者ポリシー、または Google 以外のほとんどのアプリをブロックすることがある Advanced Protection([Google](https://support.google.com/cloud/answer/15549945)) | 管理者にアプリの許可を依頼するか、別のアカウントを使う |
| `403 User Rate Limit Exceeded`、または "Google Drive daily upload limit reached" | 別々の 2 つの上限: ユーザーごとのリクエスト数([Google](https://developers.google.com/workspace/drive/api/guides/handle-errors))、または 1 日 750 GB のアップロード | **Number of file transfers** を下げる。アップロード上限の場合は 24 時間後に再実行する。[Google Drive 403 エラーを修正する](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview) も参照 |

## 無料の機能と PLUS が必要な機能

- New Remote、Edit Remote、共有クライアント ID の通知: 無料。
- **Where are my remotes saved?**: 無料。
- **Media streaming** を含むマウント: 無料。
- ジョブスケジューリングと Auto mount: PLUS。
- Import remotes from a file: PLUS(7 日間のトライアル付き)。

PLUS の機能は 14 日間の無料トライアルに含まれています。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

このリモートを使うコピーや同期を設定しましょう。[同期ジョブを作成する](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) では、Dry Run を含むジョブダイアログを順を追って説明しています。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料です。

**出典:** [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) · [Google: Manage App Audience](https://support.google.com/cloud/answer/15549945) · [Google: Manage OAuth Clients](https://support.google.com/cloud/answer/15549257) · [Google Drive API: Usage limits](https://developers.google.com/workspace/drive/api/guides/limits)

---

**関連ガイド:**

- [自分の Google Drive クライアント ID を使う](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [RcloneView でリモートストレージを追加・管理する](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Google Drive の 403 エラーとレート制限を修正する: RcloneView 実践ガイド](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview)
- [RcloneView で Windows と macOS に Google Drive をローカルドライブとしてマウントする](https://rcloneview.com/support/blog/mount-google-drive-local-drive-rcloneview)
- [RcloneView で Rclone の設定をバックアップ・移行・管理する方法](https://rcloneview.com/support/blog/backup-migrate-rclone-config-rcloneview)

<CloudSupportGrid />
