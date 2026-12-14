---
slug: google-error-403-access-denied-developer-hasnt-given-you-access-rcloneview
title: "Google「Error 403: access_denied」(アプリ未確認 / 開発者のアクセス許可なし)自分の client ID 使用時 — Google Drive の解決方法"
authors:
  - tayson
description: "RcloneView が自分の client ID で Google Drive にサインインするときの Google \"Error 403: access_denied\" を解決します。アカウントをテストユーザーに追加するか、アプリを公開します。"
keywords:
  - 'Google "Error 403: access_denied" アプリ未確認 開発者のアクセス許可なし 自分の client ID'
  - The developer hasn't given you access to this app rclone
  - Error 403 access_denied rclone Google Drive
  - rclone Google Drive テストユーザー OAuth 同意画面
  - Google Drive 独自 client ID access denied 解決
  - app is currently being tested and hasn't been verified by Google
  - RcloneView Google Drive client_id サインインエラー
  - rclone 用 Google OAuth アプリを公開
  - Google Cloud コンソール Audience テストユーザー
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google「Error 403: access_denied」(アプリ未確認 / 開発者のアクセス許可なし)自分の client ID 使用時 — Google Drive の解決方法

:::tip[クイックアンサー]

- 選んだ Google アカウントが、自分で作成した OAuth アプリの **Test users** リストに入っておらず、そのアプリがまだ **Testing** 状態のため、Google がサインインをブロックしています。
- 解決方法: Google Cloud コンソールで **Audience** を開き、**+ Add users** をクリックして Drive を所有する Gmail または Workspace のアドレスを正確に追加し、RcloneView からリモートに再度サインインします。4 ステップ、ターミナル不要。
- リモートの編集とサインインは無料です。Drive のバックアップを決まった時刻に実行するには Job Scheduling(PLUS)を使います。

:::

クラウドバックアップを始めたばかりで、rclone の共有 client ID を使うのはやめようというアドバイスに従い、Google Cloud コンソールで自分の client ID を作成しました。ところが RcloneView がブラウザーを開き、Google アカウントを選ぶと、Google は同意画面ではなく赤いページを返してきました。安心してください。Drive もリモートも無事です。Google はまだ記入していないリストを確認しているだけです。

<!-- truncate -->

## 「Error 403: access_denied」の意味

メッセージ全文は次のとおりです。

```
Error 403: access_denied
The developer hasn't given you access to this app. It's currently being tested and it hasn't been verified by Google. If you think you should have access, contact the developer.
```

