---
slug: raidrive-for-mac-alternative-mount-cloud-drives-macos-rcloneview
title: "Mac 版 RaiDrive？代わりに macOS でクラウドドライブをマウント — Google Drive、OneDrive、NAS をフォルダーとして"
authors:
  - steve
description: "Mac 版 RaiDrive がない？RcloneView で macOS に Google Drive、OneDrive、SFTP NAS をフォルダーとしてマウントし、Mount Manager で確認して、ログイン時にマウントしましょう。"
keywords:
  - Mac 版 RaiDrive？代わりに macOS でクラウドドライブをマウント
  - Mac 版 RaiDrive
  - RaiDrive macOS 代替
  - Mac で Google Drive をフォルダーとしてマウント
  - macOS で OneDrive をマウント
  - Mac で SFTP NAS をマウント
  - RcloneView vs RaiDrive Mac
  - macOS クラウドドライブ 無料マウント
  - Mount Manager macOS rclone GUI
tags:
  - RcloneView
  - comparison
  - macos
  - mount
  - google-drive
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Mac 版 RaiDrive？代わりに macOS でクラウドドライブをマウント — Google Drive、OneDrive、NAS をフォルダーとして

:::tip[クイックアンサー]

- 2026 年 6 月時点で、RaiDrive には macOS アプリがなく、Windows 中心です。Mac では RcloneView が Google Drive、OneDrive、SFTP NAS、そのほか 90 以上のサービスを Finder で開けるフォルダーとしてマウントします。
- ドライブごとに **Mount Manager** で約 4 ステップ、ターミナルは不要です。Windows PC で RaiDrive が問題なく動いているなら、そちらはそのまま使い続けてください。
- 手動マウント、Mount Manager、一方向の Copy/Sync ジョブは無料です。起動時のマウントは Auto mount（PLUS）、毎晩のバックアップは Job Scheduling（PLUS）です。

:::

Windows PC から Mac に移った、あるいは机の上に両方ある。Windows では RaiDrive のおかげで Google Drive やオフィスの NAS がエクスプローラーのドライブとして使えました。Mac で "RaiDrive for Mac" を検索すると、存在しないことがわかります。それでも求めるものは同じです。Finder で開けて、ログインしたら準備ができているクラウドフォルダー、そして自動で実行されるバックアップです。

<!-- truncate -->

## ひと目でわかる比較

