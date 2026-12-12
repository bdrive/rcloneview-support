---
slug: onedrive-invalid-grant-aadsts-token-revoked-fix-rcloneview
title: "OneDrive \"invalid_grant\"(AADSTS50173 / トークン失効) — 再接続して再発を防ぐ"
authors:
  - alex
description: "rclone と RcloneView で OneDrive の \"invalid_grant\" AADSTS50173 を解決: Microsoft がトークンを失効させる理由、リモートに再サインインする方法、再発を防ぐ方法。"
keywords:
  - 'OneDrive "invalid_grant"(AADSTS50173 / トークン失効) - 再接続して再発を防ぐ'
  - AADSTS50173 rclone OneDrive
  - 'rclone OneDrive "invalid_grant: maybe token expired"'
  - OneDrive the provided grant has expired due to it being revoked
  - rclone config reconnect OneDrive
  - OneDrive パスワード変更でリフレッシュトークン失効 rclone
  - OneDrive トークン 90 日で期限切れ rclone
  - OneDrive for Business トークンが何度も失効する
  - RcloneView で OneDrive リモートを再接続
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - microsoft-365
  - rclone
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# OneDrive "invalid_grant"(AADSTS50173 / トークン失効) — 再接続して再発を防ぐ

:::tip[クイックアンサー]

- Microsoft がリモートのリフレッシュトークンを失効させました。多くはパスワードを変更したか、管理者がセッションを取り消したためです。OneDrive リモートに再サインインしてください。rclone は失効したトークンを自分で更新できません。
- 4 ステップです: エラーの確認、原因の特定、**Edit Remote** からの再サインイン、ジョブの再実行。ターミナルは不要です。
- 再サインイン、Job History、自分の SMTP サーバーによるメール通知は無料です。スケジュール実行(PLUS)と RcloneView Email Relay(PLUS)は 14 日間の無料トライアルに含まれます。

:::

OneDrive for Business の夜間バックアップは何か月も順調でした。ところがある朝、ジョブが失敗し、リモートが開かず、ログには `invalid_grant` と `AADSTS50173` が出ています。直しても 2 週間後にまた起こります。Microsoft が何を伝えているのか、そして修正を定着させる方法を説明します。

<!-- truncate -->

## 「invalid_grant」(AADSTS50173)の意味

rclone は OAuth で OneDrive にサインインします。Microsoft は有効期間の短いアクセストークンと、より長いリフレッシュトークンを発行し、rclone はバックグラウンドでリフレッシュトークンを新しいアクセストークンに交換します。`invalid_grant` は、そのリフレッシュトークンが受け付けられなくなったときの Microsoft の応答です。メッセージ全体は次のとおりです:

```
AADSTS50173: The provided grant has expired due to it being revoked, a fresh auth token is needed. The user might have changed or reset their password.
```

