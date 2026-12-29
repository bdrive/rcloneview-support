---
slug: google-drive-on-linux-mount-sync-without-official-client-rcloneview
title: "2026 年に Linux で Google Drive を使う: 公式クライアントなしでマウントと同期"
authors:
  - jay
description: "公式クライアントなしで Linux から Google Drive を使う方法です。RcloneView で接続し、ファイルマネージャーにマウントし、オフライン用のフォルダーを同期するまでを順に説明します。"
keywords:
  - "2026 年に Linux で Google Drive を使う: 公式クライアントなしでマウントと同期"
  - "Linux で Google Drive"
  - "Google Drive Linux クライアント"
  - "Linux Google Drive マウント"
  - "Linux Google Drive 同期"
  - "Google Drive Linux GUI"
  - "rclone GUI Linux Google Drive"
  - "Linux Google Drive オフラインフォルダー"
  - "rclone Google Drive 独自の client ID"
  - "Linux Google Drive 自動マウント"
tags:
  - RcloneView
  - linux
  - google-drive
  - mount
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 2026 年に Linux で Google Drive を使う: 公式クライアントなしでマウントと同期

:::tip[クイックアンサー]

- Google は Linux デスクトップ向けの Drive アプリを提供していません。RcloneView で Drive に接続し、普段使うファイルはフォルダーとしてマウントし、オフラインで必要なフォルダーは同期ジョブで取り込みます。
- 手順は 5 つです。Google アカウント、X11 または Wayland のデスクトップセッション、GTK+ 3、FUSE が必要です。ターミナルを使うのはパッケージのインストール時だけです。
- マウント、一方向同期、Dry Run は無料です。起動時のマウントは Auto mount (PLUS)、時刻を決めた同期は Job Scheduling (PLUS) です。

:::

デスクトップを Linux に移行したものの、書類はまだ Google Drive にあります。ファイル 1 つならブラウザーで十分ですが、ファイルマネージャーやどの保存ダイアログからも Drive を使いたいし、電波の届かない電車の中で開けるプロジェクトフォルダーも 1 つ欲しいところです。

<!-- truncate -->

## 始める前に

- **待っていても公式アプリはありません。** Google のシステム要件では、パソコン版ドライブは Windows と macOS 向けとされ、Linux については「The desktop version isn't available」(デスクトップ版は利用できません)と書かれています([Google Drive ヘルプ](https://support.google.com/drive/answer/2375082)、2026 年 12 月時点)。
- **64 ビットの Linux デスクトップ**。x86_64 または aarch64 で、X11 か Wayland が動作し、GTK+ 3 があること。RcloneView はグラフィカルアプリなので、ディスプレイのないサーバーでは動作しません。
- **マウント用の FUSE。** `fuse3` パッケージを推奨します。
- **RcloneView 1.7 以降。** rclone が同梱されているので、ほかにダウンロードするものはありません。
- **マウント先の空のフォルダー**。例: `~/GoogleDrive`

マウントと同期は解決する問題が違うので、フォルダーごとに決めましょう。

| やりたいこと | 使う機能 | ファイルの場所 |
|---|---|---|
| Drive 全体のファイルを開く、編集する、保存する | マウント | Google Drive にあり、開くときに取得 |
| 接続なしでフォルダーの作業をする | 同期ジョブ、Drive → パソコン | ディスク上に完全なコピー |
| ローカルフォルダーのコピーを Drive に置く | 同期またはコピージョブ、パソコン → Drive | ディスクと Drive の両方 |

## 手順 1 — RcloneView をインストールする

