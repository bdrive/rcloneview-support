---
slug: google-drive-daily-upload-limit-reached-750gb-rcloneview
title: "Google Drive の \"User rate limit exceeded\" が 750 GB 後に出る理由：1 日のアップロード上限の解説 — そしてアップロードを完了させる方法"
authors:
  - tayson
description: "750 GB 後に Google Drive で出る \"User rate limit exceeded\" は 1 日のアップロード上限です。RcloneView が大容量の RAW アップロードを停止・再開・スケジュールする方法を解説します。"
keywords:
  - 'Google Drive "User rate limit exceeded" 750 GB 後：1 日のアップロード上限の解説'
  - Google Drive 750 GB 1 日のアップロード上限
  - '"User rate limit exceeded" rclone Google Drive'
  - userRateLimitExceeded 403 Google Drive アップロード
  - Google Drive 1 日のアップロード上限に到達
  - rclone 1 日 750GB 上限
  - 大容量の写真ライブラリを Google Drive にアップロード
  - 翌日に Google Drive アップロードを再開 rclone
  - RcloneView で Google Drive バックアップをスケジュール
  - RAW ファイルを Google Drive にバックアップ
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - photography
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google Drive の "User rate limit exceeded" が 750 GB 後に出る理由：1 日のアップロード上限の解説 — そしてアップロードを完了させる方法

:::tip[クイックアンサー]

- 1 日に約 750 GB をアップロードした後にエラーが出始めたなら、Google Drive の 1 日のアップロード上限に達しています。上限を引き上げる方法はありません。上限がリセットされるまで（24 時間以内）待ち、同じジョブをもう一度実行してください。コピー済みのファイルはスキップされます。
- RcloneView 1.7 以降は、何日も再試行し続ける代わりに「Google Drive daily upload limit reached」でジョブを停止します。再実行はワンクリック、大きなライブラリを数日に分けるならスケジュールを使います。ターミナルは不要です。
- 上限の処理、ジョブの再試行、Dry Run、Job History は無料です。毎晩ジョブを実行するには Job Scheduling（PLUS）が必要で、14 日間の無料トライアルに含まれます。

:::

ウェディングシーズンを RAW で撮影し、オリジナルは NAS にあり、Google Drive に 2 つ目のコピーを置きたい。2 TB の最初のアップロードは何時間も順調に進みますが、やがてすべてのファイルが `User rate limit exceeded` で失敗し、進捗バーはほとんど動かなくなります。何も変えていないし、ファイルにも問題はありません。Google には 1 日の上限があり、そこに達しただけです。

<!-- truncate -->

## "User rate limit exceeded" の意味

Google は 2 つの異なる状況で `Error 403: User rate limit exceeded`（reason `userRateLimitExceeded`）を返し、どちらかによって対処法が変わります。

