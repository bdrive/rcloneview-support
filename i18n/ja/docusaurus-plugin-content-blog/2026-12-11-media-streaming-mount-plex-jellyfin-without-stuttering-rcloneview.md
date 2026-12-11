---
slug: media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview
title: "カクつかない Plex・Jellyfin 用 rclone マウント：Media streaming マウント — Google Drive、B2、SFTP"
authors:
  - morgan
description: "RcloneView の Media streaming マウント種類で Plex と Jellyfin 用の rclone マウントを設定します。キャッシュと先読みの値は自動入力、読み取り専用、入力するフラグはありません。"
keywords:
  - カクつかない Plex・Jellyfin 用 rclone マウント
  - Media streaming マウント RcloneView
  - rclone マウント Plex カクつき
  - rclone マウント Jellyfin バッファリング
  - Plex Google Drive マウント設定
  - Jellyfin Backblaze B2 マウント
  - Plex ライブラリ用 SFTP マウント
  - rclone vfs read ahead Plex
  - Mount Manager RcloneView
  - メディアサーバー用の読み取り専用クラウドマウント
tags:
  - RcloneView
  - mount
  - plex
  - media
  - feature
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# カクつかない Plex・Jellyfin 用 rclone マウント：Media streaming マウント — Google Drive、B2、SFTP

:::tip[クイックアンサー]

- RcloneView 1.7 以降では、マウントを作成するときに **Media streaming** を選びます。動画プレーヤー向けのキャッシュと先読みの値を入力し、フォルダーを読み取り専用でマウントするので、VFS フラグを手作業で調整する必要はありません。
- ターミナル不要、Mount Manager で 4 ステップです：リモートフォルダーを選ぶ、**Media streaming** を選ぶ、マウント先を設定する、**Save and mount**。リモート（Google Drive、Backblaze B2、SFTP）はあらかじめ追加しておきます。
- マウントと Mount Manager は無料です。起動のたびに再マウントするには **Auto mount**（PLUS）が必要です。

:::

映画やドラマのライブラリを Google Drive、Backblaze B2 のバケット、または SFTP で接続するマシンに置き、Plex や Jellyfin が rclone マウント経由で読み込んでいます。エピソードが飛んだり、バッファリングで止まったり、再生開始まで 30 秒かかったりし、フォーラムのスレッドはどれも違う `--vfs-*` フラグの羅列で答えます。

<!-- truncate -->

## 新機能

Windows、macOS、Linux の RcloneView 1.7 以降では、新規マウントとマウント編集のウィンドウが 2 枚のカードから始まります。**Standard** は「For opening and saving files, such as documents and photos」です。**Media streaming** は「so Plex, Jellyfin and video players can read videos without stuttering」キャッシュと先読みの値を入力します。さらに読み取り専用でマウントし、最大キャッシュサイズをディスクの空き容量から決めます。Mount Manager はこれらのマウントに「Media streaming」タグを付けます。どちらのカードも Windows、macOS、Linux で無料です。