ここでいう「開発者」はあなた自身です。client ID を作成したとき、同意画面に小さな OAuth アプリも作成しており、その公開ステータスは **Testing** から始まります。2026 年 12 月時点の Google ヘルプページ [Manage App Audience](https://support.google.com/cloud/answer/15549945) によると、Testing 状態の External アプリを使えるのは、登録されたテストユーザー(最大 100 人)だけです。それ以外のアカウントはこの 403 で拒否されます。

rclone フォーラムで、個人の Google One アカウントでサインインしたユーザーにまさにこれが起きました。回答者は、個人アカウントは常に External であり、Testing アプリではアカウントをテストユーザーとして追加する必要があると説明しています([フォーラムのスレッド](https://forum.rclone.org/t/after-completing-the-setup-wizard-and-launching-the-rclone-on-windows-10-the-message-error-403-access-denied-appears/24814))。

このエラーは、RcloneView で **Save** または **Add Remote** をクリックした後の Google のサインイン段階で表示されます。RcloneView 自体には確認済みの Google アプリはありません。サインインには常にリモートに設定した client ID が使われ、その欄が空の場合は rclone の共有 client ID が使われます。

## 原因と解決方法

| 原因 | 確認方法 | 解決方法 |
|---|---|---|
| アカウントをテストユーザーに追加していない | **Audience** の **Publishing status** が **Testing** で、**Test users** にアドレスがない | 追加します(ステップ 2) |
| ブラウザーで別の Google アカウントを選んだ | アカウント選択画面に複数のアカウントがあり、クリックしたものが Drive の所有者ではない | 再度サインインしてテストユーザーを選びます(ステップ 3) |
| テストユーザーを別のプロジェクトに追加した | コンソール上部で選択中のプロジェクトが、**Clients** に自分の client ID があるプロジェクトではない | プロジェクトを切り替え、そこにユーザーを追加します(ステップ 1–2) |
| client ID が他人のプロジェクトのもの | 友人やチュートリアルから ID をコピーした | 自分でクライアントを作成します(ステップ 1 のガイドを参照) |

## ステップごとの解決方法

### ステップ 1 — client ID が属するプロジェクトを見つける

1. RcloneView で **Remote** タブを開き、**Remote Manager** をクリックしてから、Google Drive リモートの **Edit** をクリックします。
2. **Show advanced options** をクリックし、**client_id** の値をコピーします(末尾は `.apps.googleusercontent.com`)。
3. [Google Cloud コンソール](https://console.cloud.google.com/)にサインインし、上部でプロジェクトを選択して、左パネルの **Clients** を開きます。

同じ ID のクライアントが表示されるはずです。一致するものがなければ、一致するまでプロジェクトを切り替えてください。クライアントを作成したことがない場合は、先に [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) に従ってください。コンソールの画面を一つずつ案内しています。

### ステップ 2 — ルート A: Drive の所有者をテストユーザーに追加する

1. 同じプロジェクトで、左パネルの **Audience** をクリックします。
2. **Test users** の下で **+ Add users** をクリックします。
3. Drive を所有する Google アカウントのメールアドレスを Gmail での表示どおりに入力し、**Save** をクリックします。

**Test users** の下にアドレスが表示され、**Publishing status** は **Testing** のままになります。この画面は当社の [client ID ガイド](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)のステップ 4 に掲載されています。

### ステップ 3 — RcloneView からリモートに再度サインインする

1. RcloneView に戻り、Google Drive リモートの **Edit Remote** をもう一度開いて **Save** をクリックします。ブラウザーで Google のサインインページが開きます。
2. 先ほど追加したアカウントを選びます。ブラウザーで複数の Google アカウントにサインインしている場合は、クリックする前にアドレスを確認してください。
3. Google は 403 の代わりに「unverified app」の警告を表示します。自分の Testing アプリでは想定どおりです。**Advanced** をクリックし、**Go to rclone (unsafe)**(Google は自分で付けたアプリ名を表示します)をクリックして、アクセスを許可します。
4. rclone の成功ページが表示されたら、タブを閉じます。

編集ではなく新しいリモートを追加する場合は、**Remote** タブの **New Remote** で **Google Drive** を選び、**Remote name** を入力して **Show advanced options** を開き、**client_id** と **client_secret** を貼り付けて **Add Remote** をクリックします。**client_id** が空の間、フォームには rclone の共有 client ID は遅かったり 403 を返したりすることがあるという警告が表示されます。

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="ダークモードの RcloneView Add Google Drive フォーム。リモート名 Team Drive、rclone の共有 client ID に関する通知、How to create your own client ID リンク" class="img-large img-center" />

### ステップ 4 — ルート B: 代わりにアプリを公開する(任意)

一人で使うならルート A で十分です。毎週サインインし直すのが面倒なら、公開する価値があります。2026 年 12 月時点の Google の [Manage App Audience](https://support.google.com/cloud/answer/15549945) ページによると、テストユーザーの承認は同意から 7 日で期限切れになるためです。

1. **Branding** を開き、**Publish app** ボタンが求める項目を入力します: アプリケーションのホームページ、プライバシーポリシーのリンク、承認済みドメイン。
2. **Audience** を開き、**Publish app** をクリックします。
3. ステップ 3 と同じようにリモートに再度サインインします。

**Audience** に本番環境の公開ステータスが表示されます。サインイン時には引き続き「unverified app」の警告が表示されますが、自分のアプリなので承諾できます。詳しくは rclone のガイド [Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) を参照してください。

## 解決したことを確認する

1. リモートがエクスプローラーペインで開き、Drive の最上位フォルダーが表示されます。
2. **Edit Remote** をもう一度開きます。**client_id** が入力されているので、共有 client ID の通知は消えています。
3. 小さなフォルダーを一つコンピューターにコピーし、ウィンドウ下部の **Transfer** タブで確認します。**Completed at** 列に時刻が表示されて完了するはずです。

<RvCta title="自分の Google client ID をプロンプトなしで貼り付け" subtitle="RcloneView は共有 client ID を使い続けている Google Drive リモートを知らせ、rclone config のプロンプトではなくフォームで client_id と client_secret を入力できます。" bullets={["client_id が空のリモートに通知を表示", "Edit Remote から Google のサインインを再度開く", "Windows、macOS、Linux で無料"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 次回の再発を防ぐ

- **すべてのアカウントを先に追加しましょう。** パートナーの Drive や 2 つ目の Gmail の Drive でも同じ client ID を使うなら、最初のサインインの前に各アドレスを **Test users** に入れておきます。[rclone フォーラム](https://forum.rclone.org/t/clientid-automation-winter-is-coming-deadline-closing-in/54145)で引用されている rclone の告知によると、client ID と secret は一つ作ればよく、すべての Google Drive リモートに追加できます。
- **7 日間の期限切れに備えましょう。** Testing 状態では 1 週間でサインインが失効し、リモートの更新が止まります。続編の記事 [Google Drive "Token has been expired or revoked"](https://rcloneview.com/support/blog/google-drive-token-has-been-expired-or-revoked-rcloneview) で 2 つの解決策を説明しています。
- **バックアップの失敗を通知で受け取りましょう。** Job Scheduling(PLUS — 14 日間の無料トライアルに含まれます)で Drive のコピーを毎晩実行するようになると、サインインの期限切れでジョブが静かに失敗します。自分の SMTP サーバーを使う Email Notifications は無料で、RcloneView Email Relay(PLUS)なら SMTP の設定なしで送信できます。
- **まずプレビューしましょう。** 大きな初回コピーの前に **Dry Run**(無料)を実行し、ファイル一覧を確認します。

## よくある質問

**Google にアプリの確認を受ける必要がありますか?** 自分で使うだけなら不要です。[このエラーに関する rclone フォーラムのスレッド](https://forum.rclone.org/t/after-completing-the-setup-wizard-and-launching-the-rclone-on-windows-10-the-message-error-403-access-denied-appears/24814)で回答者は、自分のアカウントがテストユーザーなら Testing アプリは動作し、長いアプリ確認の手続きはアプリを本番環境に切り替えるときに必要になると説明しています。当社の [client ID ガイド](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)によれば、個人利用(ユーザー 100 人未満)では通常確認は不要で、サインイン時に「unverified app」の警告を承諾するだけです。

**Google Workspace を使っています。テストユーザーを省略できますか?** サインインする全員が組織に属しているなら、同意画面の設定時に対象を **Internal** にできます。Internal アプリにはテストユーザーが不要で、Testing ステータスもありません。

**警告ページに「rclone」と表示されますか?** 同意画面で入力した **App name** が表示されます。アプリ名を `rclone` にした場合、リンクは **Go to rclone (unsafe)** になります。

## それでも解決しない場合

ログを有効にします: **Settings** > **Embedded Rclone** > **Enable rclone Logging** をオンにし、**Log level** を DEBUG に設定して **Restart Embedded Rclone** をクリックし、もう一度サインインしてから **Open log folder** をクリックします。ファイルから client secret とトークンを削除し、[RcloneView フォーラム](https://forum.rcloneview.com)に投稿してください。

## 無料の機能と PLUS が必要な機能

- New Remote、Edit Remote、**Show advanced options**、共有 client ID の通知: 無料
- 手動の Copy ジョブ、Dry Run、Job History: 無料
- 自分の SMTP サーバーを使う Email Notifications: 無料
- Job Scheduling: PLUS
- RcloneView Email Relay: PLUS

PLUS 機能は 14 日間の無料トライアルに含まれます。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

サインインが直ったら、Drive の最初の本格的なバックアップを設定しましょう: [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) で、ソースからスケジュールまでジョブの 4 ステップを紹介しています。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料。

**出典:** [Google Cloud: Manage App Audience](https://support.google.com/cloud/answer/15549945) · [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) · [rclone フォーラム: Error 403 access_denied のスレッド](https://forum.rclone.org/t/after-completing-the-setup-wizard-and-launching-the-rclone-on-windows-10-the-message-error-403-access-denied-appears/24814)

---

**関連ガイド:**

- [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Google Drive "Token has been expired or revoked" — トークンが 7 日で失効する理由と解決方法](https://rcloneview.com/support/blog/google-drive-token-has-been-expired-or-revoked-rcloneview)
- [rclone で Google Drive が遅い、または 403?原因はおそらく client ID です](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview)
- [750 GB 後の Google Drive "User rate limit exceeded": 1 日のアップロード上限を解説](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)

<CloudSupportGrid />
