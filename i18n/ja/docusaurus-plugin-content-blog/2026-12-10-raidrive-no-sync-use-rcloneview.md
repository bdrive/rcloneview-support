---
slug: raidrive-no-sync-use-rcloneview
title: "RaiDrive は同期しない：1 つのアプリでクラウドをマウントして同期する"
authors:
  - kai
description: "RaiDrive は同期せず、マウントするだけです。RcloneView が FREE ライセンスで Google Drive をドライブ文字としてマウントし、OneDrive や Amazon S3 に同期する方法を紹介します。"
keywords:
  - RaiDrive 同期できない
  - RaiDrive 同期の代替
  - 1 つのアプリでクラウドストレージをマウントして同期
  - RaiDrive vs RcloneView
  - Google Drive をドライブ文字に割り当てて OneDrive に同期
  - RaiDrive Amazon S3 読み取り専用
  - Windows で無料でクラウドドライブをマウント
  - Windows で Google Drive を Amazon S3 に同期
  - Windows でクラウドフォルダーを比較
  - macOS と Linux 向けの RaiDrive 代替
tags:
  - RcloneView
  - comparison
  - mount
  - cloud-sync
  - windows
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# RaiDrive は同期しない：1 つのアプリでクラウドをマウントして同期する

:::tip[クイックアンサー]

- RaiDrive はクラウドを Windows エクスプローラーのネットワークドライブとして割り当てますが、同期機能はありません（2026 年 6 月時点）。一般向けクラウドにドライブ文字が欲しいだけなら、無料プランで対応できます。
- フォルダーを別のクラウドと揃えておきたいなら、RcloneView が 1 つのウィンドウで両方をこなします。Google Drive をドライブ文字としてマウントし、OneDrive や Amazon S3 に同期して、Folder Compare で結果を確認します。ターミナルは不要です。
- マウント、一方向同期、Dry Run、基本の Folder Compare は無料で、Amazon S3 への書き込みも含まれます。毎晩の実行には Job Scheduling（PLUS）が必要です。

:::

RaiDrive を使うと Google Drive がファイルエクスプローラーにドライブ文字として表示され、その部分は問題なく動きます。ところが、同じフォルダーを毎週 OneDrive や Amazon S3 バケットにコピーしたくなると、設定できるものが何もないことに気づきます。RaiDrive はマウントするだけで、同期はしないからです。2 つのドライブ文字の間で手作業でコピーすれば一度はできますが、次回は何が変わったのか分かりません。

<!-- truncate -->

## 一目でわかる比較

