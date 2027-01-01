---
slug: upload-drone-footage-on-hotel-wifi-job-retries-rcloneview
title: "ホテルの Wi-Fi でドローンや GoPro の映像をアップロードしますか？ジョブに自動で再試行させましょう"
authors:
  - robin
description: "ホテルの Wi-Fi でドローンや GoPro の映像を、切断後に自動で再試行する RcloneView の Copy ジョブでアップロードします。再試行回数、待ち時間、2 つ目のクラウドを設定します。"
keywords:
  - ホテルの Wi-Fi でドローンや GoPro の映像をアップロード
  - ドローン映像を Google Drive にアップロード
  - 旅行中に GoPro 動画をクラウドにアップロード
  - ホテルの Wi-Fi でアップロードが失敗し続ける
  - 失敗したクラウドアップロードを自動で再試行
  - rclone retries-sleep GUI
  - SD カードを SSD とクラウドにバックアップ
  - 旅行動画のバックアップワークフロー
  - 映像を Google Drive と OneDrive にコピー
  - RcloneView ジョブの再試行
tags:
  - RcloneView
  - feature
  - video-production
  - google-drive
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# ホテルの Wi-Fi でドローンや GoPro の映像をアップロードしますか？ジョブに自動で再試行させましょう

:::tip[クイックアンサー]

- ファイルをドラッグする代わりに、保存済みの Copy ジョブでアップロードします。RcloneView 1.7 以降では、失敗したジョブが自動で再実行され、コピー済みのクリップをスキップして残りを送ります。
- ターミナル不要の 5 ステップ：カードを SSD へコピー、クラウドを接続、Copy ジョブを作成、再試行回数と間隔を設定、実行。ポータブル SSD とクラウドのログイン情報を用意してください。
- Copy ジョブ、再試行、2 つ目のクラウドの宛先、Dry Run、Job History は無料です。決まった時刻にアップロードを始めるには Job Scheduling（PLUS）が必要です。

:::

一日の飛行を終えて戻ってきました。手元にはいっぱいになったカードとノートパソコン、そして建物が混み合うたびに切れる回線があります。アップロードを始めて眠り、目を覚ますと、ジョブは 1 時間で失敗していました。しかも明日の撮影には、そのカードを空にしておく必要があります。

<!-- truncate -->

## 新しくなったこと

バージョン 1.7 から、Windows、macOS、Linux の RcloneView は、失敗した Sync または Copy ジョブを自動で再実行します。設定名は **Retry the entire operation if it fails this many times** で、一度も触らなくても既定値の 3 で適用されます。ジョブが次の試行を待つ間は `Retrying in {n}s` と表示されます。

この項目は以前のバージョンにもありましたが何も動作しなかったため、先に更新してください。再試行は双方向同期には適用されません。

各試行では、完全に届いたクリップをスキップします。途中で切れたクリップは、止まった位置からではなく最初から送り直されます。

## 始める前に

- ノートパソコンに **RcloneView 1.7 以降**。
- 一日分の映像が入る空きのある **ポータブル SSD** と、カードリーダー。
- 十分な空き容量のある **Google Drive または OneDrive のアカウント**。できれば旅行前に接続しておきましょう。
- **電源とスリープの解除。** スリープ中のノートパソコンは何もアップロードしません。電源につなぎ、夜の間は自動スリープをオフにしてください。

ステップ 1 の確認が終わるまで、どのカードもフォーマットしないでください。

## ステップ 1 — カードを SSD にコピーして確認する

1. カードを挿し、SSD を接続します。RcloneView の左ペインで、カードの映像フォルダを開きます。
2. 右ペインで SSD を開き、その日のフォルダを作成します。例：`Footage/2027-01-01-coast`。
3. 左でクリップを選択し、右クリックして **Copy** を選び、右ペインで右クリックして **Paste** を選びます。ドラッグはしないでください。カードと SSD はどちらもローカルディスクに属しており、同じストレージ内のドラッグではファイルがカードから移動してしまいます。
4. **Transfer** タブでコピーの完了が表示されたら、**Home** タブの **Compare** をクリックします。**Use hashes for comparison** オプションは、サイズの代わりに内容を確認します。
5. **Show left-only files** と **Show different files** をオンにします。

