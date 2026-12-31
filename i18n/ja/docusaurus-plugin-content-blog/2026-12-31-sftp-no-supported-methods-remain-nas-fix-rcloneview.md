---
slug: sftp-no-supported-methods-remain-nas-fix-rcloneview
title: "SFTP \"unable to authenticate ... no supported methods remain\" — NAS とサーバーでの対処法"
authors:
  - morgan
description: "SFTP で unable to authenticate, no supported methods remain と表示されますか? エラーの角かっこを読み、RcloneView で NAS のパスワードまたは SSH 鍵を直しましょう。"
keywords:
  - 'SFTP "unable to authenticate ... no supported methods remain"'
  - 'ssh handshake failed unable to authenticate'
  - 'attempted methods none password'
  - 'attempted methods none publickey'
  - 'rclone SFTP no supported methods remain'
  - 'Synology SFTP ログイン失敗'
  - 'rclone SFTP key_file'
  - 'NAS SFTP パスワードまたは SSH 鍵'
  - 'RcloneView SFTP サインイン失敗'
tags:
  - RcloneView
  - sftp
  - nas
  - synology
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# SFTP "unable to authenticate ... no supported methods remain" — NAS とサーバーでの対処法

:::tip[クイックアンサー]

- サーバーは応答しましたが、ログインを拒否しました。"attempted methods" の後の角かっこ内の単語を見てください。`password` はパスワードの拒否、`publickey` は鍵の拒否、`none` だけなら設定したログイン方式をサーバーが受け付けないという意味です。
- RcloneView で **Edit Remote** を開き、**user** と **pass** を直すか鍵ファイルに切り替えてから、リモートを開き直します。パスワードの修正にターミナルは不要です。
- SFTP リモートとサインイン失敗時の保護は無料です。

:::

NAS のフォルダをクラウドにコピーするため、パソコンを SFTP で NAS に接続しようとしています。アドレスは正しく、NAS の電源も入っているのに、"no supported methods remain" で終わる長い行が表示されます。同じ情報で再試行しても解決せず、NAS ではパソコンがブロックされることもあります。

<!-- truncate -->

## "unable to authenticate ... no supported methods remain" の意味

メッセージの全文は次のとおりです。

```text
NewFs: couldn't connect SSH: ssh: handshake failed: ssh: unable to authenticate, attempted methods [none password], no supported methods remain
```

SFTP は SSH 上で動作し、この行は RcloneView の内部エンジンである rclone が出しています。パソコンはサーバーに到達しているので、ホストとポートは SSH サービスにつながっています。失敗したのはログインで、リモートが提示できる方式をすべて使い切ったという意味です。