プリセットが変えるのは読み取りの経路です。rclone はプレーヤーより `--buffer-size` と `--vfs-read-ahead` の分だけ先を読み、前者はメモリーに、後者はディスクに置きます（[rclone mount ドキュメント](https://rclone.org/commands/rclone_mount/)、2026 年 12 月時点）。Media streaming カードはキャッシュと先読みの値を代わりに入力します。各キャッシュモードの働きは [RcloneView の VFS キャッシュで Plex のパフォーマンスを最適化](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview) を読んでください。この記事では設定だけを扱います。

## 始める前に

- Plex Media Server または Jellyfin を動かしているのと同じコンピューターに、RcloneView 1.7 以降をインストールします。マウントはローカルフォルダーやドライブ文字なので、メディアサーバーはそのすぐ隣にある必要があります。RcloneView はデスクトップアプリでディスプレイが必要です。ヘッドレスサーバーでは、そのサーバー上で rclone のコマンドラインを使ってください。
- ライブラリのあるリモートを追加済みであること：Google Drive（ブラウザーでサインイン）、Backblaze B2（Application Key ID と Application Key、[Backblaze B2 ガイド](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) を参照）、または SFTP（ホストと SSH ログイン、[SFTP ガイド](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp) を参照）。
- キャッシュ用のディスク空き容量。プリセットは空き容量からキャッシュサイズを決めるため、システムディスクがほぼ満杯だと余裕がほとんど残りません。
- 所要時間は約 5 分。

## ステップ 1 — Mount Manager を開いて新しいマウントを始める

1. **Remote** タブをクリックし、**Mount Manager** をクリックします。
2. **New mount** をクリックします。
3. リモートを選び、**Browse** でライブラリフォルダー（例：`Movies` や `Music`）を選びます。

リモートパスが入力されたマウントウィンドウが表示されます。エクスプローラーから始めることもできます。[マウントガイド](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) のとおり、フォルダーを選んでパネルツールバーの Mount アイコンをクリックします。

## ステップ 2 — Media streaming を選ぶ

1. ウィンドウ上部の **Media streaming** カードをクリックします。
2. キャッシュと先読みのフィールドはプリセットが入力したままにします。空のフィールドには rclone 自身の値がグレーで表示されるので、何も入力する必要はありません。

**Media streaming** が選択され、**Read only** がオンになっているはずです。

<img src="/support/images/en/captures/macos/mount-media-streaming-mac-dark-01.png" alt="macOS の RcloneView マウントウィンドウ：Plex と Jellyfin 向けの Media streaming 種類が選択され、読み取り専用でキャッシュと先読みの値が入力済み、Google Drive /Music のマウント先は /Users/Shared/RcloneView/Music、共有 client ID についての案内が表示されている" class="img-large img-center" />

`client_id` が空の Google Drive リモートでは、スクリーンショットの案内が表示されます。rclone の共有 client ID は遅かったり 403 を返したりすることがあります。メディアライブラリは多くのフォルダーを一覧するので、Plex をマウントに向ける前に [独自の Google Drive Client ID を使う](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) に従ってください。

## ステップ 3 — マウント先を設定する

1. **Mount location** で、Windows ではドライブ文字用に **Auto** のままにするか、一覧から 1 つ選びます。macOS と Linux では **Browse** をクリックし、`/Users/Shared/RcloneView/Movies` のような空のフォルダーを選びます。
2. 新しいファイルが届く SFTP ライブラリでは、マウント設定で **Refresh new files** を設定すると、再マウントせずに新しいエピソードが表示されます。Windows では cmount が別プロセスで動作しているときは使えません。

**Mount location** の下に実際のパス（Windows ではエクスプローラーのドライブ名も）が表示されます。macOS では Media streaming は常に nfsmount を使うので、追加でインストールするものはありません。

## ステップ 4 — 保存してマウントする

1. **Save and mount** をクリックします。

Mount Manager に、状態が **Mounted** で「Media streaming」タグの付いた行が表示されます。

## うまくいったか確認する

1. Mount Manager の概要行を読みます：「\{n\} mounts · \{m\} mounted · 0 need attention」。
2. 行の **⋯** をクリックし、**Open folder** をクリックします。Finder またはファイルエクスプローラーでライブラリフォルダーが開きます。
3. **⋯** → **Copy path** を使い、そのパスを Plex や Jellyfin のライブラリのフォルダー一覧に貼り付けます。
4. 長いファイルを 1 本最初から最後まで再生し、1 回先へシークします。

<img src="/support/images/en/captures/macos/mount-manager-mac-dark-01.png" alt="macOS の RcloneView Mount Manager：Media streaming タグ付きの Google Drive:/Music が /Users/Shared/RcloneView/Music に、Home NAS:/Family Photos がマウントされ、どちらも nfsmount で Mounted、概要 2 mounts · 2 mounted · 0 need attention" class="img-large img-center" />

マウントが切れると、状態は rclone の理由と時刻つきの **Error** に変わり、**Remount** ボタンで元に戻せます。

<RvCta title="Plex 用にメディアライブラリをマウント" subtitle="Media streaming を選ぶと RcloneView が動画再生向けのキャッシュと先読みの値を入力するので、手書きの VFS フラグなしでライブラリをマウントできます。" bullets={["Media streaming マウント種類、読み取り専用", "Mount Manager で状態確認と Remount", "起動時の Auto mount（PLUS）"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## さらに進める

- **メディアサーバーの起動前にライブラリを用意しておく。** マウントウィンドウで **Auto mount**（PLUS — 14 日間の無料トライアルに含まれます）をオンにします。マウントが欠けているときは Mount Manager に **Disconnected**（「Auto mount is on, but this is not mounted」）が表示されるので、夜間に再起動したサーバーにすぐ気づけます。[起動時の Auto Mount](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview) で手順を説明しています。
- **サーバーを別の PC に移しますか？** Remote Manager でツールチップが「Back up or restore remotes」のメニューを開き、**Export remotes to a file…**（Remote Import & Export（PLUS）、7 日間トライアル）を使い、新しいマシンで **Import remotes from a file…** を使います。**Leave out passwords and tokens** にチェックしていない場合、そのファイルは非公開にしてください。

## うまくいかないとき

| 症状 | 原因 | 対処 |
|---|---|---|
| Plex がファイルを追加したりメディアを削除したりできない | Media streaming マウントは設計上読み取り専用 | エクスプローラーや同期ジョブでファイルを追加するか、書き込み用に **Standard** マウントをもう 1 つ作ります |
| Mount Manager の状態が **Error** | 接続が切れた。rclone の理由が表示される | **Remount** をクリックします。SFTP で **Sign-in failed** の場合は **Edit Remote**、続けて **Retry** を使います |
| Google Drive の一覧が遅い、または 403 を返す | リモートが rclone の共有 client ID を使っている | [独自の client ID を作成](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) し、Edit Remote に入力します |
| 再起動後に Plex のライブラリが空になる | サーバー起動時にマウントされていなかった | Mount Manager からマウントして再スキャンするか、Auto mount（PLUS）をオンにします |
| 1 台の端末でだけカクつく | マウントが原因ではない可能性：ある [rclone フォーラムのスレッド](https://forum.rclone.org/t/vfs-mount-stuttering-skipping-during-plex-playback/28148) では、ログ上はキャッシュから再生されており、投稿者はその後ブラウザーのプレーヤーを疑いました | マウント設定を変える前に、同じファイルを別のプレーヤーで試します |

## よくある質問

**まだバッファリングします。マウントが問題ですか？** まず時間がどこでかかっているかを確認します。ある [rclone フォーラムのスレッド](https://forum.rclone.org/t/lots-of-buffering-plex-via-rclone-mount/31367) では、ログでファイルがすでにキャッシュにあることがわかり、問題はサーバー、プレーヤーまでのネットワーク、またはトランスコードに絞られました。Plex がダイレクトプレイかトランスコードか、サーバーとプレーヤーが離れていないかを確認してください。

**プリセットが入力した値は変更できますか？** はい。設定は Basic、Cache、Playback、Folder listing、Writing、Permissions、Other にまとめられ、すべてのフィールドは編集できます。

**Jellyfin や他のプレーヤーでも使えますか？** はい。マウントは普通のフォルダーやドライブなので、そのコンピューター上のどのメディアサーバーでも読めます。

## 無料の機能と PLUS が必要な機能

- Media streaming マウント種類と手動マウント：無料。
- Mount Manager、**Remount**、**Open folder**、**Copy path**：無料。
- 起動時の Auto mount：PLUS。
- Remote Import & Export：PLUS（7 日間トライアル）。

PLUS 機能は 14 日間の無料トライアルに含まれます。[料金](https://rcloneview.com/src/pricing.html) をご覧ください。

## 次のステップ

再生が安定したら、[RcloneView の VFS キャッシュで Plex のパフォーマンスを最適化](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview) でディスクとライブラリのサイズに合わせてキャッシュを調整しましょう。同じライブラリをスマートフォンでも見たいですか？RcloneView Mobile はクラウドの動画をストリーミングでき（PLUS）、68 のクラウドを無料で閲覧・転送できます：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) · [アプリでできること](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料。

**出典：** [rclone mount ドキュメント](https://rclone.org/commands/rclone_mount/) · [rclone フォーラム：Plex 再生中の VFS マウントのカクつき](https://forum.rclone.org/t/vfs-mount-stuttering-skipping-during-plex-playback/28148) · [rclone フォーラム：rclone マウント経由の Plex のバッファリング](https://forum.rclone.org/t/lots-of-buffering-plex-via-rclone-mount/31367)

---

**関連ガイド：**

- [クラウドストレージをローカルドライブとしてマウント](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [RcloneView の VFS キャッシュで Plex のパフォーマンスを最適化 — スムーズなクラウド再生](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview)
- [起動時の Auto Mount — RcloneView でいつでも使えるクラウドドライブ](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)
- [起動時の Auto Mount が動かないときの対処 — RcloneView でクラウドドライブを復旧](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)

<CloudSupportGrid />
