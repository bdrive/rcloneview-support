---
slug: move-onedrive-work-account-files-to-personal-onedrive-rcloneview
title: "退職が決まったら? 会社の OneDrive のファイルを個人の OneDrive にコピー(ダウンロード不要) — ステップバイステップ"
authors:
  - robin
description: "退職が決まったら、RcloneView で会社の OneDrive のファイルを個人の OneDrive にコピーしましょう。2 つのリモートを並べて開き、Dry run で確認し、Copy ジョブを 1 回実行するだけ。同期クライアントは不要です。"
keywords:
  - '退職が決まったら? 会社の OneDrive のファイルを個人の OneDrive にコピー(ダウンロード不要)'
  - OneDrive for Business を個人の OneDrive にコピー
  - 会社の OneDrive から個人の OneDrive へファイルを移動
  - OneDrive 職場アカウントを個人アカウントへ転送
  - ダウンロードせずに OneDrive ビジネスから個人へ
  - 退職時に OneDrive のファイルを残す
  - 2 つの OneDrive アカウント間でコピー
  - rclone copy OneDrive ビジネスから個人へ
  - RcloneView OneDrive 2 アカウント
tags:
  - RcloneView
  - onedrive
  - microsoft-365
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 退職が決まったら? 会社の OneDrive のファイルを個人の OneDrive にコピー(ダウンロード不要) — ステップバイステップ

:::tip[クイックアンサー]

- 会社の OneDrive と個人の OneDrive を RcloneView に 2 つのリモートとして追加し、**Dry run** でプレビューしてから、会社のフォルダーから個人アカウントのフォルダーへ **Copy** を 1 回実行します。
- 5 ステップで、セットアップに約 15 分と転送時間がかかります。両方の Microsoft サインインが必要で、会社のアカウントがまだ有効である必要があります。ターミナルは不要で、ハードディスクには何も保存されません。
- 2 つのリモート、Copy ジョブ、Dry run、フィルター、Folder Compare は無料です。最終出社日まで毎晩再実行するには Job Scheduling(PLUS)を使います。

:::

退職までの期間が始まり、会社の OneDrive には何年分もの自分の資料があります。履歴書、研修の修了証、個人的なメモなど、300 GB ほどになるかもしれません。Microsoft が案内する方法は、両方のアカウントを PC に同期してフォルダーからフォルダーへコピーするものですが、それだけのディスク空き容量と根気が必要です。ここでは、1 つのウィンドウからクラウド間でコピーする方法を紹介します。

<!-- truncate -->

## 始める前に

