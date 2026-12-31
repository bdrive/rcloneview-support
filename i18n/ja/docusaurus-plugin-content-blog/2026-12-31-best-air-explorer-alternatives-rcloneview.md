---
slug: best-air-explorer-alternatives-rcloneview
title: "Air Explorer の代替: Windows、Mac、Linux ですべてのクラウドを管理する"
authors:
  - casey
description: "Air Explorer の代替を対応 OS、クラウド、無料で使える範囲で比較し、Google Drive、OneDrive、MEGA の顧客ファイルを扱う RcloneView の 5 ステップの手順を紹介します。"
keywords:
  - 'Air Explorer の代替: Windows、Mac、Linux ですべてのクラウドを管理する'
  - 'Air Explorer の代替'
  - 'Linux 向け Air Explorer の代替'
  - 'マルチクラウド ファイルマネージャー'
  - 'Google Drive OneDrive MEGA を 1 つのアプリで管理'
  - 'Google Drive から MEGA へファイルをコピー'
  - 'フリーランス向けクラウドファイルマネージャー'
  - 'rclone GUI'
  - 'Google Drive を MEGA に同期'
tags:
  - RcloneView
  - comparison
  - multi-cloud
  - google-drive
  - mega
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Air Explorer の代替: Windows、Mac、Linux ですべてのクラウドを管理する

:::tip[クイックアンサー]

- Windows か Mac で作業していて、クラウド間のファイル移動だけで足りるなら、Air Explorer を使い続けましょう。
- Linux 対応、ドライブのマウント、フォルダ比較も同じアプリで使いたいなら RcloneView を選びます。パソコンの電源を切っても転送を続けたいなら MultCloud を選びます。
- RcloneView では、ファイルエクスプローラー、マウント、一方向の同期、基本の Folder Compare が無料です。決まった時刻にジョブを実行するには Job Scheduling (PLUS) が必要です。

:::

ある顧客は Google Drive のフォルダを共有し、別の顧客は OneDrive にこだわり、自分の保管用ファイルは MEGA にあります。フリーランスは選べる立場ではないので、その日どのパソコンを使っていても、3 つすべてを扱える 1 つのウィンドウが必要です。この記事では 5 つの選択肢を比較し、そのあと 1 つの顧客フォルダを RcloneView で最初から最後まで処理します。

<!-- truncate -->

## ひと目でわかる比較

Air Explorer、Air Live Drive、ExpanDrive の情報は 2026 年 6 月時点、MultCloud と Insync の情報は 2026 年 12 月時点のものです。