1. **1 日のアップロード上限。** Google の管理者ヘルプによると、各ユーザーは「24 時間以内に 750 GB をドライブにアップロードおよびコピーでき」、上限に達したユーザーは「上限がリセットされるまでファイルをアップロードまたはコピーできず」、「上限を超えた最初のファイルのみアップロードが完了します」（[Google Workspace 管理者ヘルプ：ストレージとアップロードの上限](https://support.google.com/a/answer/172541)、2026 年 12 月時点）。rclone の Drive ドキュメントも 1 日 750 GiB の上限を説明しています（[rclone: Google Drive](https://rclone.org/drive/)）。
2. **API リクエストが多すぎる。** rclone の共有クライアント ID を使うリモートは、リクエスト割り当てを多くの rclone ユーザーと共有するため、量に関係なくレート制限にかかることがあります。

この検索の元になった [rclone フォーラムのスレッド](https://forum.rclone.org/t/error-googleapi-error-403-user-rate-limit-exceeded-userratelimitexceeded/41956)では、あるユーザーのコピーがまさにこのメッセージで止まり、rclone の速度を落としても転送速度はゼロのままでした。経験豊富なフォーラムメンバーが 1 日 750 GB のアップロード割り当てを指摘し、Google は依頼しても上限を引き上げないので、リセットを待つしかないと付け加えました。

1.7 より前は、上限に達したジョブが上限後も長時間再試行を続けることがありました。バージョン 1.7 以降、RcloneView は Google の 1 日の上限を認識してジョブを停止し、**Google Drive daily upload limit reached** ダイアログを表示します。このダイアログは、後でジョブを再実行するとコピー済みのファイルがスキップされることを説明します。

## 原因と対処

| 原因 | 確認方法 | 対処 |
|---|---|---|
| 1 日 750 GB のアップロード上限に到達 | 大量のアップロード後にエラーが始まった、過去 24 時間の転送合計が約 750 GB、RcloneView に **Google Drive daily upload limit reached** が表示される | 最大 24 時間待ってから同じジョブを再実行（ステップ 1–3）。大きなライブラリは 1 日 1 回実行（ステップ 4） |
| rclone の共有クライアント ID での API レート制限 | 少量でも早い段階でエラーが出る、**Edit Remote** に rclone の共有クライアント ID に関する注意が表示される | 自分のクライアント ID を作成して（[ガイド](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)）ジョブを再実行 |
| 同じ Google アカウントが別の場所からもアップロード中 | 別の PC、Drive for desktop、スマホのバックアップが同じ日に同じアカウントへアップロード | 750 GB はユーザー単位なので、他のアップロードを止めるか 1 日の計画に含める |
| 今日の残り上限より大きい単一ファイル | キューにとても大きな動画やアーカイブファイルが 1 つある | 上限を超えた最初のファイルだけが完了する。ジョブを停止させれば、次の実行で残りのファイルが続行される |

## ステップごとの対処

以下の手順は、RAW ファイルの入った NAS フォルダーを Google Drive にコピーする写真家のジョブを例にしています。画面のラベルは [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) ガイドに従っています。

### ステップ 1 — 停止メッセージを読み、時刻を記録する

1. ジョブが止まったらダイアログを読みます。**Google Drive daily upload limit reached** は表の原因 1 であることを示します。
2. 時刻を記録します。上限は 24 時間以内にリセットされるので、次の実行は明日の同じ時刻以降に計画します。
3. すぐにジョブを再開しないでください。閉じた上限に何度試してもデータは移動しません。

これでジョブは停止し、ここまでにアップロードされたファイルはすでに Google Drive にあるはずです。

### ステップ 2 — ジョブの再試行設定を確認する

1.7 以降、再試行設定は失敗した Sync または Copy ジョブを実際に再実行します。短いネットワークエラーには役立ちますが 1 日の上限には効かないので、デフォルトのままにしてください。

1. **Home** タブで **Job Manager** を開き、ジョブを選択して **Edit Job** をクリックします。
2. **Next** をクリックして **Advanced Settings** に進み、**Error control** までスクロールします。
3. **Retry the entire operation if it fails this many times** を空欄にすると rclone のデフォルト 3 が使われます。数値を入力することもできます。
4. **Save** をクリックします。

スクリーンショットのように、再試行フィールドが空欄で rclone のデフォルト 3 がグレーで表示されているはずです。

<img src="/support/images/en/captures/macos/job-retries-mac-dark-01.png" alt="macOS の RcloneView Sync ダイアログの Advanced Settings ステップ。Detect renamed files と Keep old versions がオフで、Error control の Retry the entire operation if it fails this many times フィールドが空欄、rclone のデフォルト 3 が表示されている" class="img-large img-center" />

### ステップ 3 — 上限がリセットされたらジョブを再実行する

1. 翌日、**Job Manager** を開いて同じジョブを選択し、**Dry run** をクリックします。
2. プレビューを確認します。すでに Google Drive に届いたファイルはコピー対象に表示されず、残りだけが表示されます。
3. プレビューで **Run** をクリックすると、プレビューしたジョブがそのまま開始されます。

**Transfer** タブで、前回停止したところから転送が再開されるのが見えるはずです。2 TB のライブラリなら、1 日 1 回で 3〜4 回の実行になります。

### ステップ 4 — スケジュールで大きなライブラリを数日に分ける

数テラバイトのアーカイブなら、RcloneView に毎晩ジョブを開始させましょう。

1. **Job Manager** でジョブを選択して **Edit Job** をクリックし、**Scheduling** ステップに進みます。Job Scheduling（PLUS — 14 日間の無料トライアルに含まれます）は保存済みジョブを時間割どおりに実行します。
2. **Enable schedule** をオンにして **Simple** を選びます。
3. **Every day** と、誰もアップロード帯域を必要としない時刻（例：02:00）を選びます。
4. **Simulate** をクリックして次回の実行時刻を確認し、**Save** をクリックします。

スクリーンショットのように、次回の実行予定を示すカレンダーが表示されるはずです（別のジョブ Summer Photos Backup で撮影）。

<img src="/support/images/en/captures/macos/schedule-simple-mac-dark-01.png" alt="macOS の RcloneView Edit Job の Scheduling ステップ。Enable schedule がオン、Simple モードで Every day 02:00 に設定、Simulate の結果として 3 か月のカレンダーと次の 10 回の実行時刻が表示されている" class="img-large img-center" />

毎晩の実行は上限に達するか完了するまでアップロードし、翌晩に続きを行います。スケジュールされたジョブを実行するには RcloneView が起動している必要があり、メインウィンドウから実行されます。[Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution) を参照してください。

PLUS がない場合は、代わりにライブラリを分割しましょう。年フォルダー（2023、2024、2025）ごとに保存済みジョブを 1 つずつ作り、それぞれ 750 GB 未満にして、1 日 1 つずつ手動で実行します。

<RvCta title="数日にわたる Google Drive アップロードを完了する" subtitle="RcloneView は何日も再試行する代わりに Google の 1 日のアップロード上限で停止し、次の実行ではコピー済みのファイルをスキップします。" bullets={["1 日の上限ダイアログで停止", "Dry Run で残りを確認", "Job Scheduling（PLUS）で毎晩実行"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 解決したことを確認する

1. **Job Manager** を開き、ジョブの横にある履歴アイコンをクリックします。
2. Job History で最新の実行を確認します。詳細には Action が **Transferred** の **Changed Items** が一覧表示されます。
3. コピーするものが残っていなければ、ジョブの **Dry run** に転送対象のファイルは表示されません。これで RAW アーカイブは NAS と Google Drive の 2 か所にあります。

## 次回に備える

- **最初のアップロードを計画する。** ライブラリのサイズを約 700 GB で割って必要な日数を見積もり、2 つ目のコピーがいつ完成するかをクライアントやチームに伝えましょう。
- **自分のクライアント ID を使う。** 表の原因 2 を取り除けます。[Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) に従ってください。
- **実行の終了を通知で受け取る。** 自分の SMTP サーバーを使う Email Notifications は無料です。SMTP サーバーがなければ RcloneView Email Relay（PLUS）が送信します。スケジュール実行のメールには Job Scheduling が必要です。
- **1 日の変更量を小さく保つ。** 最初のアップロード後、毎晩の実行は新しい撮影分だけをコピーします。

## それでも解決しない場合

少量でもエラーが出る、またはジョブが 1 日の上限ダイアログで停止しない場合は、ログを収集してください。

1. Settings → **Embedded Rclone** を開き、**Enable rclone Logging** をオンにします。
2. **Log level** を DEBUG に設定します。
3. **Restart Embedded Rclone** をクリックします。
4. エラーが出るまでジョブを再実行します。
5. **Open log folder** をクリックし、ファイルを rcloneview@bdrive.com に送るか、機密情報を除いて [RcloneView フォーラム](https://forum.rcloneview.com)に投稿してください。

## FAQ

**Google に 750 GB の上限を引き上げてもらえますか？** いいえ。フォーラムのスレッドでは、Google は依頼しても変更せず、上限は単にリセットされるという回答でした。

**Google Drive からのダウンロードもカウントされますか？** 750 GB の上限はドライブへのアップロードとコピーに対するものです。NAS へのダウンロードは逆方向で、この上限には含まれません。

## 無料の機能と PLUS が必要な機能

- Google Drive の 1 日のアップロード上限で停止し、次の実行でコピー済みファイルをスキップ：無料。
- **Retry the entire operation if it fails this many times**、Dry Run、Job History：無料。
- 自分の SMTP サーバーを使う Email Notifications：無料。RcloneView Email Relay：PLUS。
- Job Scheduling（毎晩の実行）：PLUS。

PLUS 機能は 14 日間の無料トライアルに含まれます。[価格](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

ジョブを毎晩実行するように設定し、アーカイブを順に処理させましょう。[Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution) では、スケジュールのオプションとスケジュール実行の確認方法を説明しています。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料。

スマホでも撮影するなら、RcloneView Mobile は 68 のクラウドを無料で閲覧・転送でき、PLUS ではストリーミング、同期、写真バックアップ、空き容量の確保が加わります：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)。[RcloneView Mobile でスマホを自分のクラウドにバックアップする方法](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)をお読みください。

**出典：** [Google Workspace 管理者ヘルプ：ストレージとアップロードの上限](https://support.google.com/a/answer/172541) · [rclone: Google Drive](https://rclone.org/drive/) · [rclone フォーラム：Error 403 User rate limit exceeded](https://forum.rclone.org/t/error-googleapi-error-403-user-rate-limit-exceeded-userratelimitexceeded/41956)

---

**関連ガイド：**

- [Sync ジョブを作成する](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [ジョブのスケジュールと自動実行](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [rclone で Google Drive が遅い、または 403 が出る？原因はおそらくクライアント ID です](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview)
- [自宅での 3-2-1 バックアップ：NAS とクラウド 1 つをデスクトップから設定](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [メール SMTP ジョブ通知 — 同期の状態を把握する](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
