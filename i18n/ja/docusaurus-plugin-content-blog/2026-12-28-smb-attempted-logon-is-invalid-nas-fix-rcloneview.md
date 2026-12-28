---
slug: smb-attempted-logon-is-invalid-nas-fix-rcloneview
title: "NAS 接続時の SMB \"The attempted logon is invalid\" エラー — ユーザー、パスワード、ドメインを直す"
authors:
  - robin
description: "NAS の SMB \"The attempted logon is invalid\" は、サーバーがユーザー、パスワード、ドメインのいずれかを拒否したという意味です。RcloneView で間違った項目を見つけて直します。"
keywords:
  - 'NAS 接続時の SMB "The attempted logon is invalid"'
  - 'couldn''t connect SMB response error'
  - 'rclone SMB 認証エラー'
  - 'rclone SMB bad username or authentication information'
  - 'STATUS_LOGON_FAILURE NAS'
  - 'rclone SMB ドメイン WORKGROUP'
  - 'Synology SMB ログイン失敗'
  - 'Windows では開けるのに rclone で開けない SMB 共有'
  - 'RcloneView SMB リモート'
tags:
  - RcloneView
  - smb
  - nas
  - synology
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# NAS 接続時の SMB "The attempted logon is invalid" エラー — ユーザー、パスワード、ドメインを直す

:::tip[クイックアンサー]

- NAS は応答したうえで、ログインを拒否しています。**Edit Remote** を開き、**user** に NAS のアカウントを入力し、**pass** に実際のパスワードを入れ直します。NAS が Windows ドメインに参加していなければ、**domain** を `WORKGROUP` に戻します。
- 4 つのステップです。NAS のユーザー名とパスワードを用意してください。アカウント側の変更が必要な場合に備えて、管理者のログイン情報もあると安心です。
- この対処はすべて無料です。拒否されたパスワードを RcloneView が繰り返し送らないようにする保護も含まれます。

:::

NAS のフォルダーをクラウドにもう 1 部置くために、RcloneView に NAS を追加しているところです。アドレスは合っていて、Windows や Finder では共有が問題なく開くのに、接続はログオンエラーで終わります。これで原因は絞れます。ネットワークは正常で、3 つのログイン項目のどれかが NAS の想定と合っていないのです。

<!-- truncate -->

## "The attempted logon is invalid" の意味

RcloneView の中で動くエンジンである rclone が出すメッセージの全文は次のとおりです。

```
couldn't connect SMB: response error: The attempted logon is invalid. This is either due to a bad username or authentication information.
```

後半はサーバー自身の返答です。Microsoft はこの文言をステータス `0xC000006D`、`STATUS_LOGON_FAILURE` として掲載しています([Microsoft NTSTATUS 値](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-erref/596a1078-e883-4972-9bbc-49e60bebca55)、2026 年 12 月時点)。したがって、ケーブル、ファイアウォール、ポート 445 の確認はもう必要ありません。そのアドレスの機器がログインを受け取り、拒否したということです。

このエラーは、リモートを開いたとき、またはマウントやジョブがリモートを使おうとしたときに現れます。RcloneView 1.6 以降では、ペインに **Sign-in failed** とその理由、**Edit Remote** と **Retry** のボタンが表示されます。

似ていて対処が異なるメッセージが 2 つあります。

- "The user account has been automatically locked because too many invalid logon attempts…" は、アカウントがロックされているという意味です。先に NAS でロックを解除してください。
- "The specified share name cannot be found on the remote server" は、ログインは成功したものの、パスの共有名が間違っているという意味です。

## 原因と対処法