Microsoft のエラーリファレンスには、AADSTS50173 のこの文言が記載されています([Microsoft Entra error codes](https://learn.microsoft.com/en-us/entra/identity-platform/reference-error-codes)、2026 年 12 月時点)。リフレッシュトークンのページでは、トークンが失効する場合として、ユーザーによるパスワード変更、セルフサービスパスワードリセット、管理者によるパスワードリセット、管理者またはユーザーによるすべてのリフレッシュトークンの取り消しが説明されています([Refresh tokens in the Microsoft identity platform](https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens)、2026 年 12 月時点)。rclone はこれを回避できず、リモートはブラウザーで再サインインする必要があります。

RcloneView では、Job History でステータスが **Errored** のジョブ、**Log** タブの Microsoft のメッセージ、Explorer でフォルダーを表示しなくなったリモートとして現れます。rclone 自体の出力では、よく `couldn't fetch token: invalid_grant: maybe token expired? - try refreshing with "rclone config reconnect remote:"` として表示されます。

## 原因と対処

| 原因 | 確認方法 | 対処 |
|---|---|---|
| Microsoft のパスワードを変更またはリセットした | 変更の直後から失敗が始まった。メッセージに「changed or reset their password」とある | パスワードを変えるたびに再サインイン(ステップ 3) |
| 管理者がセッションを取り消した、またはパスワードをリセットした | IT 部門に確認。Microsoft Entra 管理センターでは、ユーザーの **Revoke sessions** に当たる | 再サインイン(ステップ 3)。一度きりか IT 部門に確認 |
| リモートを 90 日間使っていなかった | Job History に約 3 か月間成功した実行がない | 再サインイン(ステップ 3)。リモートを少なくとも月 1 回使う |
| 組織が MFA を新たに必須にした | メッセージに `AADSTS50076` があり、多要素認証に触れている | 再サインイン(ステップ 3)し、ブラウザーで MFA を完了 |
| 自分で登録したアプリに `offline_access` がない | **client_id** を設定していて、サインインのたびに約 1 時間後にリモートが失敗する | アプリの API のアクセス許可に `offline_access` を追加し、再サインイン |

90 日のルールは [rclone の OneDrive ドキュメント](https://rclone.org/onedrive/)(「If you don't use rclone for 90 days the refresh token will expire」)にあり、同じページで `AADSTS50076` の MFA のケースも説明されています。`offline_access` を含む自分のアプリのアクセス許可一覧も同じページにあります。Microsoft はその理由を説明しています。アプリがリフレッシュトークンを受け取るには `offline_access` スコープを要求する必要があり、アクセストークンだけでは約 1 時間しか有効ではありません([Scopes and permissions in the Microsoft identity platform](https://learn.microsoft.com/en-us/entra/identity-platform/scopes-oidc)、2026 年 12 月時点)。rclone フォーラムでは、大学の OneDrive を使うユーザーがほぼ毎日トークンを失効させられており、rclone の作者は AADSTS50173 の文言を指摘して、大学にトークンポリシーを問い合わせるよう勧めました([フォーラムのスレッド](https://forum.rclone.org/t/onedrive-token-keeps-getting-revoked/15479))。別のユーザーは、自分で登録したアプリで 1 時間ごとに失敗するパターンを報告しています([フォーラムのスレッド](https://forum.rclone.org/t/onedrive-token-expires-in-an-hour-and-cannot-sync/52582))。

## ステップごとの解決方法

### ステップ 1 — ネットワークではなくトークンの問題か確認

1. **Job Manager** で、失敗したジョブの横の **History** アイコンをクリックします([Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job))。
2. 実行結果が **Errored** であることを確認します。
3. 下部の **Log** タブを開き、`invalid_grant` と `AADSTS` コードを探します。

これでコードがわかります: `AADSTS50173`(失効)または `AADSTS50076`(MFA)。どちらも再サインインで解決します。代わりにタイムアウトや DNS エラーが出ている場合は、この問題ではなくネットワークの問題です。

### ステップ 2 — 直す前に原因を特定

1. 最初の失敗の直前に、Microsoft のパスワードを変更したか、IT 部門がリセットしたかを思い出してください。
2. 自分で **client_id** を設定している場合は、サインインのたびに約 1 時間後に失敗が始まるか確認します。そうであれば、Microsoft Entra でアプリの登録を開き、**API permissions** で `offline_access`(Microsoft Graph、委任)を追加します。
3. どちらにも当てはまらず繰り返し起こる場合は、アカウントのセッションを取り消すポリシーがあるか IT 部門に確認してください。

これで、再サインインだけで十分か、先にアプリの登録や IT 部門側で何かを変える必要があるかがわかります。

### ステップ 3 — リモートに再サインイン

1. **Remote** タブで **Remote Manager** をクリックし、OneDrive リモートのカードの **Edit** をクリックします。リモートを表示している Explorer ペインの **gear icon** をクリックしても構いません([Edit Remote Settings](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager#edit-remote-settings))。
2. 自分のアプリを使っている場合は、**Show advanced options** をクリックし、**client_id** と **client_secret** に値が残っているか確認します。
3. **Save** をクリックします。ブラウザーで Microsoft のサインインページが開きます。
4. この OneDrive を所有するアカウントで、新しいパスワードを使ってサインインし、求められたら MFA を完了します。
5. ブラウザーに rclone の成功ページが表示されたら、タブを閉じて RcloneView に戻ります。

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-02.png" alt="macOS 版 RcloneView の Add Microsoft OneDrive ダイアログで詳細オプションを開いた画面: Leave blank normally のヒントがある client_id フィールド、client_secret、token、auth_url、token_url、false に設定された client_credentials、region global、Hide advanced options" class="img-large img-center" />

上はリモートを追加するときの OneDrive フォームで、**Edit Remote** にも同じ詳細フィールドがあります。rclone の既定のアプリを使う場合は、**client_id** を空のままにしてください。

これで、Explorer にリモートのフォルダーが再び表示されます。それでもリモートが失敗する場合は、**Remote Manager** で削除し、同じ名前で追加し直してください(**+ New Remote** → **Microsoft OneDrive** → **Add Remote**)。そうすれば、そのリモート名を使う保存済みジョブはそのまま動きます。

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-01.png" alt="macOS 版 RcloneView の Add Microsoft OneDrive フォーム、Remote name フィールドに Work OneDrive が入力され、Launch CLI Terminal、Show advanced options、Cancel と Add Remote ボタンがある画面" class="img-large img-center" />

コマンドラインのほうが好みですか? **Terminal** タブでは rclone を直接実行できるので、`rclone config reconnect WorkOneDrive:`(自分のリモート名に置き換えて)でも同じことができます([rclone config reconnect](https://rclone.org/commands/rclone_config_reconnect/))。

### ステップ 4 — 失敗したジョブを再実行

1. **Job Manager** でジョブを選び、**Run** をクリックします。
2. 終わるまで **Transfer** タブを見守ります。

これで、ジョブの履歴にステータスが **Completed** の新しい実行が表示されます。失敗前にコピーされたファイルはスキップされるので、再実行では足りない分だけが転送されます。

## 解決したことを確認する

1. Explorer でリモートのフォルダーを 2〜3 個開いてみます。
2. Job History の最新の実行が **Completed** であることを確認します。
3. ステップ 2 で `offline_access` を追加した場合は、1 時間以上待ってからリモートをもう一度開きます。再サインインなしで読み込めるはずです。

<RvCta title="フォームから OneDrive を再接続" subtitle="RcloneView は Edit Remote から Microsoft のサインインをやり直し、失敗した実行を Job History に表示するので、rclone config のプロンプトなしで失効したトークンを見つけて直せます。" bullets={["Edit Remote から再サインイン", "Errored の実行を Job History に表示", "自分の SMTP でメール通知"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 次回の再発を防ぐ

- **パスワード変更をリマインダーにしましょう。** パスワードを変更またはリセットするたびにトークンが失効します。同じ日にリモートに再サインインしてください。
- **リモートを少なくとも月 1 回使いましょう。** 90 日間使われないリモートはリフレッシュトークンを失います。Job Scheduling(PLUS — 14 日間の無料トライアルに含まれます)は毎晩バックアップを実行するので、トークンも使われ続けます。スケジュールされたジョブは RcloneView のメインウィンドウから実行されるため、アプリを起動したままにしてください(システムトレイに置いておけます)。
- **実行が失敗したら通知を受け取りましょう。** Settings → **Interfaces & Notifications** → **Email notifications** で **Send email when job completes** をオンにし、**Email Service Type** を **Own SMTP Server**(無料)のままにして、**Notification recipients** にアドレスを追加します。SMTP サーバーがない場合は、RcloneView Email Relay(PLUS)が SMTP サーバーなしでメールを送ります。スケジュール実行のメールには Job Scheduling が必要です。
- **自分のアプリなら `offline_access` を残しましょう。** これがないとリフレッシュトークンがなく、リモートは 1 時間ごとに失敗します。

## それでも解決しない場合

ログを集めてサポートを依頼してください:

1. Settings → **Embedded Rclone** を開き、**Enable rclone Logging** をオンにします。
2. **Log level** を DEBUG にします。
3. **Restart Embedded Rclone** をクリックします。
4. 失敗するジョブをもう一度実行します。
5. **Open log folder** をクリックしてファイルを見つけ、トークンとパスワードを削除したうえで rcloneview@bdrive.com に送るか、[RcloneView フォーラム](https://forum.rcloneview.com)に投稿してください。

## FAQ

**rclone.conf を 2 台目のコンピューターにコピーするとこの問題が起こりますか?** それだけでは起こりません。Microsoft によると、リフレッシュトークンは使うたびに新しいものに置き換わり、使われた古いトークンは取り消されません([Microsoft](https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens))。失効は上に挙げたパスワードや管理者の操作によって起こります。

**ファイルやジョブの設定は失われますか?** いいえ。再サインインで置き換わるのはトークンだけです。ファイルは OneDrive に残り、ジョブは同じリモート名を指したままです。

## 無料の機能と PLUS が必要な機能

- Edit Remote、Remote Manager、再サインイン: 無料。
- Job History、Log タブ、Terminal タブ: 無料。
- 自分の SMTP サーバーによるメール通知: 無料。RcloneView Email Relay: PLUS。
- Job Scheduling: PLUS。

PLUS 機能は 14 日間の無料トライアルに含まれています。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

今のうちにメール通知を設定しておけば、次にトークンが失効したとき、その朝のうちに受信トレイで気づけます: [メール SMTP によるジョブ通知](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料。

**出典:** [Microsoft Entra の認証と承認のエラーコード](https://learn.microsoft.com/en-us/entra/identity-platform/reference-error-codes) · [Microsoft ID プラットフォームのリフレッシュトークン](https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens) · [Microsoft ID プラットフォームのスコープとアクセス許可](https://learn.microsoft.com/en-us/entra/identity-platform/scopes-oidc) · [rclone: Microsoft OneDrive](https://rclone.org/onedrive/)

---

**関連ガイド:**

- [RcloneView でリモートストレージを追加・管理する](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [メール SMTP によるジョブ通知](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [OneDrive の 429 スロットリングエラーを解決する](https://rcloneview.com/support/blog/fix-onedrive-throttling-429-errors-rcloneview)

<CloudSupportGrid />
