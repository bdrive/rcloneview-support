---
slug: make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview
title: "マウントした Google Drive を Drive for Desktop のように使う：重要なキャッシュ設定"
authors:
  - jay
description: "Windows でマウントした Google Drive を Drive for Desktop のように使う方法：重要な RcloneView のキャッシュ設定 4 つ、入力する値、確認方法。"
keywords:
  - マウントした Google Drive を Drive for Desktop のように使う
  - rclone マウント Google Drive キャッシュ設定
  - Google Drive マウント Windows ドライブ文字
  - vfs cache mode full Google Drive
  - Google Drive for desktop のような rclone マウント
  - Google Drive マウント ファイルを開くのが遅い
  - Folder listing cache time Google Drive
  - Maximum cache size rclone マウント
  - 起動時に Google Drive を自動マウント
  - RcloneView Mount Manager
tags:
  - RcloneView
  - google-drive
  - mount
  - vfs
  - windows
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# マウントした Google Drive を Drive for Desktop のように使う：重要なキャッシュ設定

:::tip[クイックアンサー]

- Google Drive をマウントするとき、**Cache mode** を `full`、**Maximum cache size** をディスクに合ったサイズ、**Cache retention time** と **Folder listing cache time** を長めに設定します。一度開いたファイルは次からローカルディスクから開き、Drive for desktop のストリーミングモードに近くなります。
- RcloneView 1.7 以降でターミナル不要の 4 ステップ：Drive を接続、マウントを作成、キャッシュ項目を 4 つ設定、保存してマウント。
- マウントとすべてのキャッシュ設定は無料です。RcloneView の起動時にドライブを自動でマウントするのは Auto mount（PLUS）です。

:::

Drive for desktop アプリを使わずに、Drive for desktop と同じように Google Drive をエクスプローラーのドライブ文字で使いたい。既定値でマウントしたら、30 MB の PDF を開くたびに時間がかかり、同僚がウェブで追加したファイルは数分後にしか表示されない。この両方を決めているのがキャッシュ設定です。

<!-- truncate -->

## 始める前に

- **Windows** と **RcloneView 1.7 以降**。以下のキャッシュ項目は 1.7 からこの名前です。
- **Google Drive のリモート。** まだ追加していなければステップ 1 で扱います。
- **キャッシュ用の空きディスク容量**、できれば SSD。Drive 全体ではなく、毎週作業するフォルダーのサイズを目安にしてください。
- **約 10 分。**

## Drive for desktop から真似できること、できないこと

