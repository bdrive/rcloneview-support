---
slug: icloud-drive-http-error-400-connect-fix-rcloneview
title: "rclone 接続時の iCloud Drive「HTTP error 400」 — 試すべきこと"
authors:
  - kai
description: "rclone と RcloneView で iCloud Drive の「HTTP error 400」や「Invalid Session Token」が出たら：rclone のバージョン確認、サインインのやり直し、ユーザーが効果を報告している方法を紹介します。"
keywords:
  - 'rclone 接続時の iCloud Drive「HTTP error 400」'
  - 'rclone iCloud Invalid Session Token'
  - 'rclone iclouddrive 400 Bad Request'
  - 'rclone config reconnect icloud エラー'
  - 'rclone authSRPInit HTTP error 400'
  - 'iCloud Drive rclone Mac'
  - 'rclone iCloud user-agent 回避策'
  - 'rclone iCloud 2FA が表示されない'
  - 'RcloneView iCloud Drive 設定'
tags:
  - RcloneView
  - troubleshooting
  - rclone
  - macos
  - cli
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# rclone 接続時の iCloud Drive「HTTP error 400」 — 試すべきこと

:::tip[クイックアンサー]

- メッセージに `Invalid Session Token` とある場合は、rclone のバージョンを確認してください。rclone は v1.74.0 で iCloud のサインイン方式を置き換えており、このメッセージの報告はそれより古いバージョンのものです。更新してから、リモートを作り直します。
- v1.74 以降でも 400 が出る場合は、まっさらなリモートでやり直してください。このケースには確認済みの解決策がないため、Mac でサインインを避ける方法も紹介します。
- RcloneView の Terminal タブで最大 5 ステップです。iPhone などの信頼できるデバイスを手元に用意してください。どのステップも無料です。

:::

Mac の `rclone config` に Apple ID とパスワードを入力したところ、2FA コードを求められる代わりに、rclone が `HTTP error 400 (400 Bad Request)` で止まった。あるいは、1 か月間動いていたリモートが再接続できなくなった。パスワードは正しいのかもしれません。この問題に遭った人の中には、iCloud.com には引き続きサインインできた人もいます。

<!-- truncate -->

