---
slug: icloud-drive-on-windows-or-linux-copy-files-out-rcloneview
title: "WindowsやLinuxでiCloudストレージがいっぱい？iCloud Driveのファイルを別のクラウドへコピー — OneDriveまたはGoogle Drive"
authors:
  - morgan
description: "iCloudストレージがいっぱいで、使っているのはWindowsやLinux？RcloneViewでiCloud DriveのファイルをOneDriveやGoogle Driveにコピーし、確認してからiCloudを空けましょう。"
keywords:
  - WindowsやLinuxでiCloudストレージがいっぱい iCloud Driveのファイルを別のクラウドへコピー
  - iCloud DriveをOneDriveにコピー
  - iCloud DriveをGoogle Driveにコピー
  - LinuxでiCloud Drive
  - Windows用iCloudなしでWindowsからiCloud Drive
  - rclone iclouddrive リモート
  - 追加購入せずにiCloudストレージを空ける
  - iCloud Driveからファイルを移動
  - iCloud Drive rclone 2FA 設定
tags:
  - RcloneView
  - cloud-migration
  - onedrive
  - google-drive
  - windows
  - linux
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# WindowsやLinuxでiCloudストレージがいっぱい？iCloud Driveのファイルを別のクラウドへコピー — OneDriveまたはGoogle Drive

:::tip[クイックアンサー]

- RcloneViewの**Terminal**タブからiCloud Driveを一度接続し（Apple IDのパスワード + 2FAコード）、ブラウザのサインインでOneDriveまたはGoogle Driveを追加してから、iCloud Driveから新しいクラウドへ**Copy**ジョブを実行します。
- 7ステップ、セットアップに約15分とコピーそのものの時間がかかります。2FAコード用にiPhoneを手元に置いてください。rcloneのiCloud Driveバックエンドは実験的です。
- クラウドの接続、Copy、Dry Run、Folder Compare、Job Historyは無料です。毎週自動でコピーを再実行するにはJob Scheduling（PLUS）が必要で、14日間の無料トライアルに含まれます。

:::

iPhoneに「iCloudストレージがいっぱいです」と表示されます。OneDriveやGoogle Driveにはすでに空きがあり、より大きなiCloudプランは買いたくありません。しかしパソコンはWindowsかLinuxで、iCloud Driveと別のクラウドの間でドラッグ＆ドロップはできません。このガイドでは、そのパソコンからファイルを移し、iCloudで何かを削除する前に確認する方法を説明します。

<!-- truncate -->

## 始める前に

