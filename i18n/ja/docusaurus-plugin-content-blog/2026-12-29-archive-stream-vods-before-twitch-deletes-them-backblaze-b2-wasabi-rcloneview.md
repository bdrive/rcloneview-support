---
slug: archive-stream-vods-before-twitch-deletes-them-backblaze-b2-wasabi-rcloneview
title: "Twitch が VOD を削除しても配信を残す: ローカル録画を Backblaze B2 または Wasabi にアーカイブ"
authors:
  - steve
description: "Twitch は一定期間後に VOD を削除します。RcloneView でローカルの配信録画を Backblaze B2 または Wasabi に保管し、確認してからゲーム用ドライブを空けましょう。"
keywords:
  - "Twitch が VOD を削除しても配信を残す: ローカル録画を Backblaze B2 または Wasabi にアーカイブ"
  - "Twitch VOD アーカイブ"
  - "Twitch VOD 保存期間"
  - "配信録画 クラウド バックアップ"
  - "配信録画 Backblaze B2 保存"
  - "配信録画 Wasabi"
  - "Cloudflare R2 動画アーカイブ"
  - "ゲーム用ドライブ 録画 空き容量"
  - "大きな MKV ファイル B2 アップロード"
  - "削除前 クラウドバックアップ 確認"
tags:
  - RcloneView
  - backblaze-b2
  - wasabi
  - video-production
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Twitch が VOD を削除しても配信を残す: ローカル録画を Backblaze B2 または Wasabi にアーカイブ

:::tip[クイックアンサー]

- 配信しながらローカルに録画し、コピージョブで録画フォルダーを Backblaze B2 または Wasabi のバケットにコピーし、Folder Compare で確認してからローカルのファイルを削除します。
- 手順は 5 つで、ターミナルは使いません。バケットのキーと録画フォルダーを用意してください。RcloneView はすでにディスクにあるファイルをアップロードするもので、Twitch からのダウンロードは行いません。
- コピージョブ、Upload concurrency、Dry Run、Folder Compare は無料です。決まった時刻のアップロードは Job Scheduling (PLUS) です。

:::

週に 4 晩配信していると、そのたびにゲームと同じドライブに巨大な録画がまた 1 つ増えます。ドライブはいっぱいで、先月の VOD はチャンネルから消えつつあり、いつかハイライト動画を編集するときのために元の録画を残しておきたいところです。

<!-- truncate -->

## Twitch が VOD を保存する期間

