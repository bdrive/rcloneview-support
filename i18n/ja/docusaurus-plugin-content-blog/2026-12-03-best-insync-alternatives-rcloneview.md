---
slug: best-insync-alternatives-rcloneview
title: "Linux で Google Drive と OneDrive を使うための Insync の代替 — RcloneView で無料マウントと同期"
authors:
  - casey
description: "Linux で Google Drive と OneDrive に使える Insync の代替をお探しですか？料金モデル、対応クラウド、ヘッドレス利用を比較し、RcloneView でマウントと同期を行います。"
keywords:
  - Linux で Google Drive と OneDrive を使うための Insync の代替
  - Insync 代替 Linux
  - Linux 用 OneDrive GUI クライアント
  - Linux 用 Google Drive クライアント
  - Linux で Google Drive をマウント
  - Ubuntu で OneDrive を同期
  - Insync vs RcloneView
  - rclone GUI Linux
  - Linux 無料クラウド同期アプリ
tags:
  - RcloneView
  - comparison
  - linux
  - google-drive
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Linux で Google Drive と OneDrive を使うための Insync の代替 — RcloneView で無料マウントと同期

:::tip[クイックアンサー]

- Google Drive または OneDrive のアカウント 1 つ専用の同期クライアントが欲しい場合や、記載されているヘッドレスサーバーオプションが必要な場合は Insync を選びましょう。
- 複数のアカウントや、Google Drive・OneDrive・Dropbox 以外のクラウドがあり、1 つの Linux デスクトップアプリから FREE ライセンスでマウントと同期をしたい場合は RcloneView を選びましょう。
- RcloneView ではマウントと一方向同期は無料です。自動マウント（PLUS）とジョブスケジュール（PLUS）でそれらを自動化できます。

:::

デスクトップで Linux を使い、仕事のファイルは OneDrive、個人のファイルは Google Drive に置いていて、ターミナルなしで両方をファイルマネージャーに表示したいとします。Insync はよくある答えですが、Desktop プランはクラウドアカウントごとの料金なので、2 つ目、3 つ目のアカウントが加わると代替を探すことになります。このページでは両者を事実に基づいて比較し、同じ日常の設定を RcloneView で順に行います。

<!-- truncate -->

## 概要

