---
slug: automatically-back-up-a-folder-to-the-cloud-on-windows-rcloneview
title: "Windows のフォルダーをクラウドに自動バックアップする(タスク スケジューラのスクリプト不要) — OneDrive、Google Drive、Backblaze B2"
authors:
  - tayson
description: "RcloneView で Windows のフォルダーを OneDrive、Google Drive、Backblaze B2 に毎日バックアップします。Copy ジョブ 1 つとスケジュール 1 つだけで、バッチファイルもタスク スケジューラも使いません。"
keywords:
  - Windows フォルダー クラウド 自動バックアップ
  - タスク スケジューラなしでフォルダーをクラウドにバックアップ
  - rclone Windows 定期バックアップ GUI
  - Windows 11 フォルダー 自動バックアップ
  - 会社のファイルを OneDrive に毎日バックアップ
  - Windows から Google Drive へのフォルダーバックアップを予約
  - Windows フォルダー Backblaze B2 バックアップ
  - IT 担当者のいない小規模事業者のクラウドバックアップ
  - RcloneView Job Scheduling
tags:
  - RcloneView
  - windows
  - backup
  - automation
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Windows のフォルダーをクラウドに自動バックアップする(タスク スケジューラのスクリプト不要) — OneDrive、Google Drive、Backblaze B2

:::tip[クイックアンサー]

- フォルダーから OneDrive、Google Drive、Backblaze B2 のいずれかへの **Copy** ジョブを 1 つ保存し、ジョブの **Scheduling** ステップで **Every day** に設定します。バッチファイルも、タスク スケジューラの登録も、ターミナルも要りません。
- 5 つのステップです。必要なのは、対象のフォルダー、クラウドのアカウント、そして予定の時刻にスリープしておらず RcloneView が起動している PC です。
- Copy ジョブ、Dry Run、Job History は無料です。毎日のスケジュールは Job Scheduling (PLUS) です。

:::

会社の請求書、契約書、スプレッドシートが Windows PC の 1 つのフォルダーに入っていて、IT を担当する人はいません。よくある助言は、rclone を呼び出すバッチファイルを作り、タスク スケジューラに登録して起動するというものです。スクリプトの変更が必要になるか、昨夜のバックアップは動いたのかと誰かに聞かれるまでは、それで動きます。

<!-- truncate -->

## 始める前に

- フォルダーのある PC に **RcloneView 1.7 以降**。
- **保護するフォルダー**。例: `D:\Office`。
- **クラウドの保存先を 1 つ:**

| 保存先 | 用意するもの |
|---|---|
| OneDrive | Microsoft アカウントのサインイン情報。職場アカウントでは、管理者によるアプリの承認が必要な場合があります |
| Google Drive | Google アカウントのサインイン情報。毎日実行するジョブでは、[独自の client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) を使うと、rclone の共有 ID で起きる速度低下や 403 エラーを避けられます |
| Backblaze B2 | バケット、**Application Key ID**、**Application Key** |

- **PC の電源が入っている時間帯。** RcloneView は Windows サービスではなくデスクトップアプリなので、バックアップの時刻に起動している必要があります。全員が 6 時に電源を切るなら、午前 2 時より昼休みのほうが適しています。

## 手順 1 — クラウドを接続する

1. **Remote** タブで **+ New Remote** をクリックします。
2. プロバイダーを選びます。
   - **OneDrive または Google Drive:** `OfficeCloud` などの **Remote name** を入力し、**Add Remote** をクリックします。開いたブラウザーのページでサインインします。
   - **Backblaze B2:** **Search Provider** に `b2` と入力して **Backblaze B2** を選び、Key ID を **account** に、Application Key を **key** に貼り付けます。**Add Remote** をクリックします。

新しいリモートが Explorer ペインに開くはずです。それぞれの画面はガイドにあります: [ブラウザーログイン](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)、[Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)。

## 手順 2 — Copy ジョブを作成する

