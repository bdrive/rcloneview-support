---
slug: synology-auto-block-ip-rclone-sign-in-failures-rcloneview
title: "Synology に IP をブロックされた? 繰り返す rclone のサインイン失敗を止める — ブロック解除、修正、再接続"
authors:
  - kai
description: "rclone のサインイン失敗が続いて Synology に IP をブロックされましたか? DSM でブロックを解除し、RcloneView に保存したパスワードを直し、再発を防ぐ方法を説明します。"
keywords:
  - Synology に IP をブロックされた? 繰り返す rclone のサインイン失敗を止める
  - Synology 自動ブロック IP アドレス
  - Synology IP アドレス ブロック解除
  - rclone Synology サインイン失敗
  - rclone SFTP unable to authenticate Synology
  - Synology 許可リスト IP
  - NAS がバックアップ用コンピューターをブロック
  - rclone パスワード間違い IP ブロック
  - RcloneView Synology NAS
tags:
  - RcloneView
  - synology
  - nas
  - sftp
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Synology に IP をブロックされた? 繰り返す rclone のサインイン失敗を止める — ブロック解除、修正、再接続

:::tip[クイックアンサー]

- 古いパスワードを使い続けているものをすべて止め、DSM のブロックリストからお使いのコンピューターの IP アドレスを削除し、RcloneView の **Edit Remote** でパスワードを直します。
- 5 つのステップで、ターミナルは不要です。ブロックされたコンピューターでは DSM を開けないことがあるため、DSM の管理者アカウントと 2 台目のデバイスが必要です。
- RcloneView 1.6 以降は、SFTP、FTP、WebDAV、SMB のリモートでパスワードが 1 回拒否されると停止するため、失敗回数を増やし続けません。この保護は無料です。

:::

金曜日に、誰かがオフィスの Synology のパスワードを変更しました。月曜日には夜間バックアップが失敗し、バックアップ用 PC から共有フォルダーが開けません。ほかの人は普段どおり使えているのに、その 1 台からだけ NAS が停止しているように見えます。NAS は正常です。古いパスワードを何度も受け取ったため、送ってきたコンピューターをブロックしたのです。

<!-- truncate -->

## 古いパスワード 1 つでコンピューターがブロックされる理由

DSM の自動ブロック機能は、設定した分数以内に設定した回数を超えてログインに失敗した IP アドレスをブロックします。対象には SSH、FTP、SMB、WebDAV、DSM 自体などが含まれます([Synology ナレッジセンター](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection)、2026 年 12 月時点)。