1. [ダウンロードページ](https://rcloneview.com/src/download.html)からお使いのシステム用のパッケージを入手します。Debian と Ubuntu は `.deb`、Fedora と RHEL は `.rpm`、その他のディストリビューションは `.AppImage` です。
2. ダウンロードフォルダーでターミナルを開き、該当する行を実行します。

```bash
# Debian, Ubuntu and relatives
sudo dpkg -i rclone_view-*-linux-*.deb

# Fedora, RHEL and relatives
sudo rpm -i rclone_view-*-linux-*.rpm

# AppImage
chmod +x RcloneView-*.AppImage && ./RcloneView-*.AppImage
```

3. `fuse3` がなければ、ディストリビューション自身のパッケージからインストールします。

RcloneView のウィンドウが表示されるはずです。AUR、Snap、Flathub、apt リポジトリのパッケージはありません。Linux 版は自動更新もしないので、新しいバージョンはダウンロードページから入手してください。

## 手順 2 — 独自の client ID で Google Drive に接続する

1. **Remote** タブで **New Remote** をクリックし、`google` を検索して **Google Drive** を選択します。
2. **Remote name** に `GDrive` などの名前を入力します。
3. 上部の案内を読みます。`client_id` がないと、リモートは rclone の共有 client ID を使うため、遅くなったり 403 エラーで失敗したりすることがあります。
4. **Show advanced options** をクリックし、自分の値を **client_id** と **client_secret** に貼り付けます。まだ値がない場合は、**How to create your own client ID** から rclone の説明を開けます。[RcloneView のガイド](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)には Google Cloud の画面がすべて載っています。
5. **Add Remote** をクリックし、開いたブラウザーで Google にログインしてアクセスを許可します。

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="rclone の共有 client ID についての案内、How to create your own client ID リンク、Remote name フィールド、Show advanced options が表示された RcloneView の Google Drive 追加ダイアログ" class="img-large img-center" />

Explorer ペインに Drive のフォルダーが表示されるはずです。(ここのスクリーンショットは Windows のものですが、Linux でもダイアログのフィールドは同じです。)

2 つのフィールドを空のままにしても接続はできますが、毎日使う環境をそれに頼るのはやめましょう。2026 年 12 月時点で、[rclone のドキュメント](https://rclone.org/drive/#making-your-own-client-id)は共有 client ID が廃止されつつあるとして、自分で作成するよう案内しています。一方、[rclone の作者による 2026 年 11 月の投稿](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)では、廃止ではなく、2027 年 4 月 1 日から Google が厳しくレート制限するとされています。

## 手順 3 — Google Drive をフォルダーとしてマウントする

1. **Remote** タブで **Mount Manager** をクリックし、続けて **New mount** をクリックします。
2. `GDrive` を選択します。マイドライブ全体を使うならパスは空のままにし、フォルダーを 1 つ選ぶなら **Browse** をクリックします。
3. ファイルを開いたり保存したりするための **Standard** カードを選びます。
4. **Mount location** に `/home/you/GoogleDrive` などの空のフォルダーを指定します。
5. **Cache mode** は既定値の `writes` のままにして、**Save and mount** をクリックします。

Mount Manager の行が **Mounted** に変わるはずです。**⋯** › **Open folder** をクリックすると、ファイルマネージャーで開けます。ほかのオプションは[マウントガイド](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)で説明しています。

## 手順 4 — オフライン作業用にフォルダーを 1 つ同期する

マウントには接続が必要です。電車で作業するプロジェクトは、ディスクに実物のコピーを置きましょう。

1. `~/Offline/Thesis` のような新しい空のフォルダーを作成します。同期は宛先をソースに一致させ、宛先の余分なファイルを削除するので、ほかのファイルが入ったフォルダーは絶対に指定しないでください。
2. **Home** タブで **Sync** をクリックします。
3. **Configure Storage** でフォルダーアイコンを使い、**Source** に Drive のフォルダー、**Destination** に新しいローカルフォルダーを設定します。
4. **Sync direction** は **Modifying destination only** のままにします。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Google Drive がソース、2 つ目のリモートが宛先で、Modifying destination only が選択され、同期により宛先のデータが削除される場合があるという警告が表示された RcloneView の Sync ダイアログの Configure Storage" class="img-large img-center" />

5. **Next** をクリックし、続けて **Dry run** をクリックします。転送されるファイル数と削除されるファイル数を確認します。空のフォルダーへの初回実行では、何も削除されないはずです。
6. プレビューで **Run** をクリックします。
7. 設定を再利用するには、**Save to Jobs** をクリックして `thesis-offline` などの名前を付けます。

**Transfer** タブにファイルが届いていく様子が表示されるはずです。スクリーンショットでは宛先が別のクラウドですが、オフラインコピーではローカルフォルダーになります。

オフラインコピーに加えた編集は Drive に戻りません。次の同期で Drive 側のバージョンに上書きされるので、変更はマウント経由で保存するか、パソコンから Drive への別のコピージョブを実行してください。**Bidirection** は両側をマージしますが Beta なので、ほかにコピーのないデータを任せないでください。ジョブの種類は [Copy vs Sync vs Move](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview) で比較しています。

## 手順 5 — 再起動後にマウントを復元する

手動で開始したマウントは再起動すると消えます。**Auto mount** (PLUS — 14 日間の無料トライアルに含まれます)が再び開始してくれます。

1. **Mount Manager** の `GDrive` の行で **⋯** › **Edit** を開き、**Auto mount** をオンにします。
2. **Settings** › **General** で **Launch at login** をオンにします。トレイアイコンだけでよければ **Start minimized** も追加します。

**Auto** 列で `GDrive` に印が付くはずです。次のログイン後、RcloneView が起動するとフォルダーに中身が現れます。無料ライセンスでは、トレイアイコンの **Mount** メニューから自分でマウントを開始してください。

## うまくいったことを確認する

1. 任意のアプリから小さなテキストファイルを `~/GoogleDrive` に保存します。数秒待って drive.google.com を開くと、そのファイルがあります。
2. **Job Manager** を開き、保存したジョブの横の **History** アイコンをクリックします。Job Manager から実行した後は、**Status** が **Completed** になり、ファイル数と合計サイズが表示されます。
3. Wi-Fi をオフにして `~/Offline/Thesis` のファイルを開きます。ディスクから開きます。

<RvCta title="Linux のファイルマネージャーで Google Drive を使う" subtitle="RcloneView は Linux デスクトップの 1 つのウィンドウから、Google Drive をフォルダーとしてマウントし、オフラインで必要なフォルダーを同期します。" bullets={["ネイティブの .deb、.rpm、AppImage ビルド", "手動マウントと一方向同期は無料", "起動時の Auto mount (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## さらに活用する

- **オフラインコピーを定期的に更新する。** 保存したジョブを編集し、**Scheduling** の手順で **Simple** と **Every day** を選びます。これは Job Scheduling (PLUS) で、RcloneView が開いている間に実行されます。[ジョブのスケジュールと自動実行](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)をご覧ください。
- **同期で置き換わるファイルを残す。** **Advanced Settings** で **Keep old versions** (PLUS) をオンにします。上書きまたは削除されるファイルは、日付付きのバックアップフォルダーに移動します。

## うまくいかないとき

| 症状 | 原因 | 対処法 |
|---|---|---|
| フォルダーの読み込みが遅い、または 403 が返る | リモートがまだ rclone の共有 client ID を使っている | 独自の ID を追加します(手順 2)。[rclone で Google Drive が遅い、または 403 になる場合](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview)をご覧ください |
| 1 週間は動き、その後 `invalid_grant` になる | Google Cloud のアプリが **Testing** の状態で、ログインの有効期間が 7 日([Google](https://support.google.com/cloud/answer/15549945)、2026 年 12 月時点) | ログインし直すか、アプリを公開します |
| `"fusermount3": executable file not found in $PATH` | `fuse3` がない | インストールして **Remount** をクリックします。[fusermount3 の対処法](https://rcloneview.com/support/blog/fusermount3-not-found-in-path-linux-mount-fix-rcloneview)をご覧ください |
| マウント内の Google ドキュメントやスプレッドシートが 0 バイトになる | rclone はダウンロードするまでサイズを知ることができない([rclone のドキュメント](https://rclone.org/drive/#limitations-of-google-docs)) | ブラウザーで開きます |
| トレイアイコンがない | AppIndicator ライブラリがない | `libayatana-appindicator3-1` をインストールします。[トレイアイコンが表示されない場合の対処法](https://rcloneview.com/support/blog/fix-linux-system-tray-icon-missing-rcloneview)をご覧ください |

## FAQ

**オフラインフォルダーに Google ドキュメントは含まれますか?** 既定では含まれません。RcloneView の定義済みフィルターが Google ドキュメントのファイルを同期ジョブから除外します。**Filtering Settings** でそのフィルターを外すと、rclone は `.docx` や `.xlsx` などの Office ファイルとしてエクスポートします([rclone のドキュメント](https://rclone.org/drive/#import-export-of-google-documents)による)。

**すでに rclone を使っています。最初からやり直しですか?** その必要はありません。RcloneView は標準の `rclone.conf` で動作します。どのファイルを読み込むかは **Settings** › **Embedded Rclone** › **Local Rclone config location** で設定します。

## 無料の機能と PLUS が必要な機能

- Google Drive リモートと client ID の案内: 無料。
- 手動マウントと Mount Manager: 無料。
- 一方向同期、コピージョブ、Dry Run、Job History: 無料。
- Auto mount、Job Scheduling、**Keep old versions**: PLUS。

PLUS の機能は 14 日間の無料トライアルに含まれます。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

よく開くファイルが遅く感じるなら、次はマウントのキャッシュを調整しましょう。[重要なキャッシュ設定](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)は Windows 向けに書かれていますが、フィールドは同じです。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料。

**出典:** [Google Drive ヘルプ: システム要件](https://support.google.com/drive/answer/2375082) · [rclone: Google Drive](https://rclone.org/drive/) · [rclone フォーラム: Google Drive ユーザーは対応が必要](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005) · [Google: アプリの対象の管理](https://support.google.com/cloud/answer/15549945)

---

**関連ガイド:**

- [クラウドストレージをローカルドライブとしてマウントする](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [独自の Google Drive client ID を使う](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [マウントした Google Drive をパソコン版ドライブのように使う](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [Copy、Sync、Move の違い](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)
- [起動時の自動マウント](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)

<CloudSupportGrid />
