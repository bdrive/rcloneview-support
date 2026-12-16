---
slug: mount-cloud-storage-on-macos-nfsmount-explained-rcloneview
title: "macOS でクラウドストレージをマウント: nfsmount、FUSE-T、macFUSE を解説 — カーネル拡張は不要"
authors:
  - robin
description: "macOS でクラウドストレージをマウント: nfsmount、FUSE-T、macFUSE の違い、RcloneView が nfsmount で Google Drive、OneDrive、SMB を Finder にマウントする理由と手順。"
keywords:
  - macOS クラウドストレージ マウント nfsmount FUSE-T macFUSE 解説
  - rclone nfsmount macOS
  - macFUSE なしで Mac に rclone mount
  - FUSE-T vs macFUSE vs nfsmount
  - Google Drive を Finder にマウント
  - Mac で OneDrive をフォルダーとしてマウント
  - Mac rclone SMB 共有 マウント
  - RcloneView Mount Manager macOS
  - rclone mount Mac Sequoia
  - カーネル拡張なしの macOS クラウドドライブ
tags:
  - RcloneView
  - macos
  - mount
  - google-drive
  - onedrive
  - smb
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# macOS でクラウドストレージをマウント: nfsmount、FUSE-T、macFUSE を解説 — カーネル拡張は不要

:::tip[クイックアンサー]

- macOS では、RcloneView は **nfsmount** でマウントします。rclone が Mac 上で小さな NFS サーバーを動かし、macOS 内蔵の NFS クライアントがそれをフォルダーに接続します。macFUSE(カーネル拡張)や FUSE-T はインストールしません。
- ターミナル不要、Mount Manager で 4 ステップ: リモートのフォルダーを選び、**Standard** か **Media streaming** を選び、空のフォルダーをマウント先にして、**Save and mount**。macOS 12.7 以降、RcloneView 1.7 以降、追加済みのリモートが必要です。
- マウント、2 種類のマウント、Mount Manager は無料です。ログインのたびに再マウントするには **Auto mount**(PLUS)が必要です。

:::

Google Drive、OneDrive、またはオフィスの SMB 共有を、Finder でほかのフォルダーと同じように表示したい。「rclone mount Mac」で検索すると、答えが 3 つ出てきます。macFUSE をインストールする、FUSE-T をインストールする、nfsmount を使う — どれも不満だらけのフォーラムスレッド付きです。この記事では、それぞれが何をするのかを説明し、RcloneView が使う方式を設定します。

<!-- truncate -->

## nfsmount、FUSE-T、macFUSE: それぞれの正体