- **まず勤務先のデータポリシーを確認してください。** 自分のものだけをコピーしてください。Microsoft のページによると、機密情報や知的財産を含む文書は雇用主の所有物であり、ポリシーや法律で許可されていない限りコピーしてはいけません([Microsoft Support](https://support.microsoft.com/office/7dbda93c-71e6-483f-8914-ad445554cd31)、2026 年 12 月時点)。迷ったら IT 部門か人事部に確認してください。
- **最終出社日より前に行ってください。** 会社のアカウントが無効になると、RcloneView はサインインできなくなります。
- **RcloneView 1.7 以降**を、Windows、macOS、Linux のいずれかで、転送中に電源を入れたままにできるコンピューターに用意します。
- コピーする分の OneDrive 空き容量がある **個人の Microsoft アカウント**。
- **コピーの経路を理解しておきましょう。** これは Microsoft アカウント間のサーバー側コピーではありません。RcloneView が会社のアカウントから各ファイルを読み取り、コンピューターのインターネット接続を通して個人のアカウントにアップロードします。ファイルはディスクに保存されませんが、データは接続を 2 回(ダウンロードとアップロード)通ります。

## ステップ 1 — 会社の OneDrive をリモートとして追加

1. **Remote** タブで **+ New Remote** をクリックし、**Microsoft OneDrive** を選びます。
2. `WorkOneDrive` のような **Remote name** を入力します(スペースがないとジョブ名で見やすくなります)。
3. **Add Remote** をクリックします。ブラウザーで Microsoft のサインインページが開きます。
4. 会社のアカウントでサインインし、アクセス許可を承認します。

これで、リモートが Explorer ペインに開き、会社のファイルが表示されます。代わりに Microsoft が「Need admin approval」と表示した場合は、テナントがユーザーの同意をブロックしています。[「Need admin approval」の解決方法](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)を参照してください。OAuth の流れは [Auto Login ガイド](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)で詳しく説明しています。

## ステップ 2 — 個人の OneDrive を 2 つ目のリモートとして追加

1. もう一度 **+ New Remote** をクリックし、**Microsoft OneDrive** を選びます。
2. 名前を `PersonalOneDrive` にして **Add Remote** をクリックします。
3. Microsoft のサインインページで個人のアカウントを選びます。ブラウザーがそのまま会社のアカウントでサインインしてしまう場合は、別のアカウントを使うを選ぶか、サインインのリンクをプライベートブラウザーウィンドウにコピーしてください。

これでリモートが 2 つになります。左ペインに会社のリモート、右ペインに個人のリモートを開きます。下の画面は、別のクラウドで表示した同じ 2 ペイン表示です:

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="ダークモードの Windows 版 RcloneView で 2 つの Explorer ペインを並べた画面、左は Google Drive のルートフォルダー一覧、右は MEGA のルートフォルダー一覧" class="img-large img-center" />

右ペインのパンくずパスバーには、個人の OneDrive の空き容量(「`{size} free`」)が表示されます。左ペインでコピー予定のフォルダーを右クリックして **Get Size** を選び、比べてみましょう。

## ステップ 3 — 個人の OneDrive にコピー先フォルダーを作成

1. 右ペインで右クリックし、**New Folder** を選びます。
2. ファイルの出どころがわかる名前を付けます。例: `From-Contoso-Work`。

これで、個人の OneDrive に空のフォルダーが表示されます。コピーを専用フォルダーにまとめておけば、個人のファイルが上書きされることはありません。

ファイルが少しだけなら、ここで終わりにできます。左ペインからこのフォルダーにドラッグしてください。異なるリモート間のドラッグ&ドロップはコピーなので、会社の元ファイルはそのまま残ります([File Management ガイド](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage))。フォルダー全体なら Copy ジョブ(ステップ 4)を使いましょう。先にプレビューが表示され、記録も残ります。

## ステップ 4 — Copy を設定し、Dry run でプレビュー

1. **Home** タブで **Copy** をクリックします。
2. **Configure Storage** で、会社のフォルダーをソース(例: `WorkOneDrive:Documents/Personal`)、`PersonalOneDrive:From-Contoso-Work` をコピー先に選びます。
3. **Next** をクリックして **Advanced Settings** に進み、既定値のままにします。
4. **Next** をクリックして **Filtering Settings** に進みます。カスタムフィルターで、雇用主のものを除外します。例えば `Clients/`(すべての `Clients` フォルダー)のようなフォルダールールや、`.pst` のようなファイル形式です。
5. **Dry run** をクリックします。

**Configure Storage** ステップは次のようになります。スクリーンショットは **Sync** ダイアログで Google Drive と MEGA を使って撮影したもので、**Copy** ダイアログにも同じステップがあり、そこに 2 つの OneDrive リモートが入ります。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Windows 版 RcloneView の Configure Storage ステップ、Source が Google Drive、Destination が MEGA で、その下に同期方向と警告文が表示された画面" class="img-large img-center" />

これでプレビューが表示されます。コピーされるファイルの一覧と削除されるファイルの数が示され、Copy では削除数が 0 である必要があります。続ける前に、一覧に機密情報がないかざっと確認してください。この作業には **Sync** ではなく **Copy** を使ってください。Sync はコピー先をソースと同じにし、ソースにないファイルをコピー先から削除します。

## ステップ 5 — コピーを実行

1. Dry run のプレビューで **Run** をクリックします。プレビューしたジョブがそのまま実行されます。
2. 下部の **Transfer** タブで、進行状況、速度、ファイル数を確認します。
3. 後で同じコピーを再実行するには(例えば最後の整理の後)、**Save to Jobs** で設定をジョブとして保存し、**Job Manager** から再実行します。再実行では、すでにあって変更のないファイルはスキップされます。

これで、**Transfer** タブで転送が完了し、**Completed at** に完了時刻が表示されます。

<RvCta title="2 つの OneDrive アカウント間でコピー" subtitle="RcloneView で会社と個人の OneDrive を並べて開き、まず Dry run でプレビューしてからフォルダーごとコピー。同期クライアントもローカルのディスク容量も不要です。" bullets={["1 つのウィンドウに 2 つの OneDrive リモート", "Dry run ですべてのファイルを先に確認", "Job Scheduling(PLUS)で毎晩再実行"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## うまくいったか確認する

1. **Home** タブで **Compare** をクリックし、会社のソースフォルダーと `PersonalOneDrive:From-Contoso-Work` を比較します。
2. **Show left-only files** と **Show different files** をオンにします。結果が空なら、すべて届いています。表示されたファイルは **Copy right** でコピーできます。
3. **Job Manager** で、ジョブの横の **History** アイコンをクリックします。実行結果が **Completed** と表示され、合計サイズとファイル数がわかります。

Microsoft はコピーを新しいファイルとして扱うため、「Date created」や「Modified By」などの情報は保持されず、会社のアカウントで共有していたものは個人のアカウントから共有し直す必要があります([Microsoft Support](https://support.microsoft.com/office/7dbda93c-71e6-483f-8914-ad445554cd31))。

## さらに活用する

まだ数週間勤務するなら、保存したジョブを Job Scheduling(PLUS — 14 日間の無料トライアルに含まれます)でスケジュールし、最終出社日まで毎晩新しい個人ファイルを取り込みましょう。ジョブダイアログのステップ 4 で **Simple** モードを設定します。例: **Every day**。[Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)を参照してください。Settings → **Interfaces & Notifications** で **Own SMTP Server**(無料)を使ってメール通知をオンにするか、SMTP サーバーがなければ RcloneView Email Relay(PLUS)を使えば、失敗した夜があっても気づけます。

## うまくいかないとき

| 症状 | 原因 | 対処 |
|---|---|---|
| 会社のリモートを追加するとブラウザーに「Need admin approval」が表示される | テナントがユーザーによるアプリへの同意を許可していない | 管理者の承認が必要です。[管理者承認の解決方法](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)を参照 |
| ブラウザーが間違ったアカウントでサインインする | ブラウザーがすでに会社のアカウントでサインインしている | Microsoft のページで別のアカウントを選ぶか、プライベートウィンドウを使ってから、リモートを追加し直す |
| 一部のファイルが失敗し、Job History にパス長のエラーとともに **Errored** と表示される | 個人の OneDrive での完全パスが OneDrive の許容長を超えている | コピー先フォルダー名を短くする。[OneDrive のパスが長すぎるエラー](https://rcloneview.com/support/blog/fix-onedrive-path-too-long-errors-rcloneview)を参照 |
| 実行が遅くなる、または 429 エラーが報告される | Microsoft が大量のトラフィックを制限している | **Advanced Settings** で **Number of file transfers** を下げる。[OneDrive の 429 スロットリングエラー](https://rcloneview.com/support/blog/fix-onedrive-throttling-429-errors-rcloneview)を参照 |
| 最終出社日の後、会社のリモートが読み込めなくなる | 会社のアカウントが無効になった | こちら側で直す方法はありません。退職前にコピーしてください |

## FAQ

**コピーではなく移動にして、会社に何も残さないようにできますか?** まずコピーし、Folder Compare で確認してください。会社のアカウントからファイルを削除するかどうかは雇用主が決めることなので、削除する前に IT 部門に確認してください。

**代わりに Google Drive や USB ドライブにコピーできますか?** はい。ステップ 4 でそのリモートを追加して(またはローカルフォルダーを選んで)コピー先にすれば、手順は同じです。

## 無料の機能と PLUS が必要な機能

- 2 つの OneDrive リモート、Explorer、ドラッグ&ドロップ: 無料。
- Dry run、フィルター、Job History を含む Copy ジョブ: 無料。
- Folder Compare: 無料。
- 自分の SMTP サーバーによるメール通知: 無料。RcloneView Email Relay: PLUS。
- Job Scheduling: PLUS。

PLUS 機能は 14 日間の無料トライアルに含まれています。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

コピーをジョブとして保存し、ジョブダイアログの残りの機能は [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) で確認しましょう。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料。

**出典:** [Microsoft Support: 個人用 OneDrive にファイルをコピー、転送、インポートする](https://support.microsoft.com/office/7dbda93c-71e6-483f-8914-ad445554cd31)

---

**関連ガイド:**

- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [OneDrive のパスが長すぎるエラーを解決する](https://rcloneview.com/support/blog/fix-onedrive-path-too-long-errors-rcloneview)
- [メール SMTP によるジョブ通知](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
