---
slug: cloudflare-r2-gui-client-mac-windows-linux-rcloneview
title: "Mac・Windows・Linux 向け Cloudflare R2 GUI クライアント — バケットの閲覧、マウント、アップロード"
authors:
  - casey
description: "RcloneView を Mac・Windows・Linux 向けの Cloudflare R2 GUI クライアントとして使いましょう。API トークンで接続し、バケットを閲覧し、ドライブとしてマウントし、大容量アップロードを調整します。"
keywords:
  - Mac・Windows・Linux 向け Cloudflare R2 GUI クライアント
  - Cloudflare R2 GUI クライアント
  - Cloudflare R2 デスクトップアプリ
  - Cloudflare R2 バケットを閲覧
  - Cloudflare R2 をドライブとしてマウント
  - Cloudflare R2 ファイルマネージャー
  - rclone Cloudflare R2 GUI
  - Cloudflare R2 SignatureDoesNotMatch rclone
  - Cloudflare R2 に大容量ファイルをアップロード
tags:
  - RcloneView
  - cloudflare-r2
  - object-storage
  - s3-compatible
  - mount
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Mac・Windows・Linux 向け Cloudflare R2 GUI クライアント — バケットの閲覧、マウント、アップロード

:::tip[クイックアンサー]

- RcloneView は rclone の S3 バックエンドを通じて Cloudflare R2 に接続します。フォームに R2 API トークンの Access Key ID、Secret Access Key、アカウントのエンドポイントを入力すると、バケットがファイルエクスプローラーで開きます。
- Windows、macOS、Linux で 5 ステップ、約 10 分。R2 が有効な Cloudflare アカウント、API トークン、Account ID が必要です。ターミナルも `rclone config` のプロンプトも不要です。
- 閲覧、アップロード、バケットのマウント、ジョブごとのアップロード調整は無料です。起動時の自動マウント（PLUS）と Job Scheduling（PLUS）による定期アップロードが有料の追加機能です。

:::

静的アセット、モデルのチェックポイント、毎晩のデータベースダンプを R2 に送っていて、Cloudflare ダッシュボードはファイル 1 つなら問題なくても 4,000 個のフォルダーには遅い。CLI でもできますが、フラグを書かずにバケットを見て、ファイルをドラッグで出し入れし、オブジェクトを開きたいだけです。

<!-- truncate -->

## 始める前に

- **R2 が有効な Cloudflare アカウント**と、少なくとも 1 つのバケット。
- **Account ID** — Cloudflare ダッシュボードのバケットの **Settings** タブ、**S3 API** の下に表示されます。
- **RcloneView 1.7 以降。** Windows：x64 インストーラー。macOS：12.7 以降、Intel と Apple Silicon。Linux：デスクトップ（X11 または Wayland）と GTK 3 のある x86_64 または aarch64。Linux でマウントするには FUSE が必要です（fuse3 推奨）。
- **約 10 分。** ほとんどはステップ 1 のトークン作成です。

## ステップ 1 — R2 API トークンを作成する