:::caution[iCloud Drive は rclone の実験的なバックエンドです]
rclone はこれを Tier 4「Experimental」に分類しています（[rclone のサポート階層](https://rclone.org/tiers/)、2026 年 12 月時点）。Apple がサインインを変更するたびに、動かなくなったり挙動が変わったりする可能性があります。以下の対処は、変更履歴に記載された内容とユーザーの報告に基づくもので、保証するものではありません。
:::

## 「HTTP error 400」の意味

ログインが完了する前に、Apple のサインインサーバーが rclone のリクエストを拒否したという意味です。そのため、2FA の確認が表示されないことがよくあります。`rclone config` でリモートを作成するときや、古いセッションが切れた後に `rclone config reconnect` を実行したときに現れます。メッセージには 2 種類あります。

```
HTTP error 400 (400 Bad Request) returned body: "{\"success\":false,\"error\":\"Invalid Session Token\"}"
```

こちらは、2025 年 7 月から 2026 年 2 月まで続いた [rclone フォーラムの 60 件の投稿があるスレッド](https://forum.rclone.org/t/icloud-connect-not-working-http-error-400/52019)で多数報告されており、macOS、Linux、Windows で発生しています。そこに投稿されたバージョン番号は v1.70 から v1.72 です。

```
authSRPInit: HTTP error 400
"serviceErrors": [{"code": "-900007"}]
```

こちらは（ここでは短縮しています）新しいサインインのコードから出るものです。あるユーザーが、Apple シリコン Mac の rclone v1.76.0 で発生したと [2026 年 12 月に報告しました](https://forum.rclone.org/t/icloud-drive-sign-in-fails-with-http-401-20283-on-rclone-v1-76-0/54580)。

## 原因と解決方法

| 原因 | 確認方法 | 対処 |
|---|---|---|
| rclone が v1.74.0 より古く、以前のサインイン方式を使っている | メッセージに `Invalid Session Token` とあり、`rclone version` が v1.73 以下を示す | rclone を更新する（ステップ 1 と 2） |
| 保存されたセッションが終了した | リモートを作って約 1 か月。信頼トークンの有効期間は 30 日 | 再接続する（ステップ 3） |
| 古いサインインデータがリモートに残っている | 再接続しても同じエラーになる | リモートを作り直す（ステップ 4） |
| Apple が新しいサインインの最初のリクエストを拒否している | v1.74 以降で `authSRPInit` と `-900007` が出る | 時間をおいて再試行するか、サインインを省く（ステップ 4 と 5） |
| アプリ用パスワード | Apple のアカウントページで特定のアプリ用に生成したパスワードである | 通常の Apple ID パスワードを使います。[rclone のドキュメント](https://rclone.org/iclouddrive/)によると、アプリ用パスワードは受け付けられません |

## 手順に沿って解決する

### ステップ 1 — 動いている rclone を確認する

1. RcloneView ウィンドウのフッターを見ます。接続中の rclone が、`rclone v1.76.0` のように表示されます。
2. 下部の **Terminal** タブをクリックし、次を実行します。

```
rclone version
```

どちらにも v1.74.0 以上が表示されるはずです。iCloud Drive は v1.69 からありますが、[rclone の変更履歴](https://rclone.org/changelog/)では v1.74.0（2026 年 5 月）に「Replace plaintext signin with SRP authentication」と記載されています。その後のリリースでも修正が続き、v1.74.3 では Advanced Data Protection 使用時の承認が、v1.75.0 では正しい 2FA コードが 409 で失敗する問題が直りました。

番号が違う場合や、別のターミナルアプリで 400 が出た場合は、Mac にもう 1 つ、おそらく古い rclone があります。

### ステップ 2 — 古い rclone を更新する

1. RcloneView 本体を更新します。**Help** タブ → **Check for Updates**。現在のビルドには rclone v1.76.0 が同梱されています。
2. rclone だけを更新する場合は、**Settings** → **Rclone Connections** を開き、内蔵の接続で **Self Update** をクリックしてから **Install Stable** をクリックします。画面は[接続のガイド](https://rcloneview.com/support/howto/rcloneview-basic/connection-manager)にあります。Linux では同梱の rclone をこの方法で置き換えられないため、新しい RcloneView パッケージをダウンロードしてください。
3. もう一度 `rclone version` を実行します。

新しい番号が表示されるはずです。すでに v1.74 以降だった場合は、ステップ 3 に進みます。

### ステップ 3 — 方法 A：既存のリモートを再接続する

リモートを初めて作成する場合は、ステップ 4 に進んでください。

1. iPhone で「設定」>「Apple Account」>「iCloud」を開き、**Access iCloud Data on the Web**（Web で iCloud データにアクセス）をオンにします。rclone に必要な設定です。
2. Terminal で `rclone listremotes` を実行し、正確なリモート名を確認します。
3. 自分のリモート名の末尾にコロンを付けて、次を実行します。

```
rclone config reconnect icloud:
```

4. `config_2fa>` にコードを入力します。Apple のデバイスが手元にない場合は、`sms` と入力するとテキストメッセージで受け取れます。

コマンドがエラーなしで終わるはずです。電話に 2 回目の 2FA ポップアップが出たというユーザーが複数おり、うまくいったのは最初のコードでした。

### ステップ 4 — 方法 B：リモートを作り直す

rclone のドキュメントは、古い状態が残っている場合、以前のサインインデータを消去するか、リモートを削除して作り直すことを勧めています。

1. **Remote** タブで **Remote Manager** を開き、iCloud のリモートを削除します。削除されるのは接続だけで、ファイルは消えません。
2. Mac で **New Remote** → **iCloud Drive** から始めると、RcloneView 1.7.7 はコマンドラインを使うよう案内します。

<img src="/support/images/en/captures/macos/new-remote-icloud-drive-mac-dark-01.png" alt="macOS 版 RcloneView の Add iCloud Drive ダイアログ。iclouddrive はコマンドラインインターフェイスでのみ追加できると表示され、Use CLI instead と Cancel のボタンがある" class="img-large img-center" />

3. **Terminal** タブで `rclone config` を実行し、`n` と入力します。
4. 保存済みのジョブがそのまま使えるように、以前と同じ名前を入力します。`Storage>` では `iclouddrive` と入力します。
5. `service>` は `drive` のままにします。Apple ID を入力し、自分のパスワードを入力するために `y` と答え、通常のパスワードを入力します。
6. 詳細設定には `n` と答え、2FA コードを入力し、`y` で確定します。`q` と入力して設定を終了します。

これで **Remote Manager** にリモートが表示されるはずです。各プロンプトは [iCloud Drive のガイド](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)に記載しています。

まだ `-900007` が出ますか？しばらく置いてからもう一度実行してください。12 月に報告したユーザーの場合、同じ Mac での 2 回の試行がそれぞれ別の箇所で失敗したため、1 回の失敗から分かることは多くありません。

### ステップ 5 — 方法 C：Mac でサインインを省く

Mac の Finder にはすでに iCloud Drive があります。ファイルを別のクラウドや NAS に移すことが目的なら、rclone のバックエンドを使わずに済みます。

1. Finder で **iCloud Drive** を開き、必要なフォルダーを通常のフォルダー（例：`~/icloud-export`）にコピーします。Mac に十分な空きがあることを確認してください。
2. Finder のコピーが終わるまで待ちます。
3. RcloneView で、片方のペインにそのローカルフォルダーを、もう片方にコピー先を開きます。
4. **Home** タブで **Copy** をクリックし、**Dry run** を実行してから **Run** をクリックします。

**Transfer** タブにファイルが届く様子が表示されるはずです。ローカルフォルダーが空に見える場合は、macOS がアクセスをブロックしています。[Mac でローカルフォルダーが表示されない場合](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac)を参照してください。

## もう役に立たない回避策

- **ランダムな文字列を指定した `--user-agent`。** 2025 年 9 月にはユーザーが効果を確認していました。2025 年 11 月、この方法を投稿した本人が、Apple が現在はブロックしているようだと書き、その後の返信も同じ見方です。
- **ソースから rclone をビルドする。** 役に立った人とそうでない人がいました。また、新しいサインイン方式より前のバージョン向けの方法です。
- **ブラウザーから Cookie をコピーするスクリプト。** 2026 年 2 月まで成功の報告がありました。有効な iCloud セッションを第三者のスクリプトに渡すことになるため、検討する前に最新の rclone を試してください。

## 解決したことを確認する

1. Terminal で `rclone lsd icloud:` を実行します。iCloud Drive の最上位のフォルダーが一覧表示されるはずです。
2. Explorer のペインでリモートを開き、2～3 個のフォルダーに入ってみます。
3. 失敗したジョブを実行します。**Job History** に **Completed** と表示されるはずです。

代わりに `Missing PCS cookies` で一覧表示が失敗する場合、400 は解決しており、別の問題が起きています。[PCS Cookie エラーを解決する](https://rcloneview.com/support/blog/icloud-missing-pcs-cookies-error-fix-rcloneview)をご覧ください。

<RvCta title="iCloud のサインインを 1 つのウィンドウで試す" subtitle="RcloneView はフッターに rclone のバージョンを表示し、内蔵の Terminal で rclone config を実行できるので、確認、再接続、iCloud Drive の閲覧を 1 か所で行えます。" bullets={["rclone config に使える内蔵 Terminal", "フッターに表示される rclone のバージョン", "RcloneView のリレー経由のメール通知 (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 次回に備えて予防する

- **毎月のサインインを予定に入れる。** 信頼トークンの有効期間は 30 日です（[rclone のドキュメント](https://rclone.org/iclouddrive/)、2026 年 12 月時点）。切れる前に、`rclone config reconnect icloud:` をカレンダーに入れておきましょう。
- **実行の失敗を通知で受け取る。** Job Scheduling (PLUS — 14 日間の無料トライアルに含まれます) で毎晩 iCloud Drive をコピーしている場合、セッションが切れるとバックアップが止まります。自分の SMTP サーバーを使うメール通知は無料で、RcloneView Email Relay (PLUS) ならサーバーは不要です。

## まだ解決しない場合

1. **Settings** → **Embedded Rclone** を開き、**Enable rclone Logging** をオンにします。
2. **Log level** を DEBUG に設定し、**Restart Embedded Rclone** をクリックします。
3. エラーが記録されるように、iCloud のリモートをもう一度開きます。設定中の失敗の場合は、Terminal で `rclone config -vv` を実行し、最後の数行をコピーします。
4. **Open log folder** をクリックします。テキストから Apple ID、Cookie、トークンを取り除き、rclone のバージョンを添えて [RcloneView フォーラム](https://forum.rcloneview.com)に投稿してください。

## FAQ

**Apple にアカウントをブロックされているのですか？** 報告からはそのようには見えません。確認したユーザーは、rclone が拒否されている間も iCloud.com にサインインできました。

**`iCloud.com.cn` とともに HTTP error 302 が出ます。同じ問題ですか？** いいえ。この応答は中国本土のアカウントに関するものです。2025 年 10 月、フォーラムのボランティアが、rclone はこれらのアカウントに対応していないと確認しました。

## 無料の機能と PLUS が必要な機能

- Terminal タブ、Remote Manager、rclone の更新：無料。
- Copy ジョブ、Dry Run、Job History：無料。
- 自分の SMTP サーバーを使うメール通知：無料。RcloneView Email Relay：PLUS。
- Job Scheduling：PLUS。

PLUS の機能は 14 日間の無料トライアルに含まれます。[料金](https://rcloneview.com/src/pricing.html) をご覧ください。

## 次のステップ

`rclone lsd icloud:` でフォルダーが一覧表示されたら、セッションが新しいうちに 2 つ目のコピーを作りましょう：[iCloud Drive から Google Drive へ移行する](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview)。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料。

**出典：** [rclone：iCloud Drive](https://rclone.org/iclouddrive/) · [rclone の変更履歴](https://rclone.org/changelog/) · [rclone フォーラム：iCloud HTTP error 400](https://forum.rclone.org/t/icloud-connect-not-working-http-error-400/52019) · [rclone フォーラム：v1.76.0 でサインインに失敗](https://forum.rclone.org/t/icloud-drive-sign-in-fails-with-http-401-20283-on-rclone-v1-76-0/54580)

---

**関連ガイド：**

- [iCloud Drive（CLI で接続）](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)
- [RcloneView で Terminal を使う](https://rcloneview.com/support/howto/rcloneview-basic/using-terminal-in-rcloneview)
- [iCloud「Missing PCS cookies from the request」（HTTP 423） — 解決方法](https://rcloneview.com/support/blog/icloud-missing-pcs-cookies-error-fix-rcloneview)
- [iCloud Drive から Google Drive へ移行する](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview)

<CloudSupportGrid />
