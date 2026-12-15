---
slug: graduating-move-school-google-drive-to-personal-account-rcloneview
title: "卒業間近？学校の Google Drive が削除される前に個人アカウントへ移す — ステップバイステップ"
authors:
  - morgan
description: "卒業間近？学校がアカウントを削除する前に、RcloneView で学校の Google Drive を個人の Google アカウントにコピーしましょう。リモート 2 つ、Dry run、Copy ジョブ 1 つで完了します。"
keywords:
  - 卒業前に学校の Google Drive を削除される前に個人アカウントへ移す
  - 学校の Google Drive を個人アカウントへ移行
  - 大学の Google Drive を個人の Gmail にコピー
  - 卒業前に学校の Google Drive のファイルを保存
  - 学校アカウントから個人アカウントへ Google Drive を転送
  - 卒業後に削除される学生の Google Drive アカウント
  - ダウンロードせずに 2 つのアカウント間で Google Drive をコピー
  - rclone で学校の Google Drive を個人の Drive にコピー
  - RcloneView Google Drive 2 アカウント
tags:
  - RcloneView
  - google-drive
  - education
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 卒業間近？学校の Google Drive が削除される前に個人アカウントへ移す — ステップバイステップ

:::tip[クイックアンサー]

- RcloneView で学校の Google Drive と個人の Google Drive を 2 つのリモートとして接続し、**Dry run** で転送をプレビューしてから、個人の Drive のフォルダーへ **Copy** を 1 回実行します。
- 6 ステップで、設定は約 15 分。あとはコピーが自動で進みます。2 つの Google アカウントのサインイン情報、まだ有効な学校アカウント、個人アカウントの十分な空き容量が必要です。ターミナルもノート PC へのダウンロードも不要です。
- リモート、Copy ジョブ、Dry run、Folder Compare は無料です。アカウントが閉鎖されるまで毎週コピーを再実行するには Job Scheduling（PLUS）を使います。

:::

学校のアカウントがまもなく閉鎖されますが、その Google Drive には 4 年分のレポート、卒業プロジェクト、ポートフォリオが入っています。多くの学校は卒業後、決まったスケジュールで学生アカウントを閉鎖し、ファイルも一緒に消えます。作品はあなたのものですが、アカウントはそうではありません。

<!-- truncate -->

## どの方法が合っているか