リストにファイルが 1 つも表示されないはずです。これは、カードのすべてのクリップが SSD にあるという意味です。Mac で SSD が表示されない場合は、`/Volumes` に移動してください（[ガイド](https://rcloneview.com/support/howto/FAQ/set-external-ssd-as-destination-macos)）。

## ステップ 2 — Google Drive または OneDrive を接続する

1. **Remote** タブで **New Remote** をクリックし、**Google Drive** または **Microsoft OneDrive** を選択します。
2. `TripDrive` などの名前を入力して保存します。
3. ブラウザで開くページでサインインし、アクセスを許可します。

エクスプローラーのペインにクラウドのフォルダが表示されるはずです。詳しくは [自動ログインガイド](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) をご覧ください。

Google Drive では、リモートに独自のクライアント ID がない場合、RcloneView が通知を表示します。rclone の共有 ID は遅くなったり 403 エラーを返したりすることがあるためです。旅行前に [自分のものを作成](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) しておきましょう。

## ステップ 3 — Copy ジョブを作成する

**Sync** ではなく **Copy** を選びます。Sync は宛先をソースに一致させるため、次の旅行に向けて SSD を空にすると、Sync はクラウドからも同じクリップを削除します。Copy は追加と更新だけを行います。

1. 左に SSD の `Footage` フォルダ、右に今回の旅行用のクラウドフォルダを開きます。これで、同じジョブが明日の映像も取り込みます。
2. **Home** タブで **Copy** をクリックします。
3. **Configure Storage** で **Source** と **Destination** を確認します。
4. 任意：**Add Destination** をクリックし、2 つ目のクラウドのフォルダを選びます。これは無料ですが、すべてのクリップがクラウドごとに 1 回ずつアップロードされます。回線が弱い場合は、まず 1 つのクラウドを終わらせ、もう 1 つは自宅で追加しましょう。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Windows 版 RcloneView の Sync ダイアログ、ステップ 1 の Configure Storage。Source と Destination の行、フォルダボタン、Add Destination ボタン" class="img-large img-center" />

スクリーンショットは、2 つのクラウドフォルダを指定した Sync ダイアログです。あなたの Copy ジョブでは、**Source** は SSD のフォルダになります。

## ステップ 4 — 再試行回数と待ち時間を設定する

1. **Next** をクリックして **Advanced Settings** を開き、**Error control** まで下にスクロールします。
2. Wi-Fi が不安定な夜なら、**Retry the entire operation if it fails this many times** に `10` を入力します。空欄の場合は rclone の既定値 3 が使われます。
3. **Custom Flags** に、試行の間の待ち時間を追加します：

```
--retries-sleep 2m
```

4. 同じページの上のほうで、**Number of file transfers** を `1` または `2` に下げます。切断時に転送中のクリップが少なくなり、最初からやり直すクリップも減ります。
5. **Save to Jobs** をクリックし、ジョブに名前を付けます。例：`trip-upload`（英字、数字、`-`、`_` のみ）。

<img src="/support/images/en/captures/macos/job-retries-mac-dark-01.png" alt="macOS 版 RcloneView の Advanced Settings を Error control までスクロールした画面。Retry the entire operation if it fails this many times の欄に rclone の既定値 3 が表示され、その下に Custom Flags 欄がある" class="img-large img-center" />

既定では、rclone は試行の間に間隔を置きません（[rclone ドキュメント](https://rclone.org/docs/#retries-int)、2027 年 1 月時点）。そのため、短い切断でも一度にすべての試行を使い切ってしまうことがあります。2 分あれば、接続が戻る時間ができます。

**Job Manager** に `trip-upload` が表示されるはずです。その他の項目は [同期ジョブの作成](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) で説明しています。

## ステップ 5 — プレビューし、実行して、そのままにする

1. **Job Manager** でジョブを選択し、**Dry run** をクリックします。プレビューにはコピーされるクリップが一覧表示されるので、フォルダの間違いに翌朝ではなく今気づけます。
2. プレビューで **Run** をクリックします。
3. 下部の **Transfer** タブを開き、最初のクリップが転送されていることを確認します。

進捗、ファイル数、サイズが表示されるはずです。試行が失敗すると `Retrying in {n}s` と表示されます。そのままにしておいてください。横の ✕ を押すと、実行全体がキャンセルされます。

## うまくいったか確認する

1. 朝になったら **Job Manager** を開き、ジョブの横にある **History** アイコンをクリックします。**Status** が **Completed** になっているはずです。
2. その実行の詳細を開きます。**Changed Items** に、各クリップが **Transferred** または **Failed** として一覧表示されます。
3. ステータスが **Errored** の場合は、ジョブをもう一度実行します。すでにクラウドにあるクリップはスキップされます。
4. 最後の確認として、SSD のフォルダとクラウドのフォルダを並べて開き、**Compare** をクリックします。左側だけのファイルや異なるファイルがなければ、アップロードは完了です。

これでその日の映像は SSD とクラウドの両方にあり、カードをフォーマットできます。

<RvCta title="失敗したアップロードに自動で再試行させる" subtitle="RcloneView は Wi-Fi の切断で失敗した Copy ジョブを再実行し、届いているクリップをスキップします。" bullets={["ジョブの再試行は 1.7 以降で動作", "1 つの Copy ジョブで 2 つのクラウドへ", "夜間アップロードには Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## さらに進める

- **ネットワークが空いている時間に始める。** Job Scheduling（PLUS — 14 日間の無料トライアルに含まれます）では、**Edit Job** をクリックして **Scheduling** ステップに進み、**Enable schedule** をオンにし、**Simple** と **Every day** を選んで空いている時刻を指定します。その時刻に RcloneView が起動している必要があります。[スケジュールのガイド](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution) をご覧ください。
- **結果をスマホで受け取る。** Remote Control（PLUS）は、ジョブの状態メッセージを Telegram、Slack、Discord に送ります。[Telegram のガイド](https://rcloneview.com/support/tutorials/telegram-remote-control) をご覧ください。

## 失敗したとき

| 症状 | 原因 | 対処 |
|---|---|---|
| どの試行も数分以内に失敗する | Wi-Fi が Web ページでの再サインインを求めている | ブラウザを開いてサインインし、ジョブをもう一度実行する |
| 再試行を設定したのにジョブが **Errored** で終わる | 切断が、すべての試行と待ち時間の合計より長く続いた | 再試行回数または `--retries-sleep` を増やして、もう一度実行する |
| 同じ大きなクリップが毎回最初からやり直しになる | そのファイルを送り切れるほど接続が続かない | **Number of file transfers** を `1` にするか、そのクリップはより良い回線まで待つ |
| 「Google Drive daily upload limit reached」 | Google が許可するアップロードは 1 ユーザーあたり 24 時間で 750 GB まで（[Google](https://support.google.com/a/answer/172541)、2027 年 1 月時点） | RcloneView がジョブを停止します。[上限がリセットされた後](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview) にもう一度実行する |

## FAQ

**クリップが SSD に入ったら、カードをフォーマットしてもいいですか？** できますが、アップロードが終わるまでは SSD が唯一のコピーになります。予備のカードがあれば翌日は新しいものを使い、ジョブが **Completed** と表示されるまで、いっぱいになったカードを残しておきましょう。

## 無料の機能と PLUS が必要な機能

- Copy ジョブ、ジョブの再試行、カスタムフラグ：無料
- 同じジョブでの 2 つ目の宛先（1:N）：無料
- Dry Run、Job History、Folder Compare：無料
- Job Scheduling：PLUS
- Remote Control（Telegram、Slack、Discord）：PLUS

PLUS 機能は 14 日間の無料トライアルに含まれます。[料金](https://rcloneview.com/src/pricing.html) をご覧ください。

## 次のステップ

映像がクラウドに入ったら、もう一度ダウンロードすることなく [編集者の Google Drive に送る](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview) ことができます。

スマホに取り込んだクリップには、RcloneView Mobile があります。無料で 68 のクラウドを閲覧・転送でき、PLUS でストリーミング、同期、写真のバックアップ、空き容量の確保が加わります。[できること](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud) を読むか、[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) から入手してください。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料。

**出典：** [rclone ドキュメント：retries](https://rclone.org/docs/#retries-int) · [Google Workspace 管理者ヘルプ：ストレージとアップロードの上限](https://support.google.com/a/answer/172541)

---

**関連ガイド：**

- [同期ジョブの作成](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [ジョブの実行と管理](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [先にダウンロードせずに動画編集者の Google Drive へ素材映像を送る](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)
- [YouTubeチャンネルの撮影素材を毎晩Backblaze B2またはWasabiにバックアップする](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [GoPro サブスクリプションの代わりに：スマホにあるクリップを自分のクラウドにバックアップ](https://rcloneview.com/support/blog/gopro-subscription-alternative-back-up-clips-from-phone-to-your-cloud-rcloneview)

<CloudSupportGrid />