Insync の情報は 2026 年 12 月時点のもので、[Insync の料金ページ](https://www.insynchq.com/pricing)によります。

| | Insync | RcloneView |
|---|---|---|
| プラットフォーム | Linux、Windows、macOS | Linux（x86_64 と aarch64）、Windows、macOS |
| クラウド | Google Drive、OneDrive、Dropbox | rclone 経由で 90 以上のサービス（S3 互換ストレージ、Backblaze B2、SFTP、WebDAV を含む） |
| 料金モデル | Desktop プラン：クラウドアカウントごとの買い切り、Office プラン：年間サブスクリプション | FREE ライセンス、PLUS はサブスクリプションまたは永久ライセンス（クラウドアカウントごとではない） |
| 主な役割 | デスクトップ同期クライアント | Explorer、マウント、Sync と Copy ジョブ、Folder Compare |
| ヘッドレスサーバー | Linux ヘッドレスサーバーオプションが記載されている | 非対応：RcloneView にはデスクトップ（X11 または Wayland）が必要 |

## Insync が優れている点

- **実績のある Linux クライアント。** Insync は長い実績を持つ、完成度の高い Linux 向け Google Drive・OneDrive クライアントです。アカウント 1 つをローカルフォルダーに保つことだけが目的なら、専用の同期クライアントのほうが近道です。
- **画面のないサーバー。** Insync にはヘッドレスサーバーオプションが記載されています。RcloneView はヘッドレスで動作できない GUI アプリです。サーバーでは rclone CLI を直接使うか、デスクトップの RcloneView をサーバーで動いている rclone に接続します。

## RcloneView が合うケース

シナリオ：Ubuntu を使う開発者が、仕事用の OneDrive と個人用の Google Drive を持っています。素早くアクセスできるよう Google Drive をファイルマネージャーに表示し、毎晩プロジェクトフォルダーを Google Drive から OneDrive へ一方向コピーしたいと考えています。

### ステップ 1 — RcloneView をインストールする

1. [ダウンロードページ](https://rcloneview.com/src/download.html)から、お使いのアーキテクチャ用の `.deb`、`.rpm`、または `.AppImage` をダウンロードします。このページが公式の入手先で、AUR、Snap、Flathub、APT リポジトリはありません。
2. インストールします。Ubuntu または Debian で `.deb` の場合：

```bash
sudo dpkg -i rclone_view-*-linux-x86_64.deb
```

3. GTK+ 3、トレイアイコン用の `libayatana-appindicator3-1`（または `libappindicator3-1`）、マウント用の FUSE（fuse3 推奨）がインストールされていることを確認します。RcloneView は独自の rclone を同梱しているため、rclone を別途インストールする必要はありません。

RcloneView が **Welcome to RcloneView** ウィザードとともに起動します。ウィザードを閉じて、以下のメニューを使っても構いません。

### ステップ 2 — Google Drive と OneDrive を追加する

1. **Remote** タブで **+ New Remote** をクリックし、**Google Drive** を選んで **Remote name** を入力し、**Add Remote** をクリックします。
2. 開いたブラウザーで Google にサインインします。`client_id` が空の場合、RcloneView は **How to create your own client ID** リンク付きの案内を表示します。一覧の取得が遅い、または 403 で失敗する場合はこれに従ってください。
3. 仕事用アカウントについて **Microsoft OneDrive** で同じ操作を繰り返します。サインインページに "Need admin approval" と表示された場合は、[このエラーの解決方法](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)を参照してください。

各リモートが Explorer ペインで開きます。2 つ目の Google アカウントも同じ方法で追加できます。アカウントごとに別のリモートになり、追加費用はかかりません。

### ステップ 3 — Google Drive をファイルマネージャーにマウントする

1. Explorer ペインで目的の Google Drive フォルダーを選び、ペインのツールバーにある Mount アイコンをクリックします。
2. **Standard** マウント種別（"For opening and saving files, such as documents and photos"）を選びます。
3. **Browse** で **Mount location** を指定します。例：`~/GoogleDrive`。Linux ではマウントタイプは `nfsmount` です。
4. **Save and mount** をクリックします。

ファイルマネージャーにフォルダーが表示され、**Remote** タブの **Mount Manager** でマウントが **Mounted** と表示されます。手動のマウントは無料です。ログインのたびに自動で戻るようにするには、**Auto mount**（PLUS — 14 日間の無料トライアルに含まれます）をオンにします。[Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) を参照してください。

### ステップ 4 — コピージョブを作成してプレビューする

1. **Home** タブで **Sync** をクリックします。
2. **Configure Storage** で Google Drive のプロジェクトフォルダーをソース、OneDrive のフォルダーを宛先に選び、**Job Name**（英字、数字、`-`、`_`）を入力し、方向は **Modifying destination only** のままにします。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Sync ダイアログの Configure Storage ステップ：ソースは Google Drive、宛先は MEGA という名前の alias リモートで、方向と警告の注記が表示されている" class="img-large img-center" />

スクリーンショットは Windows で、宛先を MEGA の alias にして撮影したものです。お使いのマシンでは宛先は OneDrive リモートになります。

3. **Dry run** をクリックします。プレビューに転送量と、宛先で削除されるファイル数が表示されます。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="7 MB を転送、0 ファイル削除、10/10 ファイルという Dry run の結果と Run・Cancel ボタン" class="img-large img-center" />

4. **Run** をクリックすると、プレビューしたジョブがそのまま開始されます。

**Transferring** タブでジョブの進行状況が表示され、完了すると **Completed at** の時刻が表示されます。ジョブを残すには **Save to Jobs** を使い、後で **Job Manager** から実行します（[Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)）。

<RvCta title="Linux のクラウドをマウントして同期" subtitle="RcloneView は Google Drive と OneDrive をファイルマネージャーにマウントし、その間でプレビュー済みの一方向同期ジョブを FREE ライセンスで実行します。" bullets={["ネイティブの .deb、.rpm、AppImage ビルド", "同期のたびに Dry run プレビュー", "ジョブスケジュール（PLUS）で毎晩実行"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

### ステップ 5 — 毎晩実行する

**Job Manager** で保存したジョブを選び、**Edit Job** をクリックして **Scheduling** ステップに進み、**Simple** モードで **Every day** を選びます。これがジョブスケジュール（PLUS）です。**Simulate** で保存前に次回の実行時刻を確認できます。

## Insync からの乗り換え

- **まず古い同期を止めましょう。** RcloneView のジョブを同じローカルフォルダーに向ける前に、Insync でアカウントを一時停止または削除し、2 つのツールが同じファイルに書き込まないようにします。
- **アカウントごとにサインインし直します。** リモートは新しい OAuth サインインで、Insync から引き継がれるものはありません。
- **大きなドライブはミラーではなくマウントで。** マウントはローカルに完全なコピーを持たず、必要に応じてファイルを読み込みます。
- **一方向で考えましょう。** RcloneView の Sync はソースを宛先にミラーし、宛先の余分なファイルを削除します。双方向同期もありますが Beta なので、まず Dry run を使ってください。

## Insync を選ぶ場合 / RcloneView を選ぶ場合

**Insync を選ぶ場合：**

- Google Drive または OneDrive のアカウント 1 つをローカルフォルダーに同期し、そのための専用クライアントが欲しい。
- ディスプレイのないサーバーで実行する必要がある。

**RcloneView を選ぶ場合：**

- 複数のアカウント、または Google Drive・OneDrive・Dropbox 以外のストレージ（S3、B2、SFTP、NAS）がある。
- Linux、Windows、macOS のどれでも FREE ライセンスでマウントと同期をしたい。
- クラウドアカウントを追加するたびに費用が増えないほうがよい。

## よくある質問

**apt や AUR で RcloneView をインストールできますか？** いいえ。rcloneview.com から `.deb`、`.rpm`、または `.AppImage` をダウンロードしてください。Linux ビルドには自動更新がないため、リリースが出たら新しいパッケージをダウンロードしてください。

**Raspberry Pi で動きますか？** はい、aarch64 ビルドで動きますが、X11 または Wayland のデスクトップ環境が動作している必要があります。画面がない場合は rclone CLI か VNC を使ってください。

## 無料の機能と PLUS が必要な機能

- リモートの追加、閲覧、手動マウント：無料。
- Dry run 付きの一方向 Sync と Copy ジョブ：無料。
- 起動時の自動マウント：PLUS。
- ジョブスケジュール：PLUS。

PLUS 機能は 14 日間の無料トライアルに含まれています。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

お使いのディストリビューション用のパッケージをインストールし、最初のリモートを追加しましょう。[Ubuntu と Debian Linux に RcloneView をインストールする方法](https://rcloneview.com/support/blog/install-rcloneview-ubuntu-debian-linux)で依存関係を詳しく説明しています。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料。

**出典：** [Insync の料金](https://www.insynchq.com/pricing)

---

**関連ガイド：**

- [クラウドストレージをローカルドライブとしてマウントする](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [同期ジョブを作成する](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Ubuntu と Debian Linux に RcloneView をインストールする方法 — 完全セットアップガイド](https://rcloneview.com/support/blog/install-rcloneview-ubuntu-debian-linux)
- [rclone 用の Google Drive クライアント ID を作成する — ステップバイステップ (2026)](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)
- [Linux でシステムトレイアイコンが消えた問題を修正 — RcloneView のバックグラウンド操作を復元](https://rcloneview.com/support/blog/fix-linux-system-tray-icon-missing-rcloneview)

<CloudSupportGrid />