Google にもこのための専用ツールがあります。学校が有効にしていれば、**Transfer your content** が自分の所有する Drive ファイル（と Gmail）を個人の Google アカウントにコピーします。Google によると最大 1 週間かかることがあります（[Google アカウント ヘルプ](https://support.google.com/accounts/answer/6386856)、2026 年 12 月時点）。学校が有効にしていない場合は使えません。

このツールが無効なとき、フォルダーを選んで移したいとき、または USB ドライブにもコピーを残したいときは RcloneView を使いましょう。

## 始める前に

- 学校の IT ページで**期限を確認**し、少なくとも 2 週間前に始めましょう。大きな Drive は時間がかかり、Google はアカウントごとに 1 日のアップロード量を制限しています。
- **学校の規則を確認しましょう。** 研究データや研究室所有のファイルは持ち出せない場合があります。不明な場合は問い合わせてください。
- **容量を把握しましょう。** 個人の Google アカウントには最大 15 GB が含まれ、Gmail、Google Drive、Google Photos で共有されます（[Google One ヘルプ](https://support.google.com/googleone/answer/9312312)、2026 年 12 月時点）。学校の Drive の方が大きければ、必要なものだけをコピーするか、残りを外付けドライブにコピーします（ステップ 4 で方法を説明します）。
- Windows、macOS または Linux 上の **RcloneView 1.7 以降**と、コピー中に電源を入れたままにできるコンピューター。
- **データの流れ。** RcloneView は学校の Drive から各ファイルを読み取り、あなたの回線を通じて個人の Drive にアップロードします。ディスクには何も保存されません。

## ステップ 1 — 学校の Google Drive を接続する

1. **Remote** タブで **New Remote** をクリックし、**Google Drive** を選びます。
2. **Remote name** を入力します（例：`SchoolDrive`）。
3. **Add Remote** をクリックします。ブラウザーで Google のサインインページが開きます。
4. 学校のアカウントでサインインし（多くの場合、学校独自のログインページを経由します）、アクセスを許可します。

これで Explorer ペインに学校の **My Drive** が開いているはずです。Google がアプリがブロックされたというページを表示した場合、学校の Google Workspace 管理者が Drive のデータにアクセスできるサードパーティ製アプリを制限しています（[Google Workspace 管理者ヘルプ](https://support.google.com/a/answer/7281227)）。この制限を解除できるのは学校だけです。IT 部門に問い合わせるか、Google の転送ツールやダウンロードで代替してください。

ダイアログに rclone の共有クライアント ID は遅いか 403 を返すことがあるという警告が表示されても、そのまま続行できます。後でコピー中に 403 エラーが出たら、[独自の Google Drive クライアント ID を使う](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)を参照してください。

## ステップ 2 — 個人の Google Drive を接続する

1. もう一度 **New Remote** をクリックし、**Google Drive** を選んで名前を `PersonalDrive` にします。
2. **Add Remote** をクリックします。Google のアカウント選択画面で個人の Gmail アカウントを選びます。ブラウザーがすぐに学校のアカウントに進んでしまう場合は、別のアカウントを使うを選ぶか、サインインのリンクをプライベートウィンドウに貼り付けてください。

これでリモートが 2 つあるはずです。左のペインで `SchoolDrive` を、右のペインで `PersonalDrive` を開きます。下の画面では、左が Google Drive、右が MEGA の alias リモートです：

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="ダークモードの Windows 版 RcloneView の 2 つの Explorer ペイン：左は Google Drive のルートフォルダー一覧、右は MEGA のルートフォルダー一覧" class="img-large img-center" />

右のペインのパスバーに個人アカウントの空き容量（`{free} free`）が表示されます。左のペインでコピーするフォルダーを右クリックし、**Get Size** を選びます。収まらない場合は一部を外しましょう。

## ステップ 3 — 個人の Drive に受け取り用フォルダーを作る

1. 右のペインで右クリックし、**New Folder** を選びます。
2. 出どころがわかる名前を付けます（例：`School-Drive-2026`）。

これで空のフォルダーが表示されるはずです。別フォルダーにすると学校のファイルを分けて保管でき、ステップ 6 の確認も簡単になります。

## ステップ 4 — Copy を設定して Dry run を実行する

1. **Home** タブで **Copy** をクリックします。
2. **Configure Storage** で、ソースに `SchoolDrive:`（またはその中の 1 フォルダー）、宛先に `PersonalDrive:School-Drive-2026` を選びます。ジョブ名は `school-to-personal` などにします。
3. 任意：**Add Destination** をクリックし、外付けドライブのフォルダーを追加します。1 回の実行で同じファイルが両方に入ります（1:N、無料）。
4. **Next** を 2 回クリックして **Filtering Settings** に進みます。定義済みフィルターで **Google Docs** にチェックが入っていたら外してください。そうしないと Docs、Sheets、Slides がスキップされます。
5. **Dry run** をクリックします。

**Configure Storage** ステップは次のとおりです。スクリーンショットは Google Drive をソース、MEGA を宛先にした **Sync** ダイアログで、**Copy** ダイアログにも同じステップがあります。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Windows 版 RcloneView の Configure Storage ステップ：Source が Google Drive、Destination が MEGA で、その下に方向のオプションと警告文" class="img-large img-center" />

これで、コピーされるすべてのファイルと削除されるファイル 0 件を一覧にしたプレビューが表示されるはずです。**Sync** ではなく **Copy** を選んでください。Sync は宛先をソースと一致させるため、宛先のファイルを削除することがあります。

実行前に知っておきたいこと：Google Docs、Sheets、Slides は、通常のコピーでは Google ファイルのままアカウント間で移せません。rclone はこれらを既定で `docx`、`xlsx`、`pptx` としてエクスポートします（[rclone Google Drive ドキュメント](https://rclone.org/drive/)）。Office ファイルとして届き、個人の Drive の Google ドキュメントで引き続き開いて編集できますが、コメントと版の履歴は引き継がれません。

## ステップ 5 — コピーを実行する

1. Dry run のプレビューで **Run** をクリックします。プレビューしたジョブがそのまま実行されます。
2. 下部の **Transfer** タブで進行状況を確認します。
3. 後で **Job Manager** から同じコピーを再実行したい場合は **Save to Jobs** をクリックします。2 回目以降は新しいファイルや変更されたファイルだけをコピーします。

これで **Transfer** タブに、ジョブが **Completed at** の時刻付きで完了したことが表示されるはずです。

<RvCta title="卒業後も学校での成果物を残す" subtitle="まず Dry run でプレビューしてから、学校の Google Drive を個人の Google アカウントへ直接コピー。手作業でダウンロードして再アップロードする必要はありません。" bullets={["1 つのウィンドウで 2 つの Google アカウント", "Dry run で全ファイルを先に確認", "Job Scheduling（PLUS）で毎週再実行"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## ステップ 6 — うまくいったか確認する

1. 左のペインで学校のソースフォルダーを、右のペインで `PersonalDrive:School-Drive-2026` を選びます。
2. **Home** タブで **Compare** をクリックします。
3. 概要が表示されたら **Show left-only files** をオンにします。一覧にあるものは届いていないので、選択して **Copy right** をクリックします。

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Windows 版 RcloneView の Comparison Completed の概要：Left Only 10、Right Only 0、Different 0、Identical 27" class="img-large img-center" />

このような結果（左だけにあるファイルが 10 件）は、それらのファイルをまだコピーする必要があるという意味です。エクスポートされたファイルは元と異なるため Docs、Sheets、Slides が表示されることがあります。個人の Drive で 1 つ開いて届いていることを確認しましょう。**Job Manager** の **Job History** にも、実行が合計サイズとファイル数とともに **Completed** と表示されます。

## 他の人から共有されたファイル

**Shared with me** にあるファイルは他の人の所有なので、上のコピーではスキップされます。持ち出してよいものを残すには、3 つ目の Google Drive リモートを追加します。**New Remote** で **Show advanced options** をクリックし、`shared_with_me` を **true** に設定し、学校のアカウントでサインインして必要なファイルをコピーします。手順は [Google Drive の Shared with Me を管理する](https://rcloneview.com/support/blog/manage-google-drive-shared-with-me-rcloneview)で説明しています。

## さらに進める

4 月にコピーして 6 月に卒業？保存したジョブを Job Scheduling（PLUS — 14 日間の無料トライアルに含まれます）でスケジュールし、新しい課題を毎週取り込みましょう。ジョブダイアログのステップ 4 で **Simple** モード、**Every week** を選びます。[ジョブのスケジュールと自動実行](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)を参照してください。独自の SMTP サーバーを使うメール通知は無料で、RcloneView Email Relay（PLUS）は SMTP サーバーなしで通知を送ります。

## うまくいかないとき

| 症状 | 原因 | 対処 |
|---|---|---|
| 学校のアカウントでサインインすると Google がアプリはブロックされていると表示 | 学校が Drive へのサードパーティ製アプリのアクセスを制限 | IT に許可を依頼するか、有効なら Google の **Transfer your content** を使う |
| 2 つ目のリモートでまた学校の Drive が開く | ブラウザーが学校のサインインを再利用 | Google のページで別のアカウントを選ぶか、プライベートウィンドウでサインイン |
| ストレージ容量のエラーでアップロードが失敗 | 個人アカウントのストレージがいっぱい | コピーするフォルダーを減らすか、**Add Destination** で大きなフォルダーを外付けドライブへ |
| "Google Drive daily upload limit reached" | 1 アカウントあたりの Google の 1 日のアップロード上限 | 翌日にジョブを再実行。コピー済みのファイルはスキップされます（[1 日の上限の解説](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)） |
| コピー中に 403 エラーが多発 | rclone の共有クライアント ID のレート制限 | [独自のクライアント ID を作成](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)して再実行 |

## FAQ

**学校の Google Photos の写真はどうなりますか？** RcloneView は既存の Google Photos ライブラリを読み取れません。Google はサードパーティ製アプリに、そのアプリ自身がアップロードした写真しか見せず、Google Photos のリモートには独自の OAuth クライアント ID が必要です。ライブラリは代わりに Google Takeout でエクスポートしてください。[この Takeout ガイド](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)で手順を説明しています。

**共有設定も引き継がれますか？** いいえ。コピーは個人アカウントが所有する新しいファイルなので、必要に応じて共有し直してください。

## 無料の機能と PLUS が必要な機能

- Google Drive リモート、Explorer、**Get Size**：無料。
- Dry run、フィルター、1:N の宛先を含む Copy ジョブ：無料。
- Folder Compare と Job History：無料。
- 独自の SMTP サーバーを使うメール通知：無料。RcloneView Email Relay：PLUS。
- Job Scheduling：PLUS。

PLUS 機能は 14 日間の無料トライアルに含まれています。[価格](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

保存したジョブの再実行を含め、ジョブダイアログの残りは [Sync ジョブを作成する](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)で学べます。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料。

**出典：** [Google アカウント ヘルプ：学校のアカウントから別のアカウントにコンテンツをコピーする](https://support.google.com/accounts/answer/6386856) · [Google One ヘルプ：Google のストレージの仕組み](https://support.google.com/googleone/answer/9312312) · [Google Workspace 管理者ヘルプ：Google Workspace のデータにアクセスするアプリを管理する](https://support.google.com/a/answer/7281227) · [rclone: Google Drive](https://rclone.org/drive/)

---

**関連ガイド：**

- [Sync ジョブを作成する](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [フォルダーの内容を比較する](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Google Drive の Shared with Me を管理する](https://rcloneview.com/support/blog/manage-google-drive-shared-with-me-rcloneview)
- [Google Drive の 1 日のアップロード上限に達した](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)
- [rclone 用の Google Drive クライアント ID を作成する](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)

<CloudSupportGrid />