1. Cloudflare ダッシュボードで **R2 Object Storage** → **Overview** を開き、**API Tokens** の横の **Manage** をクリックします。
2. **Create API Token** をクリックし、`rcloneview-laptop` などの名前を付けます。
3. 権限を選びます。**Admin Read & Write** はバケットの一覧表示と作成ができます。**Object Read & Write** はトークンを、選択したバケット内のオブジェクトの読み取り、書き込み、一覧表示に限定します（[Cloudflare R2 ドキュメント](https://developers.cloudflare.com/r2/api/tokens/)、2026 年 12 月時点）。
4. **Create API Token** をクリックし、**Access Key ID** と **Secret Access Key** をコピーします。シークレットは一度しか表示されません。

これで 3 つの値がそろったはずです。Access Key ID、Secret Access Key、そしてエンドポイント `https://<ACCOUNT_ID>.r2.cloudflarestorage.com`。EU 管轄区域で作成したバケットは代わりに `https://<ACCOUNT_ID>.eu.r2.cloudflarestorage.com` を使います（[Cloudflare R2 データの場所](https://developers.cloudflare.com/r2/reference/data-location/)、2026 年 12 月時点）。[Cloudflare R2 認証情報ガイド](https://rcloneview.com/support/howto/cloud-storage-setting/cloudflare-r2-credential)で各ダッシュボード画面を確認できます。

## ステップ 2 — RcloneView に R2 リモートを追加する

1. **Remote** タブで **New Remote** をクリックし、**Cloudflare R2** を選びます。**provider** があらかじめ **Cloudflare** に設定された **Add Cloudflare R2** フォームが開きます。
2. **Remote name** を入力します（例：`R2`）。
3. キーを **access_key_id** に、シークレットを **secret_access_key** に貼り付けます。
4. アカウントのエンドポイントを **endpoint** に入力します。

<img src="/support/images/en/captures/macos/new-remote-s3-r2-mac-dark-01.png" alt="macOS 版 RcloneView の Add Cloudflare R2 フォーム：Remote name は Cloudflare R2、provider は Cloudflare、空の access_key_id と secret_access_key フィールド、endpoint のドロップダウン、Show advanced options、Cancel と Add Remote ボタン" class="img-large img-center" />

5. トークンが **Object Read & Write** の場合は **Show advanced options** をクリックし、rclone の `no_check_bucket` オプションを `true` に設定します。rclone のドキュメントによると、オブジェクトレベルのトークンではアップロードを動作させるためにこれが必要な場合があります（[rclone S3 ドキュメント](https://rclone.org/s3/)）。詳細リストには `upload_concurrency`（既定値 4）や `force_path_style` など、rclone の他の S3 バックエンドオプションもあります：

<img src="/support/images/en/captures/macos/new-remote-s3-r2-mac-dark-02.png" alt="詳細オプションを表示した Add Cloudflare R2 フォーム：role_external_id と true に設定された force_path_style の間にある、既定値 4 の upload_concurrency までスクロールした画面" class="img-large img-center" />

6. **Add Remote** をクリックします。

これで新しいリモートが Explorer ペインに開き、バケットが一覧表示されるはずです。RcloneView は rclone CLI が読むのと同じ `rclone.conf` にリモートを書き込むので、ターミナルの `rclone lsf R2:` からも見えます。一般的な S3 フォームについては [AWS S3 と S3 互換](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3)を参照してください。

## ステップ 3 — バケットを閲覧してファイルを移動する

1. 左のペインで `R2` を、右のペインでローカルフォルダー（または別のクラウド）を開きます。
2. バケットをダブルクリックして開きます。**Object Read & Write** トークンではバケットを一覧表示できないため、バケット一覧が空のままのことがあります。パスバーに `R2:your-bucket` と入力して Enter を押してください。
3. 右のペインからバケットへファイルをドラッグします。異なるリモート間のドラッグ＆ドロップはコピーなので、元のファイルはそのまま残ります。
4. オブジェクトを右クリックすると **Download**、**Rename**、**Delete**、**Get Size** が使えます。パスバーを右クリックして **Copy Full Path (with Remote)** を選ぶと、CLI 用の `R2:bucket/path` がコピーされます。

2 ペインのレイアウトは次のとおりです。ここでは左が Google Drive、右が MEGA の alias リモートですが、R2 とローカルディスクでも同じです：

<img src="/support/images/en/captures/macos/explorer-two-pane-mac-dark-02.png" alt="ダークモードの macOS 版 RcloneView の 2 つの Explorer ペイン：左は Google Drive の Clients フォルダー、右は MEGA の Clients フォルダーで、それぞれ顧客フォルダーが 3 つ" class="img-large img-center" />

これでアップロードしたオブジェクトが、サイズと更新日時とともにバケット一覧に表示されるはずです。画像や PDF を 1 つ選択するとプレビューパネルが開きます。[ファイル管理ガイド](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage)ですべての右クリック操作を説明しています。

## ステップ 4 — バケットをドライブとしてマウントする

1. Explorer でバケットを開き、ペインのツールバーの **Mount** アイコンをクリックします。
2. **Standard**（"For opening and saving files, such as documents and photos"）を選びます。
3. **Mount location** を設定します。Windows では **Auto** またはドライブ文字、macOS と Linux ではフォルダーパス（**Browse** を使用）。
4. **Save and mount** をクリックします。

これでファイルエクスプローラー、Finder、または Linux のファイルマネージャーにバケットが表示され、**Mount Manager** に **Mounted** と表示されるはずです。既定のキャッシュモード **writes** なら、エディターでファイルを通常どおり保存できます。手動マウントは無料で、[マウントガイド](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)ですべてのオプションを説明しています。

<RvCta title="R2 バケットをファイルエクスプローラーで" subtitle="トークンのフォームで Cloudflare R2 に接続し、ファイルをドラッグで出し入れし、Windows、macOS、Linux でバケットをドライブとしてマウントします。" bullets={["rclone CLI と同じ rclone.conf", "手動マウントは無料", "起動時の自動マウント（PLUS）"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## ステップ 5 — Copy ジョブで大きなフォルダーをアップロードする

数ファイルならドラッグで十分です。リリースフォルダーや 40 GB のバックアップには、プレビュー、再試行、記録が得られるジョブを使いましょう。

1. **Home** タブで **Copy** をクリックします。
2. **Configure Storage** で、ローカルフォルダーをソースに、`R2:your-bucket/backups` を宛先に選びます。
3. 必要に応じて **Advanced Settings** で **Upload concurrency** を設定します。このジョブだけに rclone の `upload_concurrency` を設定するので、リモートを変えずに不安定な回線向けに値を下げられます。**Retry the entire operation if it fails this many times** の既定値は 3 です。
4. **Dry run** をクリックして一覧を確認し、**Run** をクリックします。

これで **Transfer** タブに、進行状況、速度、ファイル数とともにジョブが表示され、終了時には **Completed at** の時刻が表示されるはずです。

## うまくいったか確認する

1. 左のペインにローカルのソースフォルダーを、右のペインに R2 の宛先を置きます。
2. **Home** タブで **Compare** をクリックし、**Show left-only files** と **Show different files** をオンにします。
3. 一覧が空なら、すべてのファイルが同じサイズで届いています。**Job Manager** のジョブ履歴にも、合計サイズとファイル数とともに **Completed** と表示されます。

## さらに進める

Job Scheduling（PLUS — 14 日間の無料トライアルに含まれます）でアップロードを毎晩実行しましょう。**Save to Jobs** でジョブを保存し、ジョブダイアログのステップ 4 で **Simple** モード → **Every day** を選びます（[ジョブのスケジュールと自動実行](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)）。マウント設定で Auto mount（PLUS）をオンにすると、RcloneView を起動するたびにバケットがマウントされます。

## うまくいかないとき

| 症状 | 原因 | 対処 |
|---|---|---|
| 小さなファイルは問題なくアップロードできるのに、大きなファイルで `SignatureDoesNotMatch ... status code: 403` | 途中でマルチパートアップロードが失敗 | ジョブの **Upload concurrency** を下げて再実行。rclone フォーラムでは、Wi-Fi から有線接続に切り替えたら直ったと[あるユーザーが報告](https://forum.rclone.org/t/still-getting-the-signaturedoesnotmatch-problem-with-cloudflare-r2/41778)しています。詳しくは [Cloudflare R2 のアップロードエラーを修正する](https://rcloneview.com/support/blog/fix-cloudflare-r2-upload-errors-rcloneview) |
| リモートは開くがバケットが表示されない、またはアクセスエラー | トークンが **Object Read & Write** でバケットを一覧表示できない | パスバーに `R2:your-bucket` と入力（ステップ 3） |
| 閲覧はできるがアップロードがアクセスエラーで失敗 | `no_check_bucket` なしのオブジェクトレベルのトークン | リモートを編集し、**Show advanced options** で `no_check_bucket` を `true` に設定 |
| ダッシュボードで見えるバケットが見つからない | バケットが EU 管轄区域にある | **endpoint** を `.eu.r2.cloudflarestorage.com` のアドレスに変更 |
| Linux でマウントに失敗 | FUSE がない | ディストリビューションから fuse3 をインストールして再度マウント |

## FAQ

**ヘッドレスサーバーで実行できますか？** いいえ。RcloneView はデスクトップ GUI です。サーバーでは rclone 自体を実行し、デスクトップの RcloneView から **Rclone Connections** で接続してください。

**Amazon S3 や Backblaze B2 でも使えますか？** はい。それぞれを別のリモートとして追加し、[S3、Wasabi、Cloudflare R2 を一元管理する](https://rcloneview.com/support/blog/centralize-s3-wasabi-cloudflare-r2-with-rcloneview)のようにペイン間でコピーします。

## 無料の機能と PLUS が必要な機能

- R2 リモート、Explorer、ドラッグ＆ドロップ、プレビュー：無料。
- 手動マウントと Mount Manager：無料。
- Dry run、**Upload concurrency**、Folder Compare を含む Copy ジョブ：無料。
- 起動時の自動マウント：PLUS。
- Job Scheduling：PLUS。

PLUS 機能は 14 日間の無料トライアルに含まれています。[価格](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

別のオブジェクトストレージから移行しますか？[Amazon S3 から Cloudflare R2 への移行](https://rcloneview.com/support/blog/migrate-amazon-s3-to-cloudflare-r2-rcloneview)では、追加したばかりのリモートを宛先として使います。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料。

**出典：** [Cloudflare R2: API トークン](https://developers.cloudflare.com/r2/api/tokens/) · [Cloudflare R2: データの場所](https://developers.cloudflare.com/r2/reference/data-location/) · [Cloudflare R2: rclone](https://developers.cloudflare.com/r2/examples/rclone/) · [rclone: Amazon S3（Cloudflare R2 セクション）](https://rclone.org/s3/)

---

**関連ガイド：**

- [Cloudflare R2 の認証情報とエンドポイントを取得する](https://rcloneview.com/support/howto/cloud-storage-setting/cloudflare-r2-credential)
- [クラウドストレージをローカルドライブとしてマウントする](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Cloudflare R2 のアップロードエラーを修正する](https://rcloneview.com/support/blog/fix-cloudflare-r2-upload-errors-rcloneview)
- [Amazon S3 から Cloudflare R2 への移行](https://rcloneview.com/support/blog/migrate-amazon-s3-to-cloudflare-r2-rcloneview)
- [S3、Wasabi、Cloudflare R2 を一元管理する](https://rcloneview.com/support/blog/centralize-s3-wasabi-cloudflare-r2-with-rcloneview)

<CloudSupportGrid />