**Store past broadcasts** がオンの場合、Twitch は各配信を限られた期間だけ保存します。[Streamlabs のガイド](https://streamlabs.com/content-hub/post/how-to-watch-old-twitch-streams)が示す期間は次のとおりです(2026 年 12 月時点)。

| アカウント | VOD の保存期間 |
|---|---|
| 一般ユーザー | 7 日 |
| アフィリエイト | 14 日 |
| パートナー、Turbo、Prime | 60 日 |

その後 VOD は削除され、同じガイドによれば二度と戻りません。ガイドは配信しながらローカルに録画することを勧めています。ルールは変わることがあるので、ご自身のアカウントについては [Twitch のヘルプページ](https://help.twitch.tv/s/article/video-on-demand)で確認してください。

## 始める前に

- **録画フォルダー**。例: `D:\Recordings`。Streamlabs Desktop では、場所は Settings → Output → Recording にあります。Twitch 自身のツールで保存した VOD も同じフォルダーに入れて構いません。
- **非公開のバケットとそのキー**。次のいずれかのプロバイダーで用意します。

| プロバイダー | 必要なもの | 入手先 |
|---|---|---|
| Backblaze B2 | Application Key ID、Application Key | [Backblaze のアプリキー](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) |
| Wasabi | アクセスキー、シークレットキー、バケットのリージョンのエンドポイント | [Wasabi のアクセスキー](https://docs.wasabi.com/docs/creating-a-new-access-key)、[リージョンのエンドポイント](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions) |
| Cloudflare R2 | アクセスキー、シークレットキー、アカウントのエンドポイント | [R2 認証情報ガイド](https://rcloneview.com/support/howto/cloud-storage-setting/cloudflare-r2-credential) |

- **RcloneView 1.7 以降**を配信用 PC に。Windows、macOS、またはデスクトップ環境のある Linux で動作します。
- **初回アップロードの時間。** たまった録画には何時間もかかることがあるので、休みの日に予定しましょう。

## 手順 1 — バケットを接続する

1. **Remote** タブで **New Remote** をクリックし、プロバイダーを検索します。
2. **Remote name** に `StreamArchive` などの名前を入力します。
3. キーを入力します。
   - **Backblaze B2:** Key ID は **account** に、Application Key は **key** に入れます。アカウント ID は使わないでください。rclone のドキュメントによれば、その場合 B2 は 401 エラーを返します([rclone B2](https://rclone.org/b2/))。
   - **Wasabi または Cloudflare R2:** アクセスキー、シークレットキー、エンドポイントを入力します。
4. **Add Remote** をクリックします。

Explorer ペインでリモートを開くと、バケットがフォルダーとして表示されるはずです。フォームの画面は [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) と [S3 互換](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3)のガイドにあります。

## 手順 2 — アップロード前に録画の名前を付けて整理する

最初のアップロードの前に行ってください。コピージョブはパスと名前でファイルを見分けます。後から録画の名前を変えると、ファイル全体が新しい名前で再度アップロードされ、古いほうはバケットに残ります。

1. 月ごとにフォルダーを 1 つ作り、録画を移動します。
2. 1 年後でも検索できる名前を各ファイルに付けます。

```text
Recordings/
  2026-12/
    2026-12-20_elden-ring_part-04.mkv
    2026-12-22_just-chatting_christmas-qna.mkv
```

これで、バケットの中でもそのまま見やすいフォルダー構成になっているはずです。コピーはこの構成をそのまま保ちます。

## 手順 3 — コピージョブを作成する

**Sync** ではなく **Copy** を選んでください。これからローカルの録画を削除するため、Sync ではそれに合わせてバケットからも削除されてしまいます。

1. 一方のペインで `D:\Recordings` を、もう一方でバケット(例: `StreamArchive:my-streams/recordings`)を開きます。
2. **Home** タブで **Copy** をクリックします。**Configure Storage** で、**Source** がローカルフォルダー、**Destination** がバケットになっていることを確認します。
3. **Next** をクリックして **Advanced Settings** を開き、**Upload concurrency (backend)** を探します。1 つのファイルを何個の断片に分けて同時にアップロードするかを、このジョブに限って設定します。下の表を参考にしてください。
4. **Save to Jobs** をクリックし、ジョブに `stream-archive` などの名前を付けます。

**Job Manager** に `stream-archive` が表示されるはずです。ほかのフィールドは[同期ジョブの作成](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)で説明しています。

これらの断片はメモリ上で待機するため、ゲームも動かす PC では重要です。使用量は **Number of file transfers** × アップロードの同時実行数 × チャンクサイズです。rclone の既定値では次のようになります(2026 年 12 月時点)。

| バックエンド | 既定値 | 大きなファイルでの最大メモリ |
|---|---|---|
| Backblaze B2([ドキュメント](https://rclone.org/b2/)) | 転送 4 × 断片 4 × 96 MiB | 約 1.5 GiB |
| Wasabi、R2([S3 のドキュメント](https://rclone.org/s3/)) | 転送 4 × 断片 4 × 5 MiB | 約 80 MiB、非常に大きなファイルではそれ以上 |

PC がカクつく場合は、**Number of file transfers** を `1` か `2` にします。メモリに余裕があり、アップロード回線が埋まっていなければ、**Upload concurrency (backend)** を `8` に上げて効果があるか試してください。

## 手順 4 — プレビューしてからアップロードする

1. まず録画ソフトを停止します。rclone は、読み取り中に変化するファイルを拒否します。
2. **Job Manager** で `stream-archive` を選択し、**Dry run** をクリックします。プレビューに転送量とファイル数が表示されます。削除数は 0 のはずです。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="7 MB が転送され、0 ファイルと 0 ディレクトリが削除され、10 件中 10 件のファイルが対象であることを示し、See details リンクと Cancel、Run ボタンがある RcloneView の Dry run 結果" class="img-large img-center" />

3. **Run** をクリックします。

**Transfer** タブに各録画と進行状況が表示されるはずです。スクリーンショットは 2 つのクラウド間の小さな Sync で、実際の合計はずっと大きくなります。アップロードが中断したら、ジョブをもう一度実行してください。すでに完全に届いているファイルはスキップされます。

## 手順 5 — 比較してからゲーム用ドライブを空ける

ジョブが完了したのは良い兆候です。ただし、元のファイルを削除する前に見ておくべきなのは比較結果です。

1. 左に `D:\Recordings\2026-12`、右にバケット内の同じフォルダーを開きます。
2. **Home** タブで **Compare** をクリックします。

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="2 つのフォルダーが並び、左側だけにあるファイルは緑の矢印、一致するファイルは等号で示され、リストの上に Copy ボタンと削除ボタンがある RcloneView の Compare ウィンドウ" class="img-large img-center" />

3. 緑の矢印は、バケットにない録画を示します。それらのファイルを選択して **Copy →** をクリックします。
4. Compare はファイルをサイズで照合します。より厳密に確認するには **Use hashes for comparison** にチェックを入れます。ローカルの全ファイルを最後まで読む必要があるため、時間は長くなります。
5. 不足も相違もなければ、左側で録画を選択し、左側のごみ箱アイコンをクリックします。この削除は元に戻せないので、ローカル側であることを必ず確認してください。

これでゲーム用ドライブの空き容量が戻り、バケットには全ファイルが残っているはずです。各アイコンの意味は[比較ガイド](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)で説明しています。

## うまくいったことを確認する

1. 削除する前に **Comparison Completed** の概要を読みます。**Left Only: 0 files** と **Different Files: 0 files** になっている必要があります。

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Left Only 10 ファイル、Right Only 0 ファイル、Different Files 0 ファイル、Identical Files 27 ファイルを示す RcloneView の Comparison Completed の概要" class="img-large img-center" />

この例はまだ削除してよい状態ではありません。**Left Only: 10 files** は、10 個のファイルが反対側にコピーされていないことを意味します。

2. **Job Manager** で、ジョブの横の **History** アイコンをクリックします。**Status** が **Completed** になっているはずです。
3. バケットから録画を 1 つ別のフォルダーにダウンロードし、途中を 1 分ほど再生します。

<RvCta title="終わった配信をゲーム用ドライブから移す" subtitle="RcloneView は録画を Backblaze B2、Wasabi、Cloudflare R2 にコピーし、削除する前に不足しているファイルを表示します。" bullets={["コピージョブはバケットのファイルを削除しません", "Folder Compare は無料", "決まった時刻にアップロード (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## さらに活用する

- **寝ている間にアップロードする。** Job Scheduling (PLUS — 14 日間の無料トライアルに含まれます)は、配信することのない時間に毎日ジョブを実行します。その時刻に RcloneView が起動している必要があります。画面は[スケジュールガイド](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)にあります。
- **Discord で知らせを受け取る。** Remote Control (PLUS) はジョブの通知を Discord のダイレクトメッセージで送ります。[Discord チュートリアル](https://rcloneview.com/support/tutorials/discord-remote-control)に従ってください。

## うまくいかないとき

| 症状 | 原因 | 対処法 |
|---|---|---|
| `can't copy - source file is being updated` | 録画がまだ書き込み中([rclone のドキュメント](https://rclone.org/local/)) | 録画を止めて、ジョブをもう一度実行します |
| B2 が 401 を返す | **account** に Application Key ID ではなくアカウント ID が入っている | リモートを編集します。[Backblaze B2 のアップロードエラーの対処法](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview)をご覧ください |
| Wasabi のリモートは接続できるが、バケットが開かない | エンドポイントが別のリージョンのもの | バケットのリージョンのエンドポイントを入力します。[Wasabi の同期エラーの対処法](https://rcloneview.com/support/blog/fix-wasabi-sync-errors-rcloneview)をご覧ください |
| アップロード中にゲームや配信がカクつく | ジョブがメモリとアップロード回線を使っている | 配信後にアップロードするか、**Number of file transfers** を下げます |
| 同じ録画がバケットに 2 つある | アップロード後に名前を変えたか移動した | バケットの古いコピーを削除し、今後はアップロード前に名前を変えます(手順 2) |

## FAQ

**RcloneView で Twitch から VOD を直接保存できますか?** いいえ。RcloneView はディスク上のファイルを扱います。ローカルに録画するか、期限が切れる前に Twitch のツールで自分の VOD をダウンロードし、そのファイルをアーカイブしてください。

**アーカイブを 2 か所に置けますか?** はい。**Configure Storage** の **Add Destination** を使うと、1 つのジョブで B2 と Wasabi に送れます。無料です。

## 無料の機能と PLUS が必要な機能

- B2、Wasabi、R2 のリモート: 無料。
- コピージョブ、複数の宛先、Upload concurrency、Dry Run、Job History: 無料。
- Folder Compare(ハッシュの使用有無を問わず): 無料。
- Job Scheduling: PLUS。
- Discord 用の Remote Control: PLUS。

PLUS の機能は 14 日間の無料トライアルに含まれます。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

たまった録画を 1 か月分ずつ、コピー、比較、削除の順に片付けましょう。YouTube 用の編集もするなら、[毎晩の撮影素材バックアップ](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)でスケジュールとメールレポートの設定方法を説明しています。

RcloneView Mobile は同じバケットをスマートフォンで開きます。無料で 68 のクラウドの閲覧と転送ができ、PLUS ではストリーミング、同期、写真バックアップ、空き容量の確保が加わります。[RcloneView Mobile でできること](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)を読むか、[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) から入手してください。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料。

**出典:** [Streamlabs: 過去の Twitch 配信を見る方法](https://streamlabs.com/content-hub/post/how-to-watch-old-twitch-streams) · [rclone: Backblaze B2](https://rclone.org/b2/) · [rclone: S3 ストレージプロバイダー](https://rclone.org/s3/) · [rclone: ローカルファイルシステム](https://rclone.org/local/)

---

**関連ガイド:**

- [フォルダーの内容を比較する](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [同期ジョブの作成](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [YouTube チャンネルの撮影素材を毎晩バックアップする](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [自宅で 3-2-1 バックアップ: NAS とクラウド 1 つ](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [動画編集者に撮影素材を渡す](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)

<CloudSupportGrid />