- **Apple IDのパスワードと、そのIDでサインインしたiPhone、iPadまたはMac。** rcloneは通常のApple IDパスワードと2FAコードでサインインします。App用パスワードは使えません（[rclone iCloud Driveドキュメント](https://rclone.org/iclouddrive/)、2026年12月時点）。
- **「Access iCloud Data on the Web」をオンにする。** iPhoneで設定 > [ユーザ名]（Appleアカウント）> iCloudを開き、**Access iCloud Data on the Web**を確認します。高度なデータ保護を使っている場合は、ステップ2の注記を読んでください。
- 移すデータに十分な空きがある**OneDriveまたはGoogle Driveのアカウント**。
- Windows（x64）またはLinux（x86_64またはARM64）上の**RcloneView 1.7以降**。LinuxではRcloneViewにデスクトップセッション（X11またはWayland）とGTK+ 3が必要です。
- **何を移すかの見当。** 例では、ある家族の`Scans`と`Kids School`フォルダが200 GBプランのうち140 GBを占めており、それをOneDriveへ移します。

:::caution iCloud Driveは実験的なrcloneバックエンドです
rcloneはiCloud DriveをTier 4「experimental」に分類しています（[rclone support tiers](https://rclone.org/tiers/)、2026年12月時点）。Appleがサービスを変更すると、動かなくなったり変わったりする可能性があります。何かを削除する前にコピーを確認してください（ステップ7）。このバックエンドにはrclone v1.69以降が必要で、RcloneViewにはそれより新しいものが同梱されています。
:::

## ステップ1 — Terminalタブを開く

Appleのサインインはセットアップ中に2FAコードを求めるため、iCloud Driveリモートはフォームではなく`rclone config`で作成します（[iCloud Driveガイド](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)）。RcloneViewの内蔵Terminalで実行するので、rcloneを別途インストールする必要はありません。

1. RcloneViewを起動します。
2. ウィンドウ下部の**Terminal**タブをクリックします。

RcloneViewの中にコマンドプロンプトが表示されます。`rclone`とスペースを入力すると、使えるコマンドが一覧表示されます。

<img src="/support/images/en/howto/rcloneview-basic/terminal/terminal-bottom.png" alt="下部パネルでTerminalタブが選択されたRcloneViewのウィンドウ" class="img-large img-center" />

## ステップ2 — iCloud Driveリモートを作成する

1. Terminalで`rclone config`と入力し、Enterを押します。
2. **New remote**として`n`を入力し、`icloud`などの短い名前を付けます。
3. `Storage>`で`iclouddrive`と入力します。
4. rcloneが`service`を尋ねたら、Enterを押して既定値の`drive`（iCloud Drive）のままにします。
5. `apple_id>`でApple IDのメールアドレスを入力します。`y`を選んで自分のパスワードを入力し、2回入力します。
6. `Edit advanced config?`には`n`と答えます。
7. `config_2fa>`でiPhoneに表示された6桁のコードを入力します。代わりに`sms`と入力すると、テキストメッセージでコードを受け取れます。
8. `y`で確定し、`q`でメニューを終了します。

```
rclone config
n                 # New remote
name> icloud
Storage> iclouddrive
apple_id> you@icloud.com
config_2fa> 123456
```

すぐに確認します：

```
rclone lsd icloud:
```

iCloud Driveの最上位フォルダが一覧表示されます。

**高度なデータ保護（ADP）がオンですか？** rcloneのドキュメントはADPに対応していると記載していますが、2FAの後にAppleが信頼できるデバイスでサインインの承認を求めることがあります。承認してください。`rclone lsd`が「Missing PCS cookies from the request」で失敗する場合、その承認が完了していません。**Access iCloud Data on the Web**をオンにし、プロンプトを承認してから`rclone config reconnect icloud:`を実行します。

## ステップ3 — RcloneViewでリモートを確認する

1. **Remote**タブで**Remote Manager**をクリックします。
2. 一覧から`icloud`リモートを探します。

ほかのリモートと並んで表示されます。ほかのクラウドと同じようにExplorerペインで開き、フォルダをいくつか見てみましょう。

<img src="/support/images/en/howto/Remote Storage Connection Settings/Connect using CLI/add-icloud-verify-step2.png" alt="rclone configで作成したiCloud Driveリモートが表示されたRcloneViewのRemote Manager" class="img-large img-center" />

## ステップ4 — OneDriveまたはGoogle Driveを追加する

1. **+ New Remote**をクリックします。
2. **Provider**タブで**Microsoft OneDrive**または**Google Drive**を選びます。
3. 名前（例：`onedrive`）を入力し、**Options**は飛ばして**Save**をクリックします。
4. 開いたブラウザウィンドウでアカウントにサインインし、アクセスを許可します。

Explorerペインに新しいリモートのフォルダが表示されます。全体の流れは[自動ログイン（OneDrive、Box …）](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)を参照してください。

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-01.png" alt="all、personal、s3_compatible、servers、virtual、businessのカテゴリタブとクラウドプロバイダの一覧が表示されたWindows版RcloneViewのNew Remoteダイアログ" class="img-large img-center" />

Google Driveでは、リモートがrcloneの共有クライアントIDを使っているとRcloneViewが通知を表示します。大量に移す場合は、先に[独自のGoogle DriveクライアントIDを使う](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)に従ってください。

## ステップ5 — SyncではなくCopyジョブを設定する

今回の移動には**Copy**を使います。Copyは転送先にファイルを追加するだけです。一方向のSyncは転送先を転送元と一致させるため、iCloudにない転送先のファイルを削除します。

**Sync**ダイアログは最初のステップでこの点を警告します：

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Configure StorageステップのWindows版RcloneView Syncダイアログ。転送元はGoogle Drive、転送先はMEGAのエイリアスで、同期によって転送先フォルダの既存データが削除される場合があるという警告が表示されている" class="img-large img-center" />

1. 左のExplorerペインで`icloud:`を、右のペインで転送先フォルダ（例：`onedrive:iCloud-Archive`）を開きます。
2. **Home**タブで**Copy**をクリックします。
3. **Configure Storage**で転送元と転送先のフォルダを確認し、`icloud-to-onedrive`などの**Job Name**を入力します（英字、数字、`-`、`_`のみ）。
4. Google Driveにも2つ目のコピーを置きたいですか？**Add Destination**をクリックしてGoogle Driveのフォルダを選びます。この1:Nコピーは無料です。
5. **Advanced Settings**は既定値のままにします。**Filtering Settings**では、大きな動画ファイルを別の場所に送る予定なら**Max file size**で除外できます。

**Configure Storage**ステップに両方のフォルダが入力されているのが見えます。

## ステップ6 — Dry Runでプレビューしてから実行する

1. **Dry run**をクリックします。RcloneViewは何も移動せずに、コピーされる内容を一覧表示します。
2. **See details**をクリックして一覧を確認します。正しいフォルダか、予期しないものがないかを見ます。
3. プレビューで**Run**をクリックします。プレビューしたジョブがそのまま実行されます。
4. 後で**Job Manager**から再実行したい場合は**Save to Jobs**をクリックします。

下部の**Transfer**タブにコピーの進行状況が表示されます。すべてのファイルがパソコンを経由するので、ジョブが終わるまでパソコンをスリープさせず、オンラインのままにしてください。

<RvCta title="Windows PCからiCloud Driveのファイルを移す" subtitle="RcloneViewは自身のTerminalでiCloud Driveのサインインを実行し、rcloneコマンドの代わりにウィンドウでファイルをコピー、プレビュー、確認します。" bullets={["rclone config用の内蔵Terminal", "コピー前のDry Runプレビュー", "Job Scheduling（PLUS）で毎週再実行"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## ステップ7 — うまくいったか確認する

3つの確認がすべて通るまで、iCloudで何も削除しないでください。

1. **Job History**：**Job Manager**を開き、`icloud-to-onedrive`の横の**History**アイコンをクリックして、実行の**Status**が**Completed**で、**Files**の数が妥当か確認します。
2. **Folder Compare**：左に`icloud:Scans`、右に`onedrive:iCloud-Archive/Scans`を開き、**Home**タブで**Compare**をクリックします。**Show left-only files**と**Show different files**をオンにします。一覧が空ならすべて届いています。ファイルが表示されたら、選択して**Copy →**をクリックします。
3. **抜き取り確認**：OneDriveのWebアプリで、特に大きなPDFや最新のファイルをいくつか開いてみます。

そのうえで容量を空けます。iPhone（ファイルApp）またはiCloud.comで、移したフォルダをiCloud Driveから削除します。

## さらに進める

iPhoneから新しいファイルが次々とiCloud Driveに入ってきます。保存したジョブの**Scheduling**ステップでJob Scheduling（PLUS — 14日間の無料トライアルに含まれます）をオンにします。**Simple**モードで**Every week**を選ぶとCopyが再実行され、新しいファイルや変更されたファイルだけがコピーされます。その時刻にRcloneViewが開いている必要があります。SMTPサーバーなしで実行ごとにメールを受け取るには、RcloneView Email Relay（PLUS）を追加します。独自のSMTPサーバーを使えば、メール通知は無料です。

## うまくいかないとき

| 症状 | 原因 | 対処 |
|---|---|---|
| `Missing PCS cookies from the request` (HTTP 423) | 高度なデータ保護の承認が完了していない、またはWebアクセスがオフ | **Access iCloud Data on the Web**をオンにし、iPhoneでプロンプトを承認して`rclone config reconnect icloud:`を実行 |
| `rclone config`に`iclouddrive`が表示されない | RcloneViewがv1.69より古い外部rcloneに接続している | そのrcloneを更新するか、Settingsタブ → **Rclone Connections**で内蔵rcloneに戻す |
| パスワードは正しいのにサインインに失敗する | App用パスワードを使った | 通常のApple IDパスワードと2FAコードを使う |
| 数週間後にリモートが動かなくなった | [rcloneのドキュメント](https://rclone.org/iclouddrive/)によると、信頼トークンの有効期間は30日（2026年12月時点） | Terminalで`rclone config reconnect icloud:`を実行し、新しい2FAコードを入力 |
| 「Google Drive daily upload limit reached」 | Googleの1日750 GBのアップロード上限（[Google](https://support.google.com/a/answer/172541)、2026年12月時点） | 翌日にジョブを再実行。コピー済みのファイルはスキップされる |

ほかのiCloud Driveのエラーについては、[iCloud Driveの同期エラーを修正する](https://rcloneview.com/support/blog/fix-icloud-drive-sync-errors-rcloneview)を参照してください。

## FAQ

**Macでもできますか？** はい、macOS版RcloneViewでも手順は同じです。

**iPhoneの写真も移りますか？** このリモートでは移りません。iCloud DriveとiCloud Photosは別のサービスで、RcloneViewではiCloud Photosは別の読み取り専用Betaリモートです。新しい写真については「次のステップ」を参照してください。

## 無料の機能とPLUSが必要な機能

- New Remote、Terminalタブ、Remote Manager：無料。
- Copyジョブ、1:N転送先、Dry Run、Job History：無料。
- Folder Compare（基本）：無料。
- Job Scheduling：PLUS。
- 独自のSMTPサーバーによるメール通知：無料。RcloneView Email Relay：PLUS。

PLUS機能は14日間の無料トライアルに含まれます。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

iCloud Driveのファイルを移したら、次にiCloudを埋めていくのはiPhoneの新しい写真です。RcloneView Mobileなら、それを自分のクラウドへ直接バックアップできます。68のクラウドの閲覧と転送は無料、ストリーミング、同期、写真バックアップ、空き容量の確保はPLUSです。**RcloneView Mobileを入手**（「RcloneView: Photo Backup」）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)。[RcloneView Mobile：スマホをバックアップ、ストリーミング、同期する](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)も参照してください。

**[RcloneViewをダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linuxで無料。

**出典：** [rclone: iCloud Drive](https://rclone.org/iclouddrive/) · [rclone: Support tiers](https://rclone.org/tiers/)

---

**関連ガイド：**

- [iCloud Drive（CLIで接続）](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)
- [Syncジョブを作成する](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [iCloudストレージがいっぱい？新しいiPhoneの写真を自分のクラウドにバックアップ](https://rcloneview.com/support/blog/icloud-storage-full-back-up-new-iphone-photos-own-cloud-rcloneview)
- [クラウドファイルの整合性を確認・検証する](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)
- [メールSMTPによるジョブ通知](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