| 原因 | 確認方法 | 対処法 |
|---|---|---|
| パスワードが違う、または古い | 同じアカウントで NAS の Web ページにサインインする | **pass** に入れ直す(ステップ 2) |
| **user** が空、またはコンピューターのユーザー名になっている | **user** の項目を見る。空の場合、rclone は現在のユーザー名を使う([rclone SMB](https://rclone.org/smb/)) | NAS のアカウント名を入力する |
| **domain** が合っていない | `localhost`、PC 名、以前の会社のドメインになっていないか見る | rclone の既定値である `WORKGROUP`、または実際の Windows ドメインにする |
| `rclone.conf` にパスワードを手で書き込んだ | 自分またはスクリプトがファイルを編集した | ファイルではなく、フォームでパスワードを入れ直す |
| アカウントに SMB の利用が許可されていない | 同じログインが Windows や Finder でも失敗する | NAS でそのアカウントの SMB を許可する(ステップ 4) |
| ログイン情報なしで接続しようとした | **user** と **pass** が両方とも空 | アカウントを使う。ゲストアクセスの場合は `guest` と空のパスワードを入力する |

## 手順に沿って直す

RcloneView は、ネットワーク経由で NAS にアクセスするデスクトップアプリです。以下の手順は NAS 上ではなく、お使いのコンピューターで行います。

### ステップ 1 — 拒否されたリモートを開く

1. **Remote** タブで **Remote Manager** をクリックします。
2. **Sign-in failed** と表示されたカードを探します。NAS のリモートが複数ある場合、どのログインが拒否されたかがここで分かります。

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-02.png" alt="使用量のリングが表示された MEGA、Google Drive、Home NAS のカードと、鍵アイコンと Sign-in failed が表示された Office NAS のカードがある RcloneView の Remote Manager" class="img-large img-center" />

3. **Open** をクリックして Explorer ペインで理由を読み、**Edit Remote** をクリックします。

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-01.png" alt="鍵アイコン、Sign-in failed、サインインが拒否された理由、Edit Remote と Retry のボタンが表示された RcloneView の Explorer ペイン" class="img-large img-center" />

スクリーンショットは SFTP リモートのものです。SMB リモートでも同じ画面になり、SSH の文面の代わりに上記のログオンメッセージが表示されます。

リモートの設定が表示されるはずです。設定を開くほかの方法は[リモートストレージの追加と管理](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)にあります。

### ステップ 2 — user、pass、domain を直す

SMB リモートの項目は次のとおりです。ここでは新規リモートのフォームを示します。

<img src="/support/images/en/captures/macos/new-remote-smb-mac-dark-01.png" alt="Remote name が Office NAS SMB、host が 192.168.1.20、port が 445、user が demo、pass が空、domain が WORKGROUP で、Add Remote ボタンがある RcloneView の Add SMB / CIFS フォーム" class="img-large img-center" />

1. **host**: `192.168.1.20` のように、NAS のアドレスか名前だけを入力します。`smb://`、バックスラッシュ、共有名は入れません。
2. **port**: NAS で変更していなければ `445` です。
3. **user**: `backup` など、NAS 上に作成したアカウントです。Windows や Mac のユーザー名が使えるのは、NAS に同じ名前とパスワードのアカウントがある場合だけです。
4. **pass**: いったん消して、実際のパスワードを入力します。`rclone.conf` にある変換後の値を貼り付けないでください。
5. **domain**: ローカルアカウントを使う家庭や小規模オフィスの NAS なら `WORKGROUP` です。NAS が Windows ドメインに参加している場合は、そのドメイン名を入力します。
6. **Save** をクリックします。

ログイン情報が更新され、RcloneView の画面に戻るはずです。

rclone フォーラムの 2 件の報告では、原因はそれぞれパスワードとドメインでした。あるユーザーは、パスワードが[設定ファイル内で obscure 処理されていなかった](https://forum.rclone.org/t/authentication-error-if-i-try-to-connect-an-smb-server/43061)ことに気づきました。rclone が必要とするのはその形式です。`domain = localhost` で始めた別のユーザーは、Windows では共有を開けるのに rclone では開けず、最終的に[ドメインの問題だったと報告しています](https://forum.rclone.org/t/smb-share-working-in-windows-but-not-rclone/47320)。

### ステップ 3 — RcloneView の外で同じログインを試す

それでもログオンが拒否される場合は、アカウントとリモートのどちらに問題があるかを調べます。

- **Windows:** コマンド プロンプトを開き、下の行を自分のアドレス、共有、アカウントに置き換えて実行します。`*` を付けると Windows がパスワードを尋ねます([Microsoft: net use](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/gg651155%28v=ws.11%29)、2026 年 12 月時点)。

```
net use \\192.168.1.20\backup * /user:backup
```

- **macOS:** Finder で **Go** > **Connect to Server** を選び、`smb://192.168.1.20` と入力して、同じアカウントでサインインします([Apple: サーバーに接続する](https://support.apple.com/guide/mac-help/connect-mac-shared-computers-servers-mchlp1140/mac)、2026 年 12 月時点)。

すでに開いている共有をあてにせず、ログイン情報を実際に入力してください。そのウィンドウは、保存された別のアカウントを使っているかもしれません。

このログインが成功したら、ステップ 2 に戻って **user** と **domain** を 1 文字ずつ見比べます。こちらでも失敗する場合は、ステップ 4 に進みます。

### ステップ 4 — NAS でアカウントを確認する

DSM 7 の Synology(メニューは 2026 年 12 月時点)では、管理者として次の操作を行います。

1. **Control Panel** > **File Services** を開き、**Enable SMB service** にチェックが入っているか確認します([Synology: SMB 設定](https://kb.synology.com/en-us/DSM/help/SMBService/smbservice_smb_settings))。
2. **Control Panel** > **Application Privileges** を開き、SMB を選んで **Edit** をクリックします。アカウントは **Allow** になっている必要があります。ユーザーかグループに **Deny** があると、そちらが優先されます([Synology: アプリケーション権限](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/application_appprivilege))。
3. パスワードに自信がない場合は、このアカウントに新しいパスワードを設定し、ステップ 2 をもう一度行います。

ほかのメーカーの NAS でも、同じ 3 点を確認します。SMB サービスが有効か、アカウントが有効か、そのアカウントに SMB の利用が許可されているかです。

## 直ったことを確認する

1. リモートを開き直すか、まだメッセージが表示されていれば **Retry** をクリックします。
2. 最上位に NAS の共有がフォルダーとして並ぶはずです。1 つ開いて、ファイルが見えることを確認します。
3. **Remote Manager** で **Sign-in failed** バッジが消えているはずです。
4. NAS から小さなファイルを 1 つ、ローカルフォルダーにコピーします。ログインできるのに 1 つの共有だけ開けない場合は、アカウントにその共有の権限がありません。

<RvCta title="どの NAS ログインが拒否されたか確認する" subtitle="RcloneView は、NAS がパスワードを拒否した理由を示し、直すべき項目へ案内します。" bullets={["1 回確認し、その後は再接続を停止", "SMB、SFTP、FTP、WebDAV のリモート", "Windows、macOS、Linux で無料"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 次回の予防策

- **バックアップ専用の NAS アカウントを作ります。** そうすれば、自分のパスワードを変えてもリモートは使えなくなりません。
- **パスワードを変えたら、すべてのリモートを更新します。** 1 台の NAS に SMB リモートと SFTP リモートがあり、それぞれに別のパスワードが保存されていることがあります。
- **実行が失敗したら通知を受け取ります。** Job Scheduling (PLUS — 14 日間の無料トライアルに含まれます)で NAS をクラウドにコピーしている場合、午前 2 時に見張っている人はいません。メール通知を有効にしてください。自分の SMTP サーバーなら無料で、RcloneView Email Relay (PLUS) なら SMTP の設定が不要です。

ログインに何度も失敗したあとで NAS が応答しなくなった場合は、別の問題です。[Synology に IP をブロックされた?](https://rcloneview.com/support/blog/synology-auto-block-ip-rclone-sign-in-failures-rcloneview)をご覧ください。

## まだ解決しない場合

1. Settings > **Embedded Rclone** を開き、**Enable rclone Logging** にチェックを入れます。
2. ログレベルを **DEBUG** にして、**Restart Embedded Rclone** をクリックします。実行中のマウントと転送は停止します。
3. SMB リモートを 1 回開いて、エラーを再現します。
4. **Open log folder** をクリックし、`couldn't connect SMB` を含む行を探します。

その行、NAS の機種、**domain** の値を [RcloneView フォーラム](https://forum.rcloneview.com)に投稿してください。ユーザー名とアドレスは先に消しておきます。

## FAQ

**Windows では共有が開くのに、なぜここでは開かないのですか?** Windows は、保存された資格情報や別のドメインでサインインしていることがあります。Windows が使っているアカウントを、リモートの **user** と **domain** と見比べてください。

**代わりに SFTP や WebDAV を使えますか?** はい、NAS が対応していれば使えます。どちらも RcloneView では無料で、間違えやすい **domain** の項目もありません。[SFTP の設定](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)をご覧ください。

## 無料の機能と PLUS が必要な機能

- SMB、SFTP、WebDAV のリモート: 無料。
- **Edit Remote** と **Retry** を備えたサインイン失敗時の保護: 無料。
- 自分の SMTP サーバー経由のメール通知: 無料。
- Job Scheduling と RcloneView Email Relay: PLUS。

PLUS の機能は 14 日間の無料トライアルに含まれます。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

共有が開けるようになったら、もう 1 部のコピーを作りましょう。[自宅で 3-2-1 バックアップ](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)では、NAS のリモートからクラウドへのコピーまでを説明しています。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料です。

**出典:** [Microsoft: NTSTATUS 値](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-erref/596a1078-e883-4972-9bbc-49e60bebca55) · [rclone: SMB](https://rclone.org/smb/) · [Synology: SMB 設定](https://kb.synology.com/en-us/DSM/help/SMBService/smbservice_smb_settings) · [Synology: アプリケーション権限](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/application_appprivilege)

---

**関連ガイド:**

- [Synology NAS 連携: 自動検出、設定、ファイル転送](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [RcloneView でのリモートストレージの追加と管理](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [自宅で 3-2-1 バックアップ: NAS とクラウド 1 つ](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [SFTP と SMB をローカルドライブとしてマウントする](https://rcloneview.com/support/blog/mount-sftp-smb-local-drive-rcloneview)

<CloudSupportGrid />