rclone は、パスワード、鍵ファイル、ssh-agent でサインインできます([rclone SFTP ドキュメント](https://rclone.org/sftp/)、2026 年 12 月時点)。角かっこには試した方式が並びます。それぞれのケースを rclone 1.76 とテスト用サーバーで確認しました。

| 角かっこの中 | 起きたこと | 進む先 |
|---|---|---|
| `[none password]`(後に `keyboard-interactive` が続くこともある) | パスワードを送信し、拒否された | ステップ 2 と 3 |
| `[none publickey]` | 鍵を提示し、拒否された | ステップ 4 |
| `[none]` | 設定した方式をサーバーが受け付けない(鍵専用サーバーでのパスワードなど) | ステップ 4 |

`none` は必ず表示されます。どの方式を受け付けるかをサーバーに尋ねる最初の要求です。

## 原因と対処法

| 原因 | 確認方法 | 対処法 |
|---|---|---|
| パスワードが間違っている、または古い | 同じアカウントで NAS の Web ページにサインインする | **pass** に入力し直す(ステップ 2) |
| ユーザー名が間違っている | **user** にパソコンのユーザー名が入っている | NAS のアカウント名を入力する(ステップ 2) |
| アカウントに SFTP の権限がない | ほかのアカウントは接続できる | NAS で許可する(ステップ 3) |
| サーバーが鍵だけを受け付ける | 角かっこが `[none]` になっている | 鍵ファイルを追加する(ステップ 4) |
| サーバーに鍵が登録されていない | 角かっこが `[none publickey]` になっている | そのアカウントに公開鍵を登録する(ステップ 4) |
| パスワードを `rclone.conf` や Docker のファイルに直接貼り付けた | リモートをフォームで作成していない | **Edit Remote** で入力するか、先に `rclone obscure` で変換する |
| サーバーが特定のネットワークだけを許可している | あるネットワークでは動き、別のネットワークでは動かない | 自分のアドレスの許可を管理者に依頼する |

最後の 2 つは実例です。ある Synology ユーザーは Docker ボリューム用の[パスワードを base64 でエンコード](https://forum.rclone.org/t/cannot-mount-sftp-volume-with-docker-compose/53016)していて、代わりに `rclone obscure` を使うよう案内されました。別のスレッドでは、rclone フォーラムのユーザーが、ログはパスワードを示していたものの、[SFTP サーバー側で自分のネットワークを許可](https://forum.rclone.org/t/unable-to-connect-to-sftp-no-supported-methods-remain/52976)したらエラーが消えたと報告しています。

## 手順に沿って直す

NAS またはサーバーのアカウント名、そのパスワードまたは秘密鍵、そして自分のパソコンに入れた RcloneView 1.7 以降が必要です。RcloneView はネットワーク経由で接続するデスクトップアプリなので、NAS にはインストールしないでください。

### ステップ 1 — メッセージを読む(まだ Retry は押さない)

1. Explorer のペインで SFTP リモートを開きます。パスワードが拒否されると、**Sign-in failed** とその下に rclone のメッセージが表示されます。
2. 角かっこの中の単語を確認します。

メッセージの下に **Edit Remote** と **Retry** が表示されるはずです。

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-01.png" alt="SFTP リモート Office NAS を開いた RcloneView の Explorer ペイン。Sign-in failed と、ssh: unable to authenticate, attempted methods none password, no supported methods remain のメッセージ、Edit Remote と Retry のボタンが表示されている" class="img-large img-center" />

同じパスワードで再試行するたびに、ログイン失敗が 1 回増えます。Synology の自動ブロック(Auto Block)機能は、失敗が多すぎる IP アドレスをブロックします([Synology](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection)、2026 年 12 月時点)。RcloneView 1.6 以降はパスワードを 1 回だけ確認し、拒否されると停止します。同じパソコンのほかのツールは試行を続けることがあるので、一時停止してください。

### ステップ 2 — ユーザー名とパスワードを直す

1. **Edit Remote** をクリックします。
2. **user** を確認します。rclone は既定でパソコンのユーザー名を入れますが、NAS のアカウントとは違うことがよくあります。
3. **pass** を空にし、パスワードを手で入力します。コピーしたパスワードは末尾に空白が付くことがあります。
4. **host** と **port** を確認します。SFTP の既定値は `22` ですが、NAS では別のポートを使っていることがあります。
5. 変更を保存し、リモートを開き直します。

NAS のフォルダが表示されるはずです。項目は **Add SFTP** フォームと同じです。

<img src="/support/images/en/captures/macos/new-remote-sftp-mac-dark-01.png" alt="RcloneView の Add SFTP フォーム。Remote name は Synology SFTP、host は 192.168.1.20、port は 22、user は demo。空の pass 欄には SSH password, leave blank to use ssh-agent の説明があり、Show advanced options のリンクが見える" class="img-large img-center" />

新しく接続する場合は、[SFTP 設定ガイド](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)に従ってください。

### ステップ 3 — NAS でアカウントに SFTP を許可する

パスワードが NAS の Web ページでは通るのにここでは通らない場合は、アカウントの権限を確認します。Synology DSM 7 の場合は次のとおりです。

1. **Control Panel** > **File Services** > **FTP** を開き、SFTP の項目を探します。**Enable SFTP service** にチェックが入り、ポートがリモートと一致している必要があります。
2. **Control Panel** > **User & Group** を開き、アカウントを選んで **Edit** をクリックします。
3. アカウントが無効になっていないこと、アプリケーション権限で SFTP が許可されていることを確認します。複数のグループに属している場合は、拒否(Deny)がないか探してください。[Synology では拒否が許可より優先されます](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_user_create)。

これで **Retry** からリモートを開けるはずです。Linux サーバーの場合は、管理者に `PasswordAuthentication` と `AllowUsers` について尋ねてください。前者はパスワードログインのオン/オフ、後者はサインインできるユーザーの制限です([sshd_config マニュアル](https://man.openbsd.org/sshd_config))。

### ステップ 4 — 別の方法: 鍵でサインインする

角かっこが `[none]` または `[none publickey]` のときに使います。

1. **user** のアカウントに対して、**公開** 鍵(`.pub` ファイル)がサーバーに登録されていることを確認します。Synology の[鍵ペアのチュートリアル](https://kb.synology.com/en-us/DSM/tutorial/How_to_log_in_to_DSM_with_key_pairs_as_admin_or_root_permission_via_SSH_on_computers)に、管理者アカウントでの手順があります。こちらはターミナルを使います。
2. **Edit Remote** で **pass** を空にし、**Show advanced options** をクリックします。
3. `key_file` に **秘密** 鍵のフルパスを入力します。例: `C:\Users\you\.ssh\id_rsa` または `~/.ssh/id_rsa`。
4. 変更を保存し、リモートを開き直します。

フォルダが表示されるはずです。メッセージが "no key found" に変わった場合は、パスが `.pub` ファイルか、鍵ではないファイルを指しています。

鍵にパスフレーズがある場合は、`key_file_pass` に入力します。[rclone ドキュメント](https://rclone.org/sftp/)(2026 年 12 月時点)には、新しい OpenSSH 形式のパスフレーズ付き鍵は使えないとありますが、rclone 1.76 での私たちのテストでは開けました。拒否される場合は、鍵をパソコンの ssh-agent に読み込み、**pass** と `key_file` を空のままにします。Windows で rclone が対応するエージェントは PuTTY の Pageant だけです。

## 直ったことを確認する

1. リモートを開き、共有フォルダに入ります。ファイルが一覧表示されるはずです。
2. **Remote** タブで **Remote Manager** を開きます。パスワードが拒否されたリモートには、ほかのリモートで容量が表示される場所に **Sign-in failed** バッジが付きます。自分のリモートから消えていれば解決です。

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-02.png" alt="RcloneView の Remote Manager。MEGA、Google Drive、Home NAS には容量の使用状況のリングが、SFTP リモート Office NAS には鍵アイコンと、確認すべき Sign-in failed バッジが表示されている" class="img-large img-center" />

3. 小さなファイルを 1 つ NAS にコピーし、また戻します。アカウントが読み取りだけでなく書き込みもできることを確認できます。

<RvCta title="NAS がログインを拒否した理由がわかります" subtitle="RcloneView は rclone のメッセージを Edit Remote ボタンと一緒にそのまま表示し、パスワードが 1 回拒否されると停止します。" bullets={["SFTP、FTP、WebDAV、SMB のリモート", "鍵ファイルもパスワードも 1 つのフォームで", "Windows、macOS、Linux で無料"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 次回の予防策

- **コピー専用の NAS アカウントを作る。** 自分のパスワードを変えても、リモートが使えなくなりません。
- **パスワードを変えたら、すべてのリモートを更新する。** 同じ NAS の SFTP リモートと SMB リモートは、それぞれ別にパスワードを保存しています。
- **失敗したら通知を受け取る。** Job Scheduling (PLUS — 14 日間の無料トライアルに含まれます) で夜間に NAS をコピーするなら、メール通知もオンにしましょう。自分の SMTP サーバーを使えば無料です。Remote Control (PLUS) はジョブの状態を Slack、Discord、Telegram に送ります。

## まだ解決しない場合

1. 設定で **Embedded Rclone** を開き、**Enable rclone Logging** にチェックを入れます。
2. **Log level** を **DEBUG** にして、内蔵の rclone を再起動します。
3. リモートを 1 回開き、**Open log folder** をクリックします。
4. ホスト名とユーザー名を消してから、"handshake failed" の前後の行を [forum.rcloneview.com](https://forum.rcloneview.com) に投稿してください。

サーバー側のログも依頼しましょう。クライアントからは見えない、ログインを拒否した理由がたいてい記録されています。

## FAQ

**同じログインが WinSCP では通るのに、なぜここでは通らないのですか?** それぞれのアプリが送る内容を比べてください。ユーザー名、ポート、WinSCP が保存済みの鍵を使っているかどうかです。両方が同じパソコンで動いているかも確認しましょう。特定のアドレスだけを許可するサーバーは、2 台のパソコンを別々に扱います。

**接続できたのに、Synology で rclone コマンドがおかしな失敗をします。なぜですか?** `rclone lsd "Synology SFTP:/"` のように、パスをスラッシュで始めてください。[rclone ドキュメント](https://rclone.org/sftp/)は、先頭の `/` が必要なサーバーの例として Synology を挙げています。

**"connection refused" も同じ問題ですか?** いいえ。その場合はログインが始まってもいません。[SFTP の接続拒否とタイムアウトのエラーを直す](https://rcloneview.com/support/blog/fix-sftp-connection-refused-timeout-rcloneview)をご覧ください。

## 無料の機能と PLUS が必要な機能

- パスワードまたは鍵を使う SFTP リモート: 無料。
- サインイン失敗時の保護、**Edit Remote**、**Retry**: 無料。
- 自分の SMTP サーバー経由のメール通知: 無料。
- Job Scheduling: PLUS。
- Remote Control(Slack、Discord、Telegram): PLUS。

PLUS の機能は 14 日間の無料トライアルに含まれます。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

NAS につながったら、活用しましょう。[Synology NAS 連携](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)で、NAS のフォルダをクラウドにコピーする方法を紹介しています。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料です。

**出典(2026 年 12 月時点):** [rclone: SFTP](https://rclone.org/sftp/) · [Synology: SFTP](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_ftp_sftp) · [Synology: 保護(自動ブロック)](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection) · [OpenSSH: sshd_config](https://man.openbsd.org/sshd_config)

---

**関連ガイド:**

- [SFTP リモートの設定](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [Synology に IP をブロックされたら: 解除、修正、再接続](https://rcloneview.com/support/blog/synology-auto-block-ip-rclone-sign-in-failures-rcloneview)
- [自宅で 3-2-1 バックアップ: NAS とクラウド 1 つ](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