バックアップツールは、誰もキーボードに触れなくてもその回数に達することがあります。rclone は失敗した同期を既定で 3 回試行し([rclone ドキュメント](https://rclone.org/docs/))、スクリプトやスケジュールされたジョブが後でまた最初から始めます。

RcloneView はバージョン 1.6 から動作が異なります。パスワードでのサインインを 1 回だけ確認し、NAS に拒否されると接続を止めて知らせます。1.7 以降は、Mount Manager やジョブのウィンドウから開始したマウントとジョブでも、同じ **Edit Remote** ボタンと **Retry** ボタンが表示されます。

## 始める前に

- **DSM の管理者アカウント**、またはそれを持っている人。
- **2 台目のデバイス**。DSM を開くために、オフィスの別の PC など、IP アドレスが異なるものを使います。
- バックアップに使う**現在の NAS のユーザー名とパスワード**。
- **ブロックされたコンピューターの IP アドレス**。そのコンピューターのネットワーク設定で確認します。インターネット経由で接続している場合、NAS から見えるのはオフィスや自宅のグローバルアドレスです。
- Windows、macOS、Linux のコンピューターで動く **RcloneView 1.7 以降**。ネットワーク経由で NAS に接続するデスクトップアプリで、Synology にはインストールしません。

## ステップ 1 — 古いパスワードを使っているものをすべて止める

先にブロックを解除すると、次の試行ですぐにリストへ戻ってしまうことがあります。

1. RcloneView の **Transfer** タブで、この NAS に関する実行中のジョブをキャンセルします。
2. **Remote** タブで **Mount Manager** を開き、この NAS を指すドライブのマウントを解除します。
3. 同じコンピューターで NAS にサインインする rclone スクリプト、スケジュールされたタスク、その他の同期ツールを一時停止します。
4. グローバルアドレスがブロックされている場合は、その回線を使うすべてのデバイスで同じことをします。1 つのアドレスを共有しているため、どのデバイスでもブロックの原因になり得ます。

これで、そのコンピューターから NAS に接続しようとするものはなくなったはずです。

## ステップ 2 — DSM のブロックリストから IP アドレスを削除

この手順は、DSM 7 用の Synology 公式ヘルプページに沿ったものです。

1. 2 台目のデバイスから、管理者として DSM にサインインします。
2. **Control Panel** > **Security** > **Protection** に進みます。
3. **Allow/Block List** をクリックし、**Block List** タブを開きます。
4. お使いのコンピューターの IP アドレスを選び、**Remove** をクリックします。

リストから自分のアドレスが消えているはずです。**Enable block expiration** も確認しましょう。**Unblock after (days)** に値を入れておくと、今後のブロックはその日数が過ぎると自然に解除されます。

アドレスがリストになかった場合、原因は自動ブロックではありません。代わりに [SFTP の接続拒否とタイムアウトエラーを解決する](https://rcloneview.com/support/blog/fix-sftp-connection-refused-timeout-rcloneview)をご覧ください。

## ステップ 3 — パスワードが拒否されたリモートを見つける

1. RcloneView の **Remote** タブで **Remote Manager** をクリックします。
2. ストレージのグラフがあるはずの場所に **Sign-in failed** と表示されたカードを探します。

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-02.png" alt="正常な 3 つのリモートにはストレージのグラフが、SFTP リモート Office NAS には鍵アイコンと Sign-in failed が表示された RcloneView の Remote Manager" class="img-large img-center" />

3. そのカードの **Open** をクリックして理由を確認します。Explorer ペインに rclone からのメッセージが表示され、その下に **Edit Remote** と **Retry** があります。

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-01.png" alt="Office NAS について Sign-in failed、ssh: unable to authenticate, attempted methods none password というメッセージ、Edit Remote ボタンと Retry ボタンを表示した RcloneView の Explorer ペイン" class="img-large img-center" />

これは SFTP の例で、文言はプロトコルとサーバーによって異なります。"Unable to authenticate" は、NAS が応答したうえでパスワードを拒否したという意味です。タイムアウトはまったく応答がなかったという意味で、ブロックされたアドレスではこう見えることがあります。rclone フォーラムのあるユーザーは、ホスティング会社に IP をブロックされた後、[タイムアウトエラーしか出なくなったと報告しています](https://forum.rclone.org/t/how-to-make-rclone-slow-ftp/26905)。

まだ **Retry** はクリックしないでください。同じ誤ったパスワードのままでは、ログイン失敗が 1 回増えるだけです。

## ステップ 4 — パスワードを直す

1. **Edit Remote** をクリックします(または **Remote Manager** のカードの **Edit**)。
2. **user** を確認します。コンピューターのユーザー名ではなく、NAS のアカウント名でなければなりません。
3. **pass** に新しいパスワードを入力します。
4. **host** と **port** を下の表と照らし合わせ、**Save** をクリックします。

| 接続 | 入力する内容 | 通常のポート |
|---|---|---|
| SFTP | **host**: NAS のアドレス。例: `192.168.1.20` | 22 |
| SMB / CIFS | **host**: NAS のアドレス。**domain**: オフィスで別の値を使っていなければ `WORKGROUP` | 445 |
| WebDAV | **url**: ポートを含む完全なアドレス。例: `https://abc.synology.me:5006` | URL に含む |

DSM で別のポートを使っている場合は、そのポートを入力します。**Add SFTP** フォームにも同じ項目があります。

<img src="/support/images/en/captures/macos/new-remote-sftp-mac-dark-01.png" alt="Remote name が Synology SFTP、host が 192.168.1.20、port が 22、user が demo で、pass が空の RcloneView の Add SFTP フォーム" class="img-large img-center" />

リモートを開き直すか、まだメッセージが表示されていれば **Retry** をクリックします。NAS のフォルダーが表示されるはずです。**Sign-in failed** バッジのあるすべてのリモートで繰り返します。1 台の NAS に SFTP リモートと SMB リモートがあり、それぞれに別のパスワードが保存されていることはよくあります。項目の詳細: [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)、[WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)。

## ステップ 5 — バックアップ用コンピューターが再びブロックされないようにする

オフィスに合うものを選びます。

- **コンピューターを許可リストに追加します。** 同じ DSM のウィンドウで **Allow List** タブを開き、**Create** > **Add IP address** をクリックしてアドレスを入力します。固定アドレスを持つ信頼できるコンピューターに限ってください。
- **オフィス内では SMB を使います。** Synology によると、SMB クライアントは自らログインを試行するため、自動ブロックは各アドレスの最初の数回の SMB 失敗を除外し、グローバルアドレスだけをブロックします([同じページ](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection))。追加するには、**New Remote** をクリックして **SMB / CIFS** を選び、フォームに入力して **Add Remote** をクリックします。

<img src="/support/images/en/captures/macos/new-remote-smb-mac-dark-01.png" alt="Remote name が Office NAS SMB、host が 192.168.1.20、port が 445、user が demo、pass が空、domain が WORKGROUP の RcloneView の Add SMB / CIFS フォーム" class="img-large img-center" />

- **バックアップ専用の NAS アカウントを用意します。** 同僚がパスワードを変えても影響を受けません。

自動ブロックは有効のままにしてください。見知らぬ人によるパスワードの推測を防ぎます。

## うまくいったか確認する

1. Explorer でリモートを開き、共有フォルダーに入ります。ファイルが一覧表示されるはずです。
2. **Remote Manager** のカードに **Sign-in failed** が表示されなくなっているはずです。
3. **Job Manager** をクリックし、バックアップジョブを選んで **Run** をクリックします。続いて **History** アイコンをクリックします。最新の実行が **Completed** になっているはずです。
4. 新しいパスワードを設定したスクリプトやほかの同期ツールを、1 つずつ再開します。翌日に DSM のブロックリストをもう一度確認してください。

<RvCta title="古いパスワード 1 つで締め出されないために" subtitle="RcloneView は NAS のパスワードを 1 回だけ確認し、拒否されると停止して、直すべきリモートを示します。" bullets={["SFTP、FTP、WebDAV、SMB に対応", "Remote Manager の Sign-in failed バッジ", "夜間の NAS バックアップ: Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## さらに活用する

夜間バックアップの失敗は、何日も気づかれないことがあります。早く気づくには:

- NAS のバックアップを Job Scheduling (PLUS — 14 日間の無料トライアルに含まれます)で実行し、すべての実行が Job History に記録されるようにします。その時刻に RcloneView が起動している必要があります。[Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution) をご覧ください。
- ジョブの結果をスマートフォンや受信トレイに送ります。自分の SMTP サーバー経由のメールは無料です。Remote Control (PLUS) は Slack、Discord、Telegram でジョブの状態を知らせます。

## うまくいかないとき

| 症状 | 原因 | 対処法 |
|---|---|---|
| 新しいパスワードを入力しても再び **Sign-in failed** になる | ユーザー名が違うか、アカウントにそのサービスへのアクセス権がない | **user** を確認し、そのアカウントで SFTP、SMB、WebDAV を使えるか管理者に尋ねる |
| 数分でまたブロックされる | 別のプログラムやデバイスがまだ古いパスワードを送っている | グローバルアドレスを共有するデバイスも含めてステップ 1 を繰り返す |
| タイムアウトするが、アドレスはブロックリストにない | サービスが無効か、ファイアウォールや誤ったポートが妨げている | [Synology NAS の検出エラーと接続エラーを解決する](https://rcloneview.com/support/blog/fix-synology-nas-detection-connection-errors-rcloneview)を参照 |
| アドレスは許可されているのにアカウントが拒否される | DSM の別機能であるアカウント保護が、ログイン失敗後に信頼されていないクライアントをブロックする([Synology](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/connection_security_account)) | 管理者が **Account** タブの **Manage Protected Accounts** で解除できます |
| パスワードは正しいのに、NAS 以外のサーバーにブロックされる | ログイン失敗ではなく、リクエストが多すぎる | Settings → **Embedded Rclone** の **Global Rclone Flags** に `--tpslimit 1` を追加する。[前述のフォーラムユーザー](https://forum.rclone.org/t/how-to-make-rclone-slow-ftp/26905)はこれでブロックされなくなったと報告していますが、ほかのリモートも遅くなります |

## FAQ

**この保護は、スクリプトで実行する rclone コマンドにも効きますか?** いいえ。RcloneView の機能なので、スクリプトを再開する前にスクリプト側のパスワードを更新してください。

**SSH 鍵を使えばこの問題を避けられますか?** SFTP では鍵がパスワードの代わりになるため、パスワードを変更してもリモートは使えなくなりません。鍵のオプションは **Show advanced options** にあります。よくある間違いは [SFTP の公開鍵認証エラーを解決する](https://rcloneview.com/support/blog/fix-sftp-public-key-authentication-errors-rcloneview)で説明しています。

## 無料の機能と PLUS が必要な機能

- SFTP、SMB、WebDAV のリモート: 無料。
- **Edit Remote** と **Retry** を備えたサインイン失敗時の保護: 無料。
- ジョブの手動実行、Job History、自分の SMTP サーバー経由のメール: 無料。
- Job Scheduling: PLUS。
- Remote Control (Slack、Discord、Telegram): PLUS。

PLUS の機能は 14 日間の無料トライアルに含まれます。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

次はバックアップそのものを見直しましょう。[Synology NAS 連携](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)では、NAS の接続からフォルダーをクラウドにコピーするまでを説明しています。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料。

**出典:** [Synology: 保護(自動ブロック)](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection) · [Synology: アカウント](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/connection_security_account) · [Synology: セキュリティとサインイン保護の仕様](https://www.synology.com/en-us/dsm/7.4/software_spec/signin_protection) · [rclone: グローバルフラグと再試行](https://rclone.org/docs/)

---

**関連ガイド:**

- [Synology NAS Integration with RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [SFTP remote setup](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [NAS を複数のクラウドにバックアップする](https://rcloneview.com/support/blog/backup-nas-to-multiple-clouds-rcloneview)
- [メール SMTP によるジョブ通知](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