rclone はリモートを Mac のフォルダーに 3 つの方法で接続できます([rclone mount ドキュメント](https://rclone.org/commands/rclone_mount/)、2026 年 12 月時点):

| 方式 | フォルダーの現れ方 | インストールするもの | 使っているもの |
|---|---|---|---|
| **nfsmount** | rclone が NFS サーバーを起動し、macOS 内蔵の NFS クライアントでマウント([rclone nfsmount](https://rclone.org/commands/rclone_nfsmount/)) | 追加なし | macOS の RcloneView(既定。Media streaming は常にこれを使用) |
| **macFUSE** | macOS のカーネル拡張(kext)を読み込む従来型の FUSE ドライバー | macFUSE と、そのカーネル拡張の許可 | rclone コマンドライン(`rclone mount`) |
| **FUSE-T** | ローカルの NFSv4 サーバー経由で「マウント」する代替 FUSE システム。kext なし | FUSE-T | rclone コマンドライン(`rclone mount`) |

macOS 26 以降では、FUSE-T は Apple の FSKit も使えます。ある rclone フォーラムのユーザーがコマンドライン向けの[設定を説明](https://forum.rclone.org/t/macos-rclone-mount-with-fuse-t-via-fskit/53608)しており、システム設定で拡張機能を有効にするのに何度か試す必要があったと報告しています。

つまり: RcloneView のマウント画面は macFUSE、FUSE-T、FSKit を使いません。nfsmount を使うので、何もインストールする必要がなく、カーネル拡張のセキュリティ確認も表示されません。ほかのツールのために macFUSE や FUSE-T をすでに入れているなら、そのままで構いません。RcloneView には不要です。

以下の手順で重要な nfsmount の動作が 2 つあります。VFS キャッシュモードがないと、macOS の NFS マウントは読み取り専用です。`writes` では、保存したファイルはまずローカルキャッシュに書き込まれ、閉じられて数秒間使われなかった後にアップロードされます(rclone の `--vfs-write-back`、既定 5 秒)([rclone mount ドキュメント](https://rclone.org/commands/rclone_mount/))。

## 始める前に

- macOS 12.7 以降、RcloneView 1.7 以降(Intel でも Apple Silicon でも同じアプリ)。
- RcloneView に追加済みのリモート: Google Drive または OneDrive(ブラウザーでサインイン)、または SMB 共有(ホスト、ユーザー名、パスワード)。[リモートストレージの追加と管理](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)を参照してください。
- マウント先の空のフォルダー。例: `/Users/Shared/RcloneView/Work`。デスクトップ、書類、ダウンロードの外のフォルダーなら macOS のプライバシー確認を避けられます。
- キャッシュ用の空きディスク容量。
- 約 5 分。

## ステップ 1 — Mount Manager で新しいマウントを開始

1. **Remote** タブをクリックし、**Mount Manager** をクリックします。
2. **New mount** をクリックします。
3. リモートを選び、**Browse** でマウントするフォルダーを選びます。例: OneDrive の `Work`、または SMB サーバーの共有フォルダー。

リモートのパスが入ったマウント画面と、上部の 2 枚のカードが表示されます。エクスプローラーから始めることもできます。[マウントガイド](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)のとおり、フォルダーを選んでパネルツールバーの Mount アイコンをクリックします。

## ステップ 2 — Standard か Media streaming を選ぶ

1. 編集する書類、表計算、写真には **Standard**("For opening and saving files, such as documents and photos")をクリックします。
2. プレーヤーが読むだけの音楽や動画ライブラリには **Media streaming** をクリックします。キャッシュと先読みの値を入力し、読み取り専用でマウントし、空きディスク容量から最大キャッシュサイズを決めます。

選択したカードが強調表示されます。macOS では Media streaming は nfsmount に固定されます。

<img src="/support/images/en/captures/macos/mount-media-streaming-mac-dark-01.png" alt="macOS の RcloneView マウント画面。Google Drive の /Music フォルダーで Media streaming カードが選択され、マウント先 /Users/Shared/RcloneView/Music、読み取り専用のキャッシュと先読みの値が入力され、共有 Google Drive client ID についての案内が表示されている" class="img-large img-center" />

スクリーンショットの帯は、`client_id` のない Google Drive リモートで表示されます。rclone の共有 client ID は遅かったり 403 を返したりすることがあります。Finder はフォルダー一覧を頻繁に読むので、先に[独自の Google Drive Client ID を使う](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)に従ってください。

## ステップ 3 — マウント先を設定し、キャッシュモードを確認

1. **Mount location** の横の **Browse** をクリックし、空のフォルダーを選びます。
2. **Mount type** は **nfsmount** のままにします。
3. Standard マウントでは **Cache mode** を **writes**(既定)のままにします。off にすると NFS マウントは読み取り専用になります。
4. 任意: Finder で見分けられるよう、`OneDrive Work` などの **Volume name** を入力します。

**Mount location** の下にフルパスが表示されます。

## ステップ 4 — 保存してマウント

1. **Save and mount** をクリックします。
2. Mount Manager で新しい行の **⋯** をクリックし、**Open folder** をクリックします。

マウント先の中にクラウドのフォルダーが入った Finder ウィンドウが表示されます。

## うまくいったか確認する

1. Mount Manager で、行に **Mounted**、ソース、マウントポイント、方式 nfsmount が表示されます。概要行は「\{n\} mounts · \{m\} mounted · 0 need attention」です。
2. Standard マウントで、Finder から小さなファイルをフォルダーにコピーします。数秒待ってから RcloneView のエクスプローラーペインで同じリモートを開き、更新をクリックします。ファイルがあります。
3. ほかのアプリがフォルダーの場所を尋ねたら **⋯** → **Copy path** を使います。

<img src="/support/images/en/captures/macos/mount-manager-mac-dark-01.png" alt="macOS の RcloneView Mount Manager。Media streaming タグ付きの Google Drive:/Music と Home NAS:/Family Photos の 2 行が、どちらも nfsmount で Mounted。概要は 2 mounts · 2 mounted · 0 need attention" class="img-large img-center" />

<RvCta title="macFUSE なしでクラウドを Finder に" subtitle="RcloneView は macOS で nfsmount を使って Google Drive、OneDrive、SMB 共有をマウントするので、インストールや承認が必要なカーネル拡張はありません。" bullets={["Standard と Media streaming のマウント種類", "Mount Manager で状態確認と Remount", "ログイン時の Auto mount (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## さらに進める

- **ログインのたびにマウント。** マウント画面で **Auto mount**(PLUS — 14 日間の無料トライアルに含まれます)をオンにします。後でマウントが外れていれば、Mount Manager に **Disconnected**("Auto mount is on, but this is not mounted")と表示されます。
- **Finder ではなくジョブでバックアップ。** Finder からマウントにコピーしてもアップロードの進行状況は表示されないことを、[rclone フォーラム](https://forum.rclone.org/t/issues-rclone-mount-mac-sequoia/49600)のユーザーが確認しています。ローカルフォルダーを毎晩バックアップするなら、Job Manager で Copy ジョブを作成します。**Transfer** タブに進行状況が表示され、Job History に各実行が残ります。Job Scheduling(PLUS)なら毎日決まった時刻に実行します。[Sync ジョブの作成](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)ガイドがダイアログを説明しています。

## 失敗するとき

| 症状 | 原因 | 対処 |
|---|---|---|
| Finder が大きなコピーをすぐに終えたが、ファイルがまだクラウドにない | ファイルは VFS キャッシュに入り、rclone は閉じられた後にアップロードする | マウント解除や終了の前に待ちます。大量の場合は Copy ジョブを使い **Transfer** タブを確認します |
| Finder がフォルダーに保存できないと言う | マウントが **Media streaming**(読み取り専用)か、**Cache mode** が off | **Cache mode** writes の **Standard** マウントを使います |
| マウント経由の大きなファイルの読み込みがとても遅い | rclone フォーラムのユーザーが macOS アップデート後に nfsmount の読み込みが遅いと[報告](https://forum.rclone.org/t/nfsmount-on-macos-extremely-slow/52253) | 再生には **Media streaming** を使い、大きなファイルは Finder ではなくジョブでコピーします |
| マウントやプレビューが止まる。iCloud プライベートリレーがオン | プライベートリレーと、プレーン HTTP を使うリモートの組み合わせ | Settings → Embedded Rclone → **Compatible DNS mode** |
| 状態が **Error**、または SMB 共有で **Sign-in failed** | 接続が切れた、またはパスワードが拒否された | **Remount** をクリック。サインイン失敗は **Edit Remote** の後 **Retry** |
| "Too many open files" | macOS の既定のファイルハンドル上限 | [ファイルハンドル上限を増やす](https://rcloneview.com/support/howto/FAQ/increase-file-handle-limit-on-macos) |

## FAQ

**RcloneView でクラウドストレージをマウントするのに macFUSE は必要ですか?** いいえ。RcloneView は、macOS にすでにある NFS クライアントを使う nfsmount でマウントします。

**RcloneView は FUSE-T や FSKit でマウントできますか?** いいえ。マウント画面は nfsmount を使います。FUSE-T と FSKit は、RcloneView の外の rclone コマンドライン向けの選択肢です。

**マウントしたフォルダーが空に見えるのはなぜ?** マウント先が、macOS が保護するデスクトップ、書類、ダウンロードの中にあるのかもしれません。[Mac でローカルフォルダーが見えない](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac)のとおりアクセスを許可するか、`/Users/Shared` にマウントしてください。

## 無料の機能と PLUS が必要な機能

- 手動マウント、Standard と Media streaming のマウント種類: 無料。
- Mount Manager、**Remount**、**Open folder**、**Copy path**: 無料。
- Copy ジョブ、Transfer タブ、Job History: 無料。
- ログイン時の Auto mount: PLUS。
- Job Scheduling: PLUS。

PLUS 機能は 14 日間の無料トライアルに含まれます。[価格](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

マウントした Google Drive でファイルを開くのが遅いなら、次はキャッシュを調整しましょう: [マウントした Google Drive を Drive for Desktop のように使う](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)。音楽や動画のライブラリをマウントしていますか? RcloneView Mobile ならそれをスマホにもストリーミングでき(PLUS)、68 のクラウドを無料で閲覧・転送できます: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) · [何ができるか](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料。

**出典:** [rclone mount ドキュメント](https://rclone.org/commands/rclone_mount/) · [rclone nfsmount](https://rclone.org/commands/rclone_nfsmount/) · [rclone フォーラム: macOS Sequoia でのマウント](https://forum.rclone.org/t/issues-rclone-mount-mac-sequoia/49600) · [rclone フォーラム: FSKit 経由の FUSE-T](https://forum.rclone.org/t/macos-rclone-mount-with-fuse-t-via-fskit/53608) · [rclone フォーラム: macOS で nfsmount が遅い](https://forum.rclone.org/t/nfsmount-on-macos-extremely-slow/52253)

---

**関連ガイド:**

- [クラウドストレージをローカルドライブとしてマウント](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [マウントした Google Drive を Drive for Desktop のように: 効くキャッシュ設定](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [起動時に Auto mount が動かないときの対処 — RcloneView でクラウドドライブを復元](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)
- [Plex と Jellyfin で途切れない rclone マウント: Media Streaming マウント](https://rcloneview.com/support/blog/media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview)

<CloudSupportGrid />