| | 主な用途 | 動作環境 | 料金の仕組み |
|---|---|---|---|
| **[Air Explorer](https://www.airexplorer.net)** | クラウド間のファイル転送 | Windows 中心、macOS 版あり | フリーミアム、有料の Pro 版 |
| **RcloneView** | ファイルエクスプローラー、一方向の同期、Folder Compare、マウント、90 以上のサービス | Windows、macOS、Linux | 広告なしの FREE ライセンス、一部の機能は PLUS が必要 |
| **[MultCloud](https://www.multcloud.com)** | 自社サーバー上でのクラウド間の転送と同期 | Web ベース、インストール不要 | 月間トラフィック枠のある無料プラン |
| **[Insync](https://www.insynchq.com/pricing)** | Google Drive、OneDrive、Dropbox のデスクトップ同期 | Windows、macOS、Linux | デスクトッププランはクラウドアカウントごとの買い切り |
| **[ExpanDrive](https://www.expandrive.com)** | クラウドをドライブとしてマウント、同期にもある程度対応 | Windows、macOS、Linux | 個人利用は無料 |

上のフリーランスの場合、2 つは早い段階で外れます。Insync の対応クラウドは 3 つで、MEGA は含まれません。ExpanDrive はドライブが中心なので、繰り返す顧客ファイルのコピーに同期機能が足りるかを先に確認してください。

クラウドをドライブ文字で使いたい場合は、Air Explorer の開発元に [Air Live Drive](https://www.airlivedrive.com) という別のアプリがあります。こちらもフリーミアムです。RcloneView にはマウント機能が組み込まれています。

## Air Explorer が優れている点

- **1 つの仕事に集中している。** Air Explorer は転送マネージャーです。RcloneView にはマウント、ジョブ、比較、ターミナルも加わるため、覚えるメニューが増えます。
- **すでに設定済みかもしれない。** Windows で作業していて、アカウントが接続済みで、無料版で転送が足りているなら、乗り換えの利点はあまりありません。

MultCloud の強みは別のところにあります。転送は MultCloud のサーバーで実行され、端末の電源を切っても続きます。RcloneView では自分のパソコンがコピーするので、電源を入れたままにする必要があります。

## RcloneView が向いている場面

想定する状況はこうです。フリーランスのデザイナーが Google Drive の `Clients` フォルダで作業し、顧客の 1 社は OneDrive を使い、すべての 2 つ目のコピーを MEGA に置いています。

### ステップ 1 — 3 つのクラウドを追加する

1. **Remote** タブで **New Remote** をクリックし、**Google Drive** を選びます。**Remote name** を入力して **Add Remote** をクリックし、開いたブラウザのウィンドウでサインインします。
2. **Microsoft OneDrive** も同じように追加します。
3. **Mega** では、**user** にアカウントのメールアドレス、**pass** にパスワードを入力し、**Add Remote** をクリックします。

**Remote Manager** に 3 つとも表示されるはずです。Google アカウントが 2 つあっても問題ありません。それぞれを別のリモートとして追加してください。詳しくは[リモート管理ガイド](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)と [Mega ガイド](https://rcloneview.com/support/howto/remote-storage-connection-settings/mega)をご覧ください。

### ステップ 2 — 2 つのクラウドを並べて開く

1. 左のペインで **+** タブをクリックし、Google Drive を選びます。
2. 右のペインで **+** をクリックし、MEGA を選びます。
3. OneDrive も同時に表示するには、**Settings** タブで **View count** を増やします。ペインは最大 4 つまで開けます。

両方のフォルダツリーと、上部にそれぞれのクラウドの空き容量が表示されるはずです。

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="左のペインに Google Drive のフォルダ、右のペインに MEGA のフォルダを開いた Windows 版 RcloneView。それぞれにフォルダツリーと空き容量が表示されている" class="img-large img-center" />

### ステップ 3 — クラウドから別のクラウドへファイルをドラッグする

1. ファイルを選択します。Ctrl + クリックで 1 つずつ、Shift + クリックで範囲を選べます。
2. もう一方のペインへドラッグします。
3. 確認ウィンドウの一覧を見て、**OK** をクリックします。

**Transfer** タブにコピーが表示されるはずです。

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-01.png" alt="Are you sure you want to copy 6 items to 2025 Summer とたずねる RcloneView の確認ウィンドウ。写真 6 枚が一覧表示され、Confirm drag and drop にチェックが入っている" class="img-large img-center" />

*この例は Google Drive から NAS へのドラッグです。クラウド同士でもウィンドウは同じです。*

2 つのリモート間でドラッグすると、ファイルは **コピー** されます。1 つのリモート内でドラッグすると **移動** になるので、両方のペインで同じクラウドを開いているときはよく確認してください。詳しくは [RcloneView でのファイル管理](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage)をご覧ください。

### ステップ 4 — 繰り返すコピーをジョブにする

1. 左に Google Drive の `Clients` フォルダ、右に MEGA の対応するフォルダを開きます。
2. **Home** タブで **Sync** をクリックします。**Source** と **Destination** を確認し、**Modifying destination only** はそのままにします。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Configure Storage を表示した RcloneView の Sync ダイアログ。ソースは Google Drive、宛先は MEGA で、Modifying destination only が選択され、同期によって宛先の既存データが削除される可能性があるという警告が表示されている" class="img-large img-center" />

3. **Next** をクリックし、設定はそのままにします。次に **Dry run** をクリックし、何がコピーされ、何が削除されるかを読みます。
4. 一覧が正しければ **Run** をクリックします。次回も使うなら、**Save to Jobs** をクリックして名前を付けます。

**Transfer** タブにジョブが、**Job Manager** に保存したジョブが表示されるはずです。

ダイアログの警告は軽く見ないでください。Sync は宛先をソースに一致させるので、Google Drive で削除したプロジェクトは次の実行で MEGA からも消えます。MEGA が保管用なら、代わりに **Home** タブの **Copy** を使ってください。Copy が宛先のファイルを削除することはありません。

### ステップ 5 — 両側が一致しているか確認する

1. 同じ 2 つのフォルダを開いたまま、**Home** タブの **Compare** をクリックします。
2. **Show left-only files** で、届いていないファイルを一覧表示します。

左側だけにあるファイルはないはずです。Google ドキュメントとスプレッドシートは、意図的に除外されていることがあります。ジョブの **Filtering Settings** で、**Predefined filters** の **Google Docs** の項目を確認してください。

<RvCta title="3 つの顧客クラウドを 1 つのウィンドウで" subtitle="Google Drive、OneDrive、MEGA を並べて開き、相互にコピーし、抜けがないかを確認できます。" bullets={["90 以上のストレージサービス", "同期の前に毎回 Dry run", "Job Scheduling (PLUS) で毎晩コピー"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

### 任意 — 毎晩実行する

Job Scheduling (PLUS — 14 日間の無料トライアルに含まれます) が、保存したジョブを実行します。

1. **Job Manager** でジョブを選び、**Edit Job** をクリックして **Scheduling** に進みます。
2. **Enable schedule** にチェックを入れ、**Simple** のまま、**Repeat** を **Every day** にし、パソコンの電源が入っている時刻を設定します。
3. **Simulate** をクリックして日付を確認し、**Save** をクリックします。

**Upcoming Schedule** に次の実行が表示されるはずです。その時刻に RcloneView が起動している必要があります。

<img src="/support/images/en/captures/windows/schedule-simple-win-dark-01.png" alt="Scheduling を表示した RcloneView の Edit Job ウィンドウ。Enable schedule にチェックが入り、Simple モード、Every day の 02:00 に設定され、Simulate 後の次の 10 回の実行が一覧表示されている" class="img-large img-center" />

ジョブが Sync の場合は、**Advanced Settings** の **Keep old versions** (PLUS) も検討してください。上書きまたは削除されるファイルを、日付付きのバックアップフォルダに移します。

## Air Explorer から乗り換える

- **アカウント:** 各クラウドをリモートとして追加し直します。MEGA のパスワードを用意してください。Google Drive と OneDrive は、ブラウザで新しくサインインする必要があります。
- **繰り返す転送:** それぞれのソースと宛先を書き出し、ステップ 4 のように作り直します。最初の本番実行の前に **Dry run** をしてください。
- **重複の回避:** 新しいジョブが同じフォルダに触れる前に古い転送を一時停止し、2 つのアプリが同時に書き込まないようにします。
- **Linux:** [ダウンロードページ](https://rcloneview.com/src/download.html)から `.deb`、`.rpm`、`.AppImage` のいずれかを入手します。GTK+ 3 を備えたデスクトップセッション(X11 または Wayland)が必要で、ドライブをマウントするなら FUSE も必要です。

## Air Explorer が合う場合 / RcloneView が合う場合

**Air Explorer が合う場合:**

- Windows か macOS で作業していて、転送に集中したツールが欲しい。
- 対応クラウドと無料版で、顧客の仕事がすでに足りている。

**RcloneView が合う場合:**

- Windows、Mac、Linux を行き来し、どれでも同じアプリを使いたい。
- 別のプログラムを使わずに、転送、同期、比較、マウントをしたい。
- 顧客から、S3 互換バケット、SFTP、WebDAV など、あまり一般的でないストレージを渡される。

## 無料の機能と PLUS が必要な機能

- 最大 4 ペインの Explorer とドラッグ＆ドロップ: 無料。
- 手動で実行する Sync ジョブと Copy ジョブ(Dry run 付き): 無料。
- Folder Compare と手動マウント: 無料。
- Job Scheduling: PLUS。
- Keep old versions: PLUS。

PLUS の機能は 14 日間の無料トライアルに含まれます。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

顧客ごとにジョブを保存する前に、どのジョブにファイルの削除を許すかを決めましょう。[Copy、Sync、Move の違い](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)で、例を挙げて説明しています。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料です。

**出典:** [Air Explorer](https://www.airexplorer.net) · [Air Live Drive](https://www.airlivedrive.com) · [MultCloud: クラウド間の転送](https://www.multcloud.com/features/transfer-data-across-clouds.html) · [Insync の料金ページ](https://www.insynchq.com/pricing) · [ExpanDrive](https://www.expandrive.com)

---

**関連ガイド:**

- [Sync ジョブの作成](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [フォルダの内容を比較する](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [動画編集者に撮影素材を渡す、クラウドからクラウドへ](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)
- [Copy、Sync、Move の違い: クラウドファイルの解説](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)

<CloudSupportGrid />
