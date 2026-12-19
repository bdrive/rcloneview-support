---
slug: icloud-missing-pcs-cookies-error-fix-rcloneview
title: "iCloud \"Missing PCS cookies from the request\" (HTTP 423) — rcloneとRcloneViewでの解決方法"
authors:
  - casey
description: "rcloneとRcloneViewでiCloudの\"Missing PCS cookies from the request\" (HTTP 423) を解決：Webアクセス、高度なデータ保護の承認、クリーンな再接続。"
keywords:
  - 'iCloud "Missing PCS cookies from the request" (HTTP 423) 解決'
  - '"Missing PCS cookies from the request" rclone'
  - rclone iCloud HTTPエラー 423 Locked
  - rclone iclouddrive requestPCS エラー
  - iCloud 高度なデータ保護 rclone
  - Access iCloud Data on the Web rclone
  - rclone config reconnect iCloud
  - RcloneViewでiCloud Driveリモートが動かない
  - rclone iCloud trust_token cookies リセット
tags:
  - RcloneView
  - troubleshooting
  - rclone
  - cli
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# iCloud "Missing PCS cookies from the request" (HTTP 423) — rcloneとRcloneViewでの解決方法

:::tip[クイックアンサー]

- AppleがiCloud Driveを読むために必要な追加の鍵をrcloneに渡さなかった状態です。**Access iCloud Data on the Web**をオンにし、iPhoneでプロンプトを承認してから、リモートに対して`rclone config reconnect`を実行します。それでもだめならリモートを削除して作り直します。
- RcloneViewの**Terminal**タブで最大5ステップ、iPhoneを手元に置いて行います。Appleの設定変更は反映まで数時間かかることがあります。
- ここでの手順はすべて無料です。スケジュール実行（PLUS）とRcloneView Email Relay（PLUS）は14日間の無料トライアルに含まれます。

:::

iCloud Drive用の`rclone config`を終え、2FAコードも受け付けられ、リモートはRcloneViewに表示されています。ところが最初の一覧取得が`HTTP error 423 (423 Locked)`と`"errorReason":"Missing PCS cookies from the request"`で失敗します。高度なデータ保護は確かにオフなのに、このエラーが出る人もいます。メッセージの意味と解消方法を説明します。

<!-- truncate -->

## 「Missing PCS cookies from the request」の意味