競合製品の情報は RaiDrive の価格ページによるもので、2026 年 6 月時点です。プランや価格は変わるので、決める前に [RaiDrive の価格](https://www.raidrive.com/pricing)ページを確認してください。

| | RaiDrive（2026 年 6 月時点） | RcloneView |
|---|---|---|
| プラットフォーム | Windows 中心、macOS アプリなし | Windows、macOS、Linux |
| クラウドをドライブとしてマウント | はい（ネットワークドライブ） | はい、無料（Windows はドライブ文字、macOS と Linux はフォルダー） |
| フォルダー同期 | 同期機能なし | 一方向同期は無料、Bidirection は Beta |
| 無料プラン | 広告あり、ドライブは最大 8 台、フォーラムサポート | 広告なし、マウントと同期を含む |
| Amazon S3、Azure、Backblaze B2 への書き込み | 無料プランでは読み取り専用、Team プランから、または Essential の有料アドオンで書き込み可能 | FREE ライセンスで読み書き可能 |
| 同じプロバイダーの複数アカウントを同時に使う | 不可 | 可能、Explorer パネル 1〜4 枚 |
| コマンドライン操作 | なし | rclone エンジンと内蔵の Terminal タブ |
| プロバイダー | 幅広いカタログ | rclone 経由で 90 以上 |

## RaiDrive が優れている点

RaiDrive は有能な Windows 用マウントツールです。レビューでは、先にダウンロードせずクラウドから直接メディアをストリーミングできる点が評価されており、プロバイダーのカタログも幅広いです。無料プランでも Google Drive、OneDrive、Dropbox、WebDAV、SFTP、FTP に書き込めます。Windows PC でこれらのいずれかにドライブ文字が欲しいだけなら、RaiDrive の無料プランで十分です。

RcloneView は rclone の VFS オプションでマウントし、Plex、Jellyfin、動画プレーヤー向けの **Media streaming** マウント種別も用意していますが、ドライブ文字からのストリーミングだけが目的なら、どちらのツールでもできます。

## RcloneView が向いている場合

以下のワークフローは、RaiDrive で使っていること — Google Drive をドライブ文字として使うこと — をそのまま残し、足りない半分を加えます。Google Drive のフォルダーを OneDrive や Amazon S3 バケットにコピーする保存済みジョブを、実行前にプレビューします。4 ステップで、FREE ライセンスで動作します。

### ステップ 1 — Google Drive をドライブ文字としてマウントする

1. まだなら Google Drive のリモートを追加します（**Remote** タブ → **New Remote**、その後ブラウザーでサインイン）。
2. **Remote** タブで **Mount Manager** をクリックし、**New mount** をクリックします。
3. Google Drive のリモートとフォルダーを選びます（**Browse** をクリックして選択）。
4. マウント種別を選びます。文書や写真には **Standard**、動画や音楽には **Media streaming**。
5. **Mount location** で **Auto** のままにするかドライブ文字を選び、**Save and mount** をクリックします。

**Mount Manager** にステータスが **Mounted** のマウントが表示され、ファイルエクスプローラーにドライブ文字が現れるはずです。スクリーンショットは Windows で撮影したもので、macOS と Linux ではマウントポイントはドライブ文字ではなくフォルダーです。

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Windows の RcloneView Mount Manager。Google Drive の Music が Media streaming タグ付きで M: ドライブに、Home NAS の Family Photos フォルダーが P: ドライブにマウントされ、どちらもステータスは Mounted" class="img-large img-center" />

すべてのオプションは [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) にあります。

### ステップ 2 — 2 つ目のクラウドへの同期ジョブを作成する

1. 宛先のリモートを追加します。OneDrive はブラウザーでサインインし、Amazon S3 には Access Key ID、Secret Access Key、Region が必要です（[取得方法](https://rcloneview.com/support/howto/cloud-storage-setting/aws-account-info)）。
2. **Home** タブで **Job Manager** を開き、**Add Job** をクリックします。
3. **Configure Storage** で Google Drive のフォルダーをソースに、OneDrive または S3 のフォルダーを宛先に選びます。
4. **Job Name** を入力します。例：`gdrive-to-s3`（英数字、`-`、`_` のみ）。
5. 方向は **Modifying destination only** のままにします。宛先がソースと同一になるため、宛先にしかないファイルは削除されます。
6. **Advanced Settings** と **Filtering Settings** は **Next** で進め（デフォルトで問題ありません）、ジョブを保存します。

**Configure Storage** にソースと宛先が並んで表示されるはずです。スクリーンショットの宛先は MEGA リモート（Alias リモートの星アイコンで表示）で、OneDrive や S3 ではそのリモート名が表示されます。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Windows の RcloneView Sync ダイアログ、ステップ 1 Configure Storage。ソースは Google Drive、宛先は MEGA の alias リモートで、同期方向の注意が表示されている" class="img-large img-center" />

### ステップ 3 — Dry Run でプレビューしてから実行する

1. **Job Manager** でジョブを選択し、**Dry run** をクリックします。
2. プレビューを確認します。どのファイルがコピーされ、どのファイルが宛先から削除されるか。全一覧は **See details** をクリックします。
3. 一覧に問題がなければ、プレビューで **Run** をクリックして、プレビューしたとおりに実行します。

**Transfer** タブでジョブの進捗が表示されるはずです。手順は [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) ガイドと同じです。

### ステップ 4 — Folder Compare で両側を確認する

1. 左の Explorer パネルで Google Drive のフォルダーを、右のパネルで宛先フォルダーを開きます。
2. **Home** タブで **Compare** をクリックします。
3. **Show left-only files** をクリックして、右側にまだないものを一覧表示します。
4. 手作業で補うには、ファイルを選択して **Copy →** をクリックします。

両側で一致するファイルは同一として表示され、同期が成功していれば left-only には何も残っていないはずです。

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="Windows の RcloneView Compare ウィンドウ。左が Google Drive のルート、右が MEGA の alias リモートで、音楽ファイル 3 つと summer_010〜summer_012 が Left Only、残りは同一" class="img-large img-center" />

<RvCta title="ドライブ文字はそのまま、同期を追加" subtitle="RcloneView は Google Drive をファイルエクスプローラーにマウントし、同じウィンドウから OneDrive や Amazon S3 にコピーを保ちます。" bullets={["FREE でマウントと一方向同期", "S3、Azure、B2 に無料で書き込み", "Job Scheduling（PLUS）で毎晩実行"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 乗り換え

RcloneView には RaiDrive の設定が不要なので、乗り換えは思ったより簡単です。

1. **リモート。** 各クラウドを RcloneView に一度ずつ追加します（**New Remote**）。OAuth のクラウドはブラウザーでサインインし、S3、Azure、Backblaze B2 はキーを入力します。
2. **ドライブ文字。** RaiDrive の各ドライブを **Mount Manager** でマウントとして作り直します。RcloneView の起動時にマウントするには **Auto mount**（PLUS — 14 日間の無料トライアルに含まれます）をオンにします。使わない場合は、手動またはトレイメニューからマウントします。
3. **1 つのフォルダーに 2 つのドライブを作らない。** フォルダーを RcloneView でマウントしたら、そのフォルダーの RaiDrive ドライブは使わないでください。1 つのクラウドフォルダーを 2 つのマウントから同時に編集しないためです。
4. **ジョブ。** ステップ 2 の同期ジョブを作成します。毎晩実行するには、ジョブの **Scheduling** ステップでスケジュールを追加します。Job Scheduling（PLUS）には RcloneView の起動が必要です。

## RaiDrive を選ぶなら…

- Windows だけで作業する。
- Google Drive、OneDrive、Dropbox、WebDAV、SFTP、FTP のドライブ文字だけが必要で、無料プランの広告や 8 ドライブの上限が気にならない。
- 割り当てたドライブからのメディアストリーミングが主な用途。

## RcloneView を選ぶなら…

- フォルダーを 2 つ目のクラウドにコピーまたは同期し、Dry Run でプレビューして Folder Compare で確認したい。
- Amazon S3、Azure、Backblaze B2 に書き込むが、そのために有料プランを使いたくない。
- Mac や Linux PC も使う、または同じクラウドの 2 つのアカウントを並べて開きたい。

## FAQ

**RcloneView はデスクトップ同期クライアントのように双方向で同期できますか？** 双方向モードの **Bidirection** は Beta で実験的な機能です。バックアップ用のコピーには、安定した公式モードである **Modifying destination only** を使ってください。

**RaiDrive をアンインストールする必要はありますか？** いいえ。両方インストールしておけます。同じクラウドフォルダーを両方で同時にマウントしないようにするだけです。

## 無料の機能と PLUS が必要な機能

- マウントとアンマウント（手動）、**Media streaming** マウント種別、Mount Manager：無料。
- 一方向同期ジョブ、Dry Run、Job History、基本の Folder Compare：無料。
- Amazon S3、Azure、Backblaze B2 への書き込み：無料。
- 起動時の Auto mount と Job Scheduling：PLUS。

PLUS 機能は 14 日間の無料トライアルに含まれます。[価格](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

RaiDrive ですでに使っているマウントから始め、同期ジョブを 1 つ追加して Dry Run でプレビューしましょう。[Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) ですべてのマウントオプションを説明しています。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料。

**出典：** [RaiDrive の価格](https://www.raidrive.com/pricing)

---

**関連ガイド：**

- [クラウドストレージをローカルドライブとしてマウントする](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Sync ジョブを作成する](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [フォルダーの内容を比較する](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [転送前に Dry Run で同期の変更をプレビューする](https://rcloneview.com/support/blog/dry-run-preview-sync-before-transfer-rcloneview)
- [マウントした Google Drive を Drive for desktop のように：重要なキャッシュ設定](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [起動時に Auto mount が動かない問題を直す](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)

<CloudSupportGrid />