**Sync** ではなく **Copy** を選びます。Sync は保存先を元のフォルダーと同一にするため、会社で誤って削除したファイルは、次の実行でクラウドのフォルダーからも消えます。[rclone の copy](https://rclone.org/commands/rclone_copy/) は保存先のファイルを削除しません。

1. 左のペインで、バックアップするフォルダーを開きます。右のペインで、クラウドを開き、バックアップを入れるフォルダーに移動します。例: `OfficeCloud:Backup/Office`。B2 のリモートでは、最初の階層のフォルダーがバケットです。
2. **Home** タブで **Copy** をクリックします。
3. **Configure Storage** で、Windows のフォルダーがコピー元、クラウドのフォルダーがコピー先になっていることを確認します。
4. `office-daily` などの **Job Name** を入力します。使えるのは英字、数字、`-`、`_` だけです。
5. **Next** をクリックします。**Advanced Settings** は既定値のままにします。
6. **Filtering Settings** で、アップロードしたくないものを追加します。たとえばカスタムルール `.tmp` は一時ファイルをスキップします。
7. **Save to Jobs** をクリックします。

**Home** タブの **Job Manager** に `office-daily` が表示され、**Upcoming Schedule** が **Unscheduled** になっているはずです。

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-01.png" alt="Windows 版 RcloneView の Jobs ウィンドウ。Sync ジョブと Copy ジョブが、Job Type、Details、Upcoming Schedule(どちらも Unscheduled)、Last execution、Created At、History の列とともに並び、Add Job、Edit Job、Dry run、Run のボタンがある" class="img-large img-center" />

スクリーンショットのジョブは Google Drive から始まっています。あなたのジョブでは、矢印の左に Windows のフォルダーが表示されます。

## 手順 3 — プレビューしてから、手動で 1 回実行する

スケジュールは、間違いも含めてジョブの動作をそのまま繰り返します。見ているうちに 1 回実行してください。

1. **Job Manager** で `office-daily` を選び、**Dry run** をクリックします。
2. コピーされるファイルの一覧を確認します。空だったり違うファイルが並んでいたりする場合は、**Edit Job** をクリックしてフォルダーを直します。
3. プレビューの **Run** をクリックして、同じジョブを開始します。

ウィンドウ下部の **Transfer** タブで、ファイルが転送されていくのが見えるはずです。初回はフォルダー全体をアップロードするので、大きなフォルダーなら半日ほど見ておいてください。2 回目以降は、クラウドにすでに同じものがあるファイルをスキップします。

## 手順 4 — 毎日のスケジュールを設定する

これが Job Scheduling (PLUS — 14 日間の無料トライアルに含まれます)で、タスク スケジューラの登録の代わりになります。

1. **Job Manager** でジョブを選び、**Edit Job** をクリックして **Scheduling** に進みます。
2. **Enable schedule** にチェックを入れ、**Simple** を選んだままにします。
3. **Repeat** を **Every day** にし、**At** の横で時刻を選びます。例: `12:30`。
4. **Simulate** をクリックします。カレンダーと次の 10 回分の実行時刻が表示されます。
5. **Save** をクリックします。

<img src="/support/images/en/captures/windows/schedule-simple-win-dark-01.png" alt="Windows 版 RcloneView の Edit Job ウィンドウの Scheduling ステップ。Enable schedule にチェック、Simple を選択、Repeat は Every day の 02:00、Simulate ボタン、3 か月分のカレンダーと最初の 10 回の実行時刻が表示されている" class="img-large img-center" />

**Upcoming Schedule** に次回の実行時刻が表示されるはずです。平日だけにするには、**Advanced** に切り替えて、Minute に `30`、Hour に `12`、Day of Week に `1-5` を入力します(0 が日曜日)。各項目の説明は[ジョブスケジュールのガイド](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)にあります。

## 手順 5 — RcloneView を起動したままにする

スクリプトなら Windows が面倒を見てくれますが、ここでは自分で 1 回だけ設定する必要がある部分です。

1. **Settings** タブを開き、**General settings** をクリックして **Launch at login** をオンにします。これで、誰かが Windows にサインインすると RcloneView が起動します。
2. **Start minimized** をオンにします。デスクトップに開く代わりに、システムトレイに常駐します。
3. Windows 11 で **Start** > **Settings** > **System** > **Power & battery** > **Screen, sleep, & hibernate timeouts** に進み、**Make my device sleep after** の時間を延ばして、バックアップの時刻に PC がスリープしていないようにします([Microsoft の電源設定ページ](https://support.microsoft.com/en-us/windows/power-settings-in-windows-11-0d6a2b6b-2e87-4611-9980-ac9ea2175734)、2026 年 12 月時点)。

次回のサインイン後、トレイに RcloneView のアイコンが表示されるはずです。スケジュールしたジョブは RcloneView のメインウィンドウからのみ実行されるため、同じ設定ページの **Quit on close** を確認してください。オンの場合、そのウィンドウを閉じるとアプリが終了し、スケジュールも止まります。

## うまくいったことを確認する

最初の予定時刻を過ぎたら:

1. **Job Manager** を開き、ジョブの行にある **History** アイコンをクリックします。
2. いちばん新しい行を見ます。**Execution Type** が **Scheduled**、**Status** が完了(completed)になっているはずです。
3. **Files** と **Total Size** を、その日に変更した内容と比べます。誰も編集していなければ、0 ファイルで正常です。

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-02.png" alt="Windows 版 RcloneView のジョブ履歴ウィンドウ。completed と表示された Manual の実行が 1 件、0 B、0 ファイル、Today、Yesterday、Last week、Last month のフィルターがある" class="img-large img-center" />

スクリーンショットは手動実行ですが、スケジュール実行も同じ表に表示されます。この一覧は、スクリプトが書き出すログファイルの代わりにもなります。誰かに聞かれたら、**Yesterday** や **Last week** で絞り込めます。

次に、復元を試します。クラウドのフォルダーを開き、文書を 1 つ右クリックして **Download** を選び、そのコピーを開きます。

<RvCta title="毎日のバックアップを 1 つ、スクリプトの保守は不要" subtitle="RcloneView は、会社のバックアップのフォルダー、保存先、スケジュール、実行履歴を 1 つのジョブにまとめます。" bullets={["Dry Run でアップロード前にファイルを確認", "Job Scheduling (PLUS) で毎日実行", "Job History がすべての実行を記録"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## さらに活用する

- **昨日の版を残す。** Copy ジョブは、変更されたファイルをクラウド上で上書きします。**Advanced Settings** で **Keep old versions** (PLUS) をオンにすると、置き換えられるファイルは日時付きのバックアップフォルダーに移動します。バックアップフォルダーは保存先の外に指定してください。
- **実行のたびにメールを受け取る。** 自分の SMTP サーバーを使うメールは無料です。RcloneView Email Relay (PLUS) なら SMTP の情報は不要です。[ジョブのメール通知](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)をご覧ください。
- **2 つ目のクラウドを追加する。** **Configure Storage** の **Add Destination** で、同じフォルダーを 2 か所に無料で送れます。

## うまくいかないとき

| 症状 | 原因 | 対処法 |
|---|---|---|
| 履歴に **Scheduled** の行がない | PC の電源が切れていたかスリープしていた、誰もサインインしていなかった、または RcloneView が閉じていた | 手順 5 をやり直すか、実行を勤務時間内に移します。ほかの確認項目は[スケジュール同期が実行されないときの対処法](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview)にあります |
| "can't copy - source file is being updated" | アップロード中にファイルが変更された。rclone は意図的にそのファイルを中止します([rclone のドキュメント](https://rclone.org/local/)) | そのファイルに書き込んでいるプログラムを閉じるか、もっと静かな時間帯に実行します |
| OneDrive の追加時に "Need admin approval" | 会社の Microsoft 365 の設定が新しいアプリをブロックしている | 管理者に依頼します。[2 つの解決方法](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)をご覧ください |
| "Google Drive daily upload limit reached" | 初回のアップロードが、1 日約 750 GB という Google の上限に達した([rclone のドキュメント](https://rclone.org/drive/)、2026 年 12 月時点) | 翌日にもう一度ジョブを実行します。コピー済みのファイルはスキップされます |

## FAQ

**5 分ごとに実行できますか?** はい、**Simple** には **Every X minutes** もあります。スクリプトの場合は、最初の実行が終わらないうちに次のコピーが始まらないようにする仕組みが必要です。ここでは、履歴の **Time Spent** を確認し、それより十分に長い間隔を選んでください。オフィス文書なら、たいてい 1 時間ごとで足ります。

**誰も Windows にサインインしていなくても実行されますか?** いいえ。RcloneView はデスクトップアプリなので、サインイン済みのセッションが必要です。夜間に PC が再起動した場合は、誰かがサインインして **Launch at login** がアプリを起動した時点でスケジュールが再開します。

**すでに rclone のスクリプトがあります。最初からやり直しですか?** いいえ。RcloneView は rclone をベースにしています。スクリプトのコピー元とコピー先をジョブとして作り直し、**Dry run** で結果を比べてから、両方が重ならないように古いタスク スケジューラの登録を無効にします。

## 無料の機能と PLUS が必要な機能

- クラウドへの接続、Copy ジョブ、Dry Run: 無料
- Job History と、自分の SMTP サーバーを使うメール: 無料
- Job Scheduling: PLUS
- Keep old versions と RcloneView Email Relay: PLUS

PLUS の機能は 14 日間の無料トライアルに含まれます。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

最初の 1 か月は、週に 1 回履歴を確認してください。問題なく完了し続けるようになったら、社内にもコピーを 1 つ追加しましょう。[NAS とクラウド 1 つで行う 3-2-1 バックアップ](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)で、全体の組み合わせ方がわかります。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料です。

**出典:** [rclone copy](https://rclone.org/commands/rclone_copy/) · [rclone: ローカルファイルシステム](https://rclone.org/local/) · [rclone: Google Drive](https://rclone.org/drive/) · [Microsoft: Windows 11 の電源設定](https://support.microsoft.com/en-us/windows/power-settings-in-windows-11-0d6a2b6b-2e87-4611-9980-ac9ea2175734)

---

**関連ガイド:**

- [ジョブのスケジュールと自動実行](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [ジョブの実行と管理](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [自分の SMTP サーバーでジョブのメール通知を受け取る](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [自宅での 3-2-1 バックアップ: NAS とクラウド 1 つ](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