2FAのサインインでrcloneはセッションを得ます。iCloud Driveのファイルを読むには、AppleのPCSクッキーも必要です。高度なデータ保護（ADP）をオンにしている場合、rcloneは2FAの後にこのクッキーを要求し、Appleは先に信頼できるデバイスでの承認を求めることがあります。クッキーが届かないと、すべてのリクエストがHTTP 423「Locked」で返されます。rcloneのドキュメントによると、このエラーや`requestPCS:`エラーは「the ADP approval flow did not complete successfully」を意味します（[rclone: iCloud Driveのトラブルシューティング](https://rclone.org/iclouddrive/#troubleshooting)、2026年12月時点）。

Apple側の説明：ADPをオンにすると、iCloud.com経由のデータへのアクセスは既定でオフになり、自分でオンにする必要があります（[Apple: iCloudデータセキュリティの概要](https://support.apple.com/en-us/102651)、2026年12月時点）。

RcloneViewでは、ExplorerペインでiCloud Driveリモートを開いたとき、またはそこから読み取るジョブがJob Historyで**Errored**として終わったときに現れます。**Terminal**タブで`rclone lsd icloud:`を実行すると、メッセージ全文が表示されます。

iCloud Driveはrcloneでは実験的なバックエンドである点に注意してください（Tier 4、[rclone support tiers](https://rclone.org/tiers/)）。Appleがサービスを変更すると動かなくなったり変わったりする可能性があり、RcloneViewにはこのためのフォームがないため、リモートは`rclone config`で作成します。

## 原因と対処

| 原因 | 確認方法 | 対処 |
|---|---|---|
| **Access iCloud Data on the Web**がオフ | iPhone：設定 > [ユーザ名]（Appleアカウント）> iCloud | オンにする（ステップ2） |
| ADPがオンで、信頼できるデバイスでの承認を逃した | セットアップ直後にエラーが出た。iPhoneやMacで承認プロンプトを受け入れていない | 再接続してプロンプトを承認（ステップ3） |
| リモートに古いクッキーや信頼トークンが残っている | ステップ2と3を済ませてもエラーが続く | リモートを削除して作り直す（ステップ4） |
| Appleが変更した設定をまだ反映していない | 直近1日以内にWebアクセスやADPを変更した | 待ってからステップ3または4を繰り返す（ステップ5） |
| 古いrcloneを使っている | Terminalで`rclone version`、**Rclone Connections**にある古い外部rclone | 内蔵rcloneを使うか、外部rcloneを更新する |

ADPについての案内は時期によって変わりました。2025年1月、rcloneの作者はフォーラムで、ADPは未対応でオフにする必要があると回答しました（[rcloneフォーラム](https://forum.rclone.org/t/rclone-1-69-icloud-issue-http-error-423-missing-pcs-cookies-from-the-request/49494)）。現在のrcloneのドキュメントは、承認ステップを経ればADPに対応すると記載しています。まず承認の手順を試し、ADPをオフにするのは最後の手段にしてください。

## 手順に沿って修正する

### ステップ1 — PCSエラーであることを確認する

1. RcloneViewで下部の**Terminal**タブをクリックします。
2. `rclone listremotes`を実行して、リモートの正確な名前を確認します。
3. `rclone lsd icloud:`を実行します（自分のリモート名を使います）。

iCloud Driveのフォルダ（修正不要）か、`423 Locked` / `Missing PCS cookies from the request`のメッセージのどちらかが表示されます。パスワードの誤りなど別のエラーは、[iCloud Driveの同期エラーを修正する](https://rcloneview.com/support/blog/fix-icloud-drive-sync-errors-rcloneview)で扱います。タブ自体の使い方は[Terminalガイド](https://rcloneview.com/support/howto/rcloneview-basic/using-terminal-in-rcloneview)を参照してください。

### ステップ2 — iCloudデータへのWebアクセスをオンにする

1. iPhoneで**設定**を開き、ユーザ名をタップします。
2. **iCloud**をタップします。
3. **Access iCloud Data on the Web**をオンにします。

スイッチがオンになっているのが見えます。ADPがオンの場合、これは既定でオフなので、触った覚えがなくても確認してください。

### ステップ3 — 方法A：再接続してデバイスで承認する

1. iPhone（またはほかの信頼できるAppleデバイス）のロックを解除して手元に置きます。
2. Terminalで次を実行します：

```
rclone config reconnect icloud:
```

3. rcloneが`config_2fa`を求めたら2FAコードを入力します。テキストメッセージでコードを受け取りたい場合は、代わりに`sms`と入力します。
4. iPhoneやMacに承認プロンプトが表示されたら承認します。
5. もう一度`rclone lsd icloud:`を実行します。

iCloud Driveの最上位フォルダが表示されます。423が続く場合はステップ4へ進みます。

### ステップ4 — 方法B：クリーンなサインインでリモートを作り直す

rcloneのドキュメントによると、古い認証状態は再接続後も残ることがあります。`cookies`と`trust_token`フィールドを消去するか、リモートを削除して作り直します。作り直すほうが簡単です：

1. **Remote**タブで**Remote Manager**を開き、iCloudリモートを削除します。iCloud上のファイルには影響しません。
2. Terminalで`rclone config`を実行し、新しいリモートとして`n`を選びます。
3. 保存済みのジョブが引き続き見つけられるよう、以前と**同じ名前**（例：`icloud`）を使います。
4. `Storage>`で`iclouddrive`と入力します。`service`は既定値の`drive`のままにします。Apple IDと通常のパスワードを入力します（rcloneはApp用パスワードを受け付けません）。
5. 2FAコードを入力し、デバイスのプロンプトを承認して、`y`で確定します。

**Remote Manager**にリモートが再び表示され、`rclone lsd icloud:`でフォルダが一覧表示されます。`rclone config`のすべてのプロンプトは[iCloud Driveガイド](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)に載っています。

これを**New Remote**で試すと、macOS版RcloneView（1.7.7）は下のダイアログを表示します。iCloud Driveは代わりにTerminalで設定します。

<img src="/support/images/en/captures/macos/new-remote-icloud-drive-mac-dark-01.png" alt="New Remoteのプロバイダ一覧の上に表示されたmacOS版RcloneViewのAdd iCloud Driveダイアログ。iclouddriveはコマンドラインインターフェースでのみ追加できるという案内と、Use CLI insteadボタン、Cancelボタン" class="img-large img-center" />

### ステップ5 — 方法C：Appleに時間を与えるか、ADPをオフにする

1. **Access iCloud Data on the Web**やADPを変更したばかりなら、待ちましょう。rcloneの作者は、変更は「may not take effect immediately」で、数時間から1日かかることもあると述べ、動くまで設定を消去して再接続するよう勧めています（[フォーラムの回答](https://forum.rclone.org/t/rclone-1-69-icloud-issue-http-error-423-missing-pcs-cookies-from-the-request/49494)）。
2. ADPがオンのまま方法Aと方法Bが失敗し続ける場合は、iPhoneでADPをオフにし（設定 > [ユーザ名] > iCloud > **Advanced Data Protection**）、ステップ4を繰り返せます。ADPはより多くのiCloudデータにエンドツーエンド暗号化を適用するため（[Apple](https://support.apple.com/en-us/102651)）、変更する前にそのトレードオフを受け入れるか決めてください。

rcloneフォーラムでは、ADPがすでにオフでWebアクセスもオンなのに同じ423が出たという報告があります（[スレッド](https://forum.rclone.org/t/missing-pcs-cookies-from-the-request-even-with-adp-disabled-prior-to-ever-using-rclone/52868)）。その場合に残る手段は、ステップ4と5（クリーンなリモート、そして時間）です。

## 直ったことを確認する

1. Terminalで`rclone lsd icloud:`が423なしでフォルダを一覧表示します。
2. ExplorerペインでiCloudリモートを開き、フォルダを2〜3個開きます。
3. 失敗していたジョブを実行します。**Job Manager**を開き、その横の**History**アイコンをクリックして、新しい実行が**Completed**になっていることを確認します。

<RvCta title="アプリを離れずにiCloud Driveを再接続" subtitle="RcloneViewは自身のTerminalでrclone config reconnectを実行し、ExplorerとJob HistoryでiCloud Driveが再び応答するかをすぐに示します。" bullets={["同梱のrcloneを実行する内蔵Terminal", "Job Historyで失敗した実行をErroredと表示", "メール通知付きのスケジュールジョブ（PLUS）"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 次回の再発を防ぐ

- **Webアクセスはオンのままにする。** 後で**Access iCloud Data on the Web**をオフにすると、エラーが再発することがあります。
- **毎月のサインインし直しを見込む。** [rcloneのドキュメント](https://rclone.org/iclouddrive/)によると、iCloudの信頼トークンの有効期間は30日です（2026年12月時点）。その後は再び`rclone config reconnect icloud:`を実行します。
- **先にプレビューする。** ジョブの無料の**Dry run**はコピー前にiCloudのファイルを一覧表示するので、サインインが壊れていれば本番の実行前にわかります。
- **その日のうちに気づく。** 独自のSMTPサーバーを使ったメール通知は無料です。RcloneView Email Relay（PLUS — 14日間の無料トライアルに含まれます）はSMTPサーバーなしで通知を送ります。Job Scheduling（PLUS）でジョブを夜間に実行しているなら、次の実行前にiCloudリモートの対応が必要だとメールで知ることができます。

## それでも解決しない場合

1. Settings → **Embedded Rclone**を開き、**Enable rclone Logging**をオンにします。
2. **Log level**をDEBUGにし、**Restart Embedded Rclone**をクリックします。
3. `rclone lsd icloud:`または失敗するジョブをもう一度実行します。
4. **Open log folder**をクリックし、ログを（Apple IDを消してから）rcloneview@bdrive.comに送るか、[RcloneViewフォーラム](https://forum.rcloneview.com)に投稿します。

## FAQ

**リモートを削除するとiCloudのデータに影響はありますか？** ありません。Remote Managerでリモートを削除しても、消えるのは接続設定だけです。

**iCloud Photosにも当てはまりますか？** RcloneViewでは、iCloud Photosは別の読み取り専用Betaリモートです。この記事はiCloud Drive用の`iclouddrive`リモートを扱っています。

**App用パスワードを使えばこれを避けられますか？** いいえ。rcloneのドキュメントによると、使えるのは2FAと組み合わせた通常のApple IDパスワードだけです。

## 無料の機能とPLUSが必要な機能

- Terminalタブ、Remote Manager、リモートの再接続：無料。
- Dry Run、Job History、rcloneのログ記録：無料。
- 独自のSMTPサーバーによるメール通知：無料。RcloneView Email Relay：PLUS。
- Job Scheduling：PLUS。

PLUS機能は14日間の無料トライアルに含まれます。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

iCloud Driveが再び応答するようになったら、始めていた作業を続けましょう。たとえば[iCloud DriveをGoogle Driveへ移行する](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview)でファイルをコピーできます。

**[RcloneViewをダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linuxで無料。

**出典：** [rclone: iCloud Drive](https://rclone.org/iclouddrive/) · [Apple: iCloudデータセキュリティの概要](https://support.apple.com/en-us/102651) · [rcloneフォーラム: HTTP error 423 "Missing PCS cookies from the request"](https://forum.rclone.org/t/rclone-1-69-icloud-issue-http-error-423-missing-pcs-cookies-from-the-request/49494)

---

**関連ガイド：**

- [iCloud Drive（CLIで接続）](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)
- [RcloneViewでTerminalを使う](https://rcloneview.com/support/howto/rcloneview-basic/using-terminal-in-rcloneview)
- [iCloud DriveをGoogle Driveへ移行する](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview)
- [メールSMTPによるジョブ通知](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [転送前にDry Runで同期をプレビューする](https://rcloneview.com/support/blog/dry-run-preview-sync-before-transfer-rcloneview)

<CloudSupportGrid />