Google は Drive for desktop の 2 つのモードを説明しています。**ストリーミング**ではファイルはクラウドにあり、ローカルストレージは作業中のファイルと最近または頻繁に使うファイルにだけ使われます。**ミラーリング**では完全なコピーがパソコンに置かれます（[Google ドライブ ヘルプ：ファイルのストリーミングとミラーリング](https://support.google.com/drive/answer/13401938)、2026 年 12 月時点）。

rclone マウントはストリーミングに近づけることができます。rclone の `full` キャッシュモードでは読み込んだデータがディスクに残り、キャッシュファイルはスパースファイルなので、アプリがファイルの先頭だけを読めばその部分だけが保存されます（[rclone mount: VFS file caching](https://rclone.org/commands/rclone_mount/#vfs-file-caching)）。ミラーではありません。一度も開いていないファイルはディスクにありません。rclone フォーラムのボランティアは、マウントは [Google Drive クライアントを再現できない](https://forum.rclone.org/t/suggested-settings-to-have-an-rclone-mounted-google-drive-behave-like-googles-app/53539)とはっきり述べています。以下の設定で、よく使うファイルがローカルのように感じられます。

## ステップ 1 — Google Drive を接続する

1. **Remote** タブで **New Remote** をクリックし、**Google Drive** を選びます。
2. 開いたブラウザーで Google アカウントにサインインし、アクセスを許可します。
3. rclone の共有クライアント ID は遅かったり 403 を返したりすることがある、という案内がフォームに表示されたら、**How to create your own client ID** に従い、リモートに `client_id` と `client_secret` を入力します。

これで **Remote Manager** に Google Drive のリモートが表示されます。一日中使うドライブなら、独自クライアント ID に 10 分かける価値があります：[独自の Google Drive クライアント ID を使う](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)。

## ステップ 2 — マウントを作成する

1. **Remote** タブで **Mount Manager** をクリックし、**New mount** を押します。
2. Google Drive のリモートを選択します。マイドライブ全体ならパスを空のままにし、`Work` などのフォルダーなら **Browse** で選びます。
3. **Standard** カード（"For opening and saving files, such as documents and photos"）を選びます。**Media streaming** は Plex、Jellyfin、動画プレーヤー向けで、読み取り専用でマウントされます。
4. **Basic** で **Mount location** を `Auto`、または `G:` など空いているドライブ文字に設定します。エクスプローラーに読みやすい名前が表示されるよう、**Volume name** に `Google Drive` などを入力します。

まだ保存しないでください。マウント画面の詳しい説明は[クラウドストレージをローカルドライブとしてマウントする](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)にあります。

## ステップ 3 — キャッシュ項目を 4 つ設定する

設定は **Basic / Cache / Playback / Folder listing / Writing / Permissions / Other** にまとめられています。空の項目には rclone 自身の値がグレーで表示されます。値は `24h` や `20G` のような rclone の書式です。

| 項目（グループ） | 入力値 | 理由 |
|---|---|---|
| **Cache mode** (Cache) | `full` | RcloneView の既定値は `writes` で、保存したものだけをキャッシュします。`full` は読んだものも残すので、もう一度開いた PDF はディスクから開きます |
| **Maximum cache size** (Cache) | 例：`20G` | rclone の既定値は無制限です。ディスクに余裕のあるサイズを選んでください |
| **Cache retention time** (Cache) | 例：`720h`（30 日） | rclone の既定値は `1h`：1 時間使われなかったファイルは削除され、次回また ダウンロードされます |
| **Folder listing cache time** (Folder listing) | 例：`24h` | rclone の既定値は `5m`。長いほど、フォルダーを開くたびに Google に問い合わせずメモリーから開きます |

1. **Cache** で **Cache mode** を `full` に設定します。
2. **Maximum cache size** と **Cache retention time** を入力します。
3. **Folder listing** で **Folder listing cache time** を入力します。

これで 4 つの項目には入力した値が黒で、それ以外には rclone のグレーの既定値が表示されます。

Google Drive でフォルダー一覧の時間を長くしても安全な理由：マウント経由の変更はすぐに反映され、ポーリングに対応するリモートでは、ほかの場所での変更も rclone がポーリング間隔 `--poll-interval`（既定値 `1m`）以内に取り込みます（[rclone mount ドキュメント](https://rclone.org/commands/rclone_mount/)、2026 年 12 月時点）。rclone フォーラムのボランティアは、Google Drive はポーリングするリモートだとして、Drive のマウントに 24 時間より[はるかに長い一覧時間を勧めています](https://forum.rclone.org/t/guidance-req-mount-flags-for-gdrive-remotes-to-emulate-windows-gdrive-client-behavior/54109)。サイズを小さくしても、ファイルが早くキャッシュから外れるだけです。Drive から失われるものはありません。

## ステップ 4 — 保存してマウントする

1. **Save and mount** をクリックします。
2. **Mount Manager** の一覧でウィンドウを開いたままにします。

これで新しい行の **Status** が `Mounted`、**Mount point** にドライブ文字が表示され、概要行がマウント済みとして数えます。

## うまくいったか確認する

1. **Mount Manager** で行が **Mounted** になっていることを確認します。⋯ メニュー → **Open folder** ですぐに開けます。

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Windows の RcloneView Mount Manager：Media streaming タグ付きの M: の Google Drive:/Music マウントと P: の Home NAS Family Photos マウント、どちらも状態 Mounted" class="img-large img-center" />

Standard のマウントも同じように表示され、**Media streaming** タグが付かないだけです。

2. エクスプローラーでは、マウントは **Volume name** の付いた通常のドライブで、写真のフォルダーはローカルディスクと同じようにサムネイルを表示します。

<img src="/support/images/en/captures/windows/mount-explorer-win-dark-01.png" alt="RcloneView でマウントしたドライブ Home NAS Family Photos (P:) の 2025 Summer フォルダーを開いた Windows エクスプローラー、大きな写真サムネイル 12 枚" class="img-large img-center" />

3. 大きな PDF を開いて閉じ、もう一度開きます。2 回目は再ダウンロードせずキャッシュから読み込みます。
4. ウェブの Google Drive にファイルを追加します。フォルダー一覧の時間を待たず、rclone のポーリング間隔（既定 1 分）以内にエクスプローラーに表示されるはずです。

<RvCta title="自分で調整できるドライブ文字の Google Drive" subtitle="RcloneView は Google Drive マウントのすべての rclone キャッシュオプションを名前付きの項目で表示するので、マウントコマンドを書かずにキャッシュモード、サイズ、保持期間を設定できます。" bullets={["手動マウントとキャッシュ項目は無料", "Mount Manager が状態とエラーを表示", "起動時の Auto mount (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## さらに — サインイン時に G: を用意する

Drive for desktop は Windows と一緒に起動します。同じ感覚にするには、**General settings** で **Launch at login** をオンにし、⋯ メニューの **Edit** でマウントを開いて **Auto mount**（PLUS — 14 日間の無料トライアルに含まれます）をオンにします。これで RcloneView は起動するたびに `G:` を自動でマウントします。ドライブを画面に開きたい場合は **Open in file manager after mounting** もオンにしてください。詳しくは：[起動時の自動マウント](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)。

**Auto mount** がオンのマウントがマウントされていない場合、Mount Manager はそれを **Disconnected** と表示します："Auto mount is on, but this is not mounted"。

## うまくいかないとき

| 症状 | 原因 | 対処 |
|---|---|---|
| 大きなファイルを開くのが毎回遅い | **Cache mode** が `writes` か `off`、または **Cache retention time** がまだ `1h` | `full` と長めの保持時間を設定し、再マウントします。[クラウドマウントでファイルを開くのが遅い問題の解決](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview)を参照 |
| システムドライブがいっぱいになる | `full` モードで **Maximum cache size** を設定していない | `20G` などのサイズを入力します。[VFS キャッシュのディスクフルエラーの解決](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview)を参照 |
| フォルダーを開くのが遅い、または Drive が 403 を返す | rclone の共有クライアント ID が制限されている | 独自のクライアント ID を作成します。[rclone で Google Drive が遅い・403 のとき](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview)を参照 |
| ウェブで編集したファイルが数分たっても古いまま | ポーリングがオフ（カスタムフラグで `--poll-interval 0`）のため、**Folder listing cache time** だけが一覧を更新している | そのフラグを削除するか、**Folder listing cache time** を短くして再マウントします。[マウントに古いファイルが表示される問題の解決](https://rcloneview.com/support/blog/fix-mount-stale-files-dir-cache-rcloneview)を参照 |
| Mount Manager の状態が **Error** | rclone がマウントできなかった（例：ドライブ文字が使用中） | 状態の横に表示される理由を読み、**Edit** で修正してから **Remount** をクリックします |

## FAQ

**ミラーリングのようにすべてのファイルをオフラインにできますか？** マウントではできません。Drive 全体をディスクに置くなら、Copy または一方向の Sync ジョブでローカルフォルダーにコピーし、マウントは閲覧用に使ってください。

**Google アカウントを 2 つマウントしておけますか？** はい。リモートごとに 1 つのマウントで、それぞれ独自のドライブ文字とキャッシュ設定を持てます。

**キャッシュは Google のストレージ容量に含まれますか？** いいえ。ディスク上のローカルコピーです。

## 無料の機能と PLUS が必要な機能

- Google Drive のリモートと独自クライアント ID：無料。
- マウント、Mount Manager、すべてのキャッシュ項目：無料。
- Launch at login と Open in file manager after mounting：無料。
- 起動時の Auto mount：PLUS。

PLUS 機能は 14 日間の無料トライアルに含まれます。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

1 週間ドライブを使ってから、キャッシュを実際にどれだけ使っているか確認し、**Maximum cache size** を調整してください。同じ Drive の動画がカクつく場合は、[Plex VFS キャッシュ設定](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview)のように、そのフォルダーを **Media streaming** カードでもう 1 つマウントしてください。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料。

**出典：** [Google ドライブ ヘルプ：パソコン版ドライブでファイルをストリーミング・ミラーリングする](https://support.google.com/drive/answer/13401938) · [rclone mount](https://rclone.org/commands/rclone_mount/) · [rclone フォーラム：マウントした Google Drive を Google のアプリのように動かす設定](https://forum.rclone.org/t/suggested-settings-to-have-an-rclone-mounted-google-drive-behave-like-googles-app/53539) · [rclone フォーラム：Google Drive リモートのマウントフラグ](https://forum.rclone.org/t/guidance-req-mount-flags-for-gdrive-remotes-to-emulate-windows-gdrive-client-behavior/54109)

---

**関連ガイド：**

- [クラウドストレージをローカルドライブとしてマウントする](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [独自の Google Drive クライアント ID を使う](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [起動時の自動マウント — RcloneView でいつでも使えるクラウドドライブ](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)
- [マウントに古いファイルが表示される問題の解決 — Dir Cache Time の解説](https://rcloneview.com/support/blog/fix-mount-stale-files-dir-cache-rcloneview)
- [VFS キャッシュのディスクフルエラーの解決](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview)

<CloudSupportGrid />