RaiDrive の情報は RaiDrive の[料金ページ](https://www.raidrive.com/pricing)と当社の競合調査に基づくもので、2026 年 6 月時点です。プランは変わるため、決める前にページを確認してください。

| | RaiDrive（2026 年 6 月時点） | RcloneView |
|---|---|---|
| macOS アプリ | なし — Windows 中心 | あり：Intel と Apple Silicon 用の Universal .dmg 1 つ、macOS 12.7 以降 |
| クラウドのマウント | Windows のネットワークドライブ | macOS で任意のパスのフォルダー（nfsmount）、無料 |
| フォルダー同期 | 同期機能なし | 一方向同期と Copy ジョブ、無料 |
| 無料プラン | 広告あり、最大 8 ドライブ、フォーラムサポート | 広告なし |
| 無料プランで書き込み可能 | Google Drive、OneDrive、Dropbox、Naver MYBOX、WebDAV、SFTP、FTP；その他は読み取り専用 | 読み書き可能、Amazon S3、Azure、Backblaze B2 を含む |
| 同じサービスの 2 アカウントを同時に | 不可 | 可能、1–4 の Explorer パネル |
| コマンドライン | なし | 内蔵 rclone Terminal タブ |

## RaiDrive が優れている点

RaiDrive は幅広いサービスに対応した有能な Windows 用マウントツールで、レビューでは先にダウンロードせずにクラウドからメディアをストリーミングできる点が高く評価されています。Windows PC で Google Drive、OneDrive、Dropbox、WebDAV、SFTP、FTP のドライブ文字だけが必要なら、無料プランですべてに書き込めます。その PC で置き換える理由はありません。

足りないのは Mac です。この記事の残りはそこを手助けします。

## RcloneView が合う場面：RaiDrive のドライブを Mac で再構築

例として小さなデザインスタジオを考えます。クライアントのフォルダーは Google Drive、経理ファイルは OneDrive、写真のアーカイブは SFTP で接続する NAS にあります。それぞれが `/Users/Shared/RcloneView/` 配下のフォルダーになります。

### ステップ 1 — RcloneView をインストールしてリモートを追加する

1. [rcloneview.com](https://rcloneview.com/src/download.html) から .dmg をダウンロードし、`RcloneView-{version}.dmg` を開いてアプリをインストールします。
2. **Remote** タブで **New Remote** をクリックし、サービスを選びます。Google Drive と Microsoft OneDrive では **Remote name** を入力して **Add Remote** をクリックすると、ブラウザでサインインします（[Auto Login ガイド](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)）。
3. NAS では **SFTP** を選び、[SFTP ガイド](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)のとおりにホストと SSH のサインイン情報を入力します。

新しいリモートがそれぞれ Explorer ペインで開くはずです。2 つのリモートを並べて開くことができ、同じクラウドの 2 つのアカウントでも可能です。

<img src="/support/images/en/captures/macos/explorer-two-pane-mac-dark-02.png" alt="macOS の RcloneView で 2 つの Explorer ペインを表示：左は Google Drive の Clients フォルダー、右は別のクラウドの Clients フォルダーで、それぞれにクライアントフォルダーが 3 つある" class="img-large img-center" />

### ステップ 2 — Mount Manager でマウントを作成する

1. **Remote** タブで **Mount Manager** をクリックし、**New mount** をクリックします。
2. リモートを選択し、**Browse** をクリックしてマウントするフォルダーを選びます。例：Google Drive の `Clients`。
3. マウントの種類を選びます。**Standard**（"For opening and saving files, such as documents and photos"）か、動画や音楽向けの **Media streaming** です。Media streaming のマウントは読み取り専用です。

リモートのパスが入力され、2 枚のカードの下に設定が表示されるはずです。開いている Explorer ペインから始めることもできます。フォルダーを選択し、ペインのツールバーの Mount アイコンをクリックしてください。

### ステップ 3 — マウント先を設定して保存する

1. **Mount location** で **Browse** をクリックし、空のフォルダーを選びます。例：`/Users/Shared/RcloneView/Clients`。
2. **Mount type** は macOS の既定値 nfsmount のまま、**Cache mode** は **writes**（既定値）のままにします。空のフィールドには rclone 自身の値がグレーで表示されます。
3. Finder でフォルダーを開いてほしい場合は、**Open in file manager after mounting** をオンにします。
4. **Save and mount** をクリックします。

Finder でそのパスにマウントされたフォルダーと、その中の Google Drive のフォルダーが表示されるはずです。**Open in file manager after mounting** をオンにしていれば、Finder が自動で開きます。OneDrive と NAS についてもステップ 2 と 3 を繰り返します。すべてのオプションは [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) にあります。

### ステップ 4 — すべてのマウントを 1 つの表で確認する

1. もう一度 **Mount Manager** を開きます。列は **Status / Source / Mount point / Method / Auto** です。
2. 概要行を確認します。例："2 mounts · 2 mounted · 0 need attention"。
3. 行の ⋯ メニューで **Open folder**、**Copy path**、**Edit**、**Duplicate**、**Delete** を使います。

各ドライブが **Mounted** 状態、方式 nfsmount で表示されるはずです。スクリーンショットでは、Google Drive の `Music` フォルダーが **Media streaming** の種類を使い、`Home NAS` という名前の SFTP リモート（`Home NAS:/Family Photos`）がその隣にマウントされています。

<img src="/support/images/en/captures/macos/mount-manager-mac-dark-01.png" alt="macOS の Mount Manager：Media streaming タグ付きの Google Drive Music が /Users/Shared/RcloneView/Music にマウントされ、その隣に SFTP リモート Home NAS の Family Photos がマウントされている。どちらも nfsmount で Mounted、2 mounts, 2 mounted, 0 need attention の行が表示されている" class="img-large img-center" />

行に **Error** が表示された場合は、rclone の理由と **Remount** ボタンが示されます。NAS がパスワードを拒否すると、RcloneView は再試行を止めて **Edit Remote** と **Retry** を表示するため、サインインの失敗が続いて NAS に IP をブロックされることがありません。

<RvCta title="クラウドドライブを再び Mac で" subtitle="RcloneView は Google Drive、OneDrive、NAS を Finder のフォルダーとしてマウントし、すべてのマウントの状態を 1 つの表に表示します。" bullets={["macOS で手動マウントは無料", "Intel と Apple Silicon 用の Universal ビルド", "Auto mount（PLUS）で起動時にマウント"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

### ステップ 5 — ログイン時にマウントし、スケジュールでバックアップする

1. **Settings** > **General** で **Launch at login** をオンにします（無料）。
2. **Mount Manager** で各行の **Edit** を選び、**Auto mount** をオンにします（PLUS — 14 日間の無料トライアルに含まれます）。これがない場合は、Mount Manager か RcloneView のトレイアイコンの **Mount** メニューから手動でマウントします。
3. バックアップには **Home** > **Job Manager** > **Add Job** を開きます。`Documents/Invoices` などのローカルフォルダーをソースに、OneDrive リモートを宛先に選び、**Dry run** をクリックしてファイルをプレビューします。
4. ジョブの **Scheduling** ステップで **Simple** > **Every day** を選びます。このステップは Job Scheduling（PLUS）です。スケジュールされたジョブは RcloneView のメインウィンドウからのみ実行されるため、アプリを起動したままにしてください。

Mount Manager の各マウントに **Auto** が付き、ジョブの実行が Job History に Scheduled として記録されるはずです。RcloneView でローカルフォルダーが空に見える場合は、**Privacy & Security** でアクセスを許可してください（[Can't See Local Folders on Mac](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac)）。

## 乗り換え

- **Windows から Mac へ：** Mac で各クラウドを 1 回ずつ追加します（ステップ 1）。Windows PC でも RcloneView を使っているなら、そちらで **Export remotes to a file…**、Mac で **Import remotes from a file…** を使えば一度に移せます。これは Remote Import & Export（PLUS、独自の 7 日間トライアルもあり）です。
- **ドライブ文字がパスになります。** Mac ではマウントは `G:` ではなく、指定したパスのフォルダーです。アプリやショートカットが見つけ続けられるよう、`/Users/Shared/RcloneView/Clients` のような固定パスを選びましょう。
- **両方使うなら両方残す。** RaiDrive は Windows PC にそのまま置いておけます。同じクラウドフォルダーを 2 台でマウントし、同じファイルを同時に編集することは避けてください。

## こんな場合は RaiDrive を

- 作業はすべて Windows PC で行う。
- Google Drive、OneDrive、Dropbox、WebDAV、SFTP、FTP のドライブ文字だけが必要で、無料プランの広告と 8 ドライブの制限が気にならない。
- Windows でマップしたドライブからメディアをストリーミングするのが主な用途。

## こんな場合は RcloneView を

- Mac で作業する、または Mac、Windows、Linux を行き来する。
- マウントと並べて、Dry Run でプレビューできる Copy や Sync のジョブも使いたい。
- Amazon S3、Azure、Backblaze B2 に書き込む、または同じクラウドの 2 つのアカウントを並べて開く。

## FAQ

**RcloneView は macOS でどのようにマウントしますか？** 既定では rclone の nfsmount を使い、Media streaming のマウントは常にこれを使います。詳しくは [nfsmount の解説記事](https://rcloneview.com/support/blog/mount-cloud-storage-on-macos-nfsmount-explained-rcloneview)をご覧ください。

**ほかに Mac 用のマウントツールはありますか？** 2026 年 6 月時点で、CloudMounter と Mountain Duck は macOS と Windows で動作し、マウント専用です。関連ガイドの CloudMounter と Mountain Duck の比較記事をご覧ください。

## 無料の機能と PLUS が必要な機能

- 手動のマウントとアンマウント、Mount Manager、**Media streaming** の種類：無料。
- 一方向の Copy と Sync のジョブ、Dry Run、Job History：無料。
- 起動時の Auto mount：PLUS。
- Job Scheduling：PLUS。
- Remote Import & Export：PLUS（FREE では 7 日間のトライアル）。
- PLUS の機能は 14 日間の無料トライアルに含まれます。[料金](https://rcloneview.com/src/pricing.html)を参照してください。

## 次のステップ

いちばんよく開くフォルダーを 1 つマウントし、思いどおりに動いたら Auto mount を追加しましょう。再起動後にマウントが戻らない場合は、[起動時に Auto Mount が動作しないときの対処](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)で確認手順を説明しています。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料。

**出典：** [RaiDrive の料金](https://www.raidrive.com/pricing)

---

**関連ガイド：**

- [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [macOS でクラウドストレージをマウント：nfsmount、FUSE-T、macFUSE の解説](https://rcloneview.com/support/blog/mount-cloud-storage-on-macos-nfsmount-explained-rcloneview)
- [RcloneView vs CloudMounter：マルチクラウドのマウントとファイル管理を比較](https://rcloneview.com/support/blog/rcloneview-vs-cloudmounter-comparison)
- [RcloneView vs Mountain Duck — クラウドストレージのマウントと転送を比較](https://rcloneview.com/support/blog/rcloneview-vs-mountain-duck-comparison)

<CloudSupportGrid />
