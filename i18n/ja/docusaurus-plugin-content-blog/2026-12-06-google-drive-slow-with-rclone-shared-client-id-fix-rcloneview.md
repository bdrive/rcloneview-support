---
slug: google-drive-slow-with-rclone-shared-client-id-fix-rcloneview
title: "rcloneでGoogle Driveが遅い、または403になる？原因はおそらくClient IDです — PlexとJellyfin向けの対処法"
authors:
  - tayson
description: "PlexやJellyfinでrclone経由のGoogle Driveが遅い、または403になる？2つの403の原因を見分け、RcloneViewで自分のclient IDを設定し、ストリーミング用に再マウントします。"
keywords:
  - "rcloneでGoogle Driveが遅いまたは403"
  - rclone 共有client ID 遅い
  - rclone Google Drive 403 rateLimitExceeded
  - userRateLimitExceeded Google Drive アップロード
  - Plex Google Drive rclone マウント 遅い
  - Jellyfin Google Drive rclone 403
  - rclone 独自client_id Google Drive
  - RcloneView Media streaming マウント
  - Google Drive 1日750 GBのアップロード上限
  - RcloneView Google Drive client ID
tags:
  - RcloneView
  - google-drive
  - plex
  - mount
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# rcloneでGoogle Driveが遅い、または403になる？原因はおそらくClient IDです — PlexとJellyfin向けの対処法

:::tip[クイックアンサー]

- PlexやJellyfinがマウントしたGoogle Driveをスキャンするときにフォルダー一覧が極端に遅い、または403で失敗するなら、そのリモートはほぼ確実にrcloneの共有client IDを使っています。自分の`client_id`と`client_secret`を設定し、再度サインインしてから再マウントしてください。
- ターミナル不要の5ステップ：Google Cloudコンソールで1つ、RcloneView 1.7以降で4つ。
- 大量アップロード中にだけ出る403（`userRateLimitExceeded`、または1日750 GBの上限）は別の制限です。自分のclient IDでは解除されません。
- client IDの通知、Edit Remote、マウント（**Media streaming**を含む）は無料です。Auto mount（PLUS）は再起動後にドライブを戻します。

:::

映画ライブラリはGoogle Driveにあり、PlexやJellyfinが読めるようにrcloneでマウントしています。最近、ライブラリのスキャンに時間がかかり、ポスターが1枚ずつ表示され、サーバーログに403エラーが出ています。キャッシュ設定を調整する前に、そのリモートがどのclient IDでサインインしているかを確認しましょう。

<!-- truncate -->

## 始める前に

- Windows、macOS、またはLinux上のRcloneView 1.7以降と、追加済みのGoogle Driveリモート。
- Google Cloudコンソール用のGoogleアカウント。Driveの所有者である必要はありません。
- 作業中はPlexやJellyfinのスキャンを止めてください。リモートはGoogleに再度サインインする必要があり、ステップ5でライブラリを再マウントします。
- WindowsのマウントにはWinFsp、LinuxのマウントにはFUSE（fuse3推奨）が必要です。

## ステップ1 — どちらの403かを見分ける

Google Driveは2つの異なる制限に対して403を返します。Googleの[エラーリファレンス](https://developers.google.com/workspace/drive/api/guides/handle-errors)（2026年12月時点）はこれを区別しています。`rateLimitExceeded`は*プロジェクト*のレート制限に達したこと、`userRateLimitExceeded`は*ユーザーごと*の制限に達したことを意味します。

| 発生するタイミング | 考えられる原因 | 自分のclient IDで解決する？ |
|---|---|---|
| 接続、フォルダー一覧、ライブラリスキャン、マウントを開くとき | リモートがrcloneの共有client IDを使っているため、その「プロジェクト」のクォータを`client_id`を空にしたすべてのrcloneユーザーが共有している | はい |
| 新しいメディアを大量にアップロードするとき | `userRateLimitExceeded`、またはアカウントの1日750 GBのアップロード上限 | いいえ — 待ってから再実行 |

リモートを確認するには：

1. **Remote**タブで**Remote Manager**をクリックし、Google Driveリモートのカードの**Edit**をクリックします。
2. ダイアログの上部を見ます。このリモートが遅かったり403を返したりすることがあるrcloneの共有client IDを使っているという通知と、**How to create your own client ID**リンクが表示されます。

これでどちらのケースかわかります。通知があり、スキャン中に問題が起きるならステップ2へ。通知がなく、アップロード中にだけエラーが出るなら「失敗したとき」へ進んでください。

client IDなしでGoogle Driveリモートを作成するときも、**Add Google Drive**ダイアログに同じ通知が表示されます：

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="WindowsのRcloneView Add Google Driveダイアログ。リモートがrcloneの共有client IDを使っているという通知、How to create your own client IDリンク、リモート名Team Driveが表示されています" class="img-large img-center" />

今これが重要な理由：rcloneの[ドキュメント](https://rclone.org/drive/#making-your-own-client-id)によると共有client IDは廃止予定で、2026年11月26日にrcloneの作者は[rcloneフォーラムで](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)、Googleが代わりに2027年4月1日からこれを厳しくレート制限すると報告しました。何千ものフォルダーをスキャンするメディアサーバーが最初に影響を受けます。

## ステップ2 — Google Cloudコンソールでclient IDを作成する

スクリーンショット付きの完全な手順は、ガイド[自分のGoogle Drive Client IDを使う](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)にあります。2026年12月時点のコンソールのラベルでまとめた手順は次のとおりです：

1. [Google Cloudコンソール](https://console.cloud.google.com/)でプロジェクトを作成し、**Google Drive API**を有効にします。
2. **APIs & Services** › **Credentials**で**Configure consent screen**をクリックし、**Get started**をクリックします。**App name**を入力し、**Audience**で**External**を選んで**Create**をクリックします。
3. **Data Access**で**Add or remove scopes**をクリックし、`https://www.googleapis.com/auth/docs`、`https://www.googleapis.com/auth/drive`、`https://www.googleapis.com/auth/drive.metadata.readonly`を追加します。**Save**をクリックします。
4. **Audience**で、Driveを所有するGoogleアカウントをテストユーザーとして追加します。
5. **Clients**で、**Application type**が**Desktop app**のクライアントを作成します。**OK**をクリックする前に**Client ID**と**Client secret**をコピーしてください。シークレットは二度と表示できません。

これで2つの値を安全な場所に保存できたはずです。

メディアサーバーは無人で動くので、公開ステータスに注意してください。[rcloneのドキュメント](https://rclone.org/drive/#making-your-own-client-id)によると（2026年12月時点）、**Testing**のままのアプリはサインインの許可が1週間で失効します。何か月も読み続けるサーバーなら、アプリを公開するか、毎週サインインし直す予定を立ててください。

## ステップ3 — リモートにclient IDを貼り付ける

1. **Remote Manager**を開き、リモートの**Edit**を再度クリックします。
2. **Show advanced options**をクリックします。
3. client IDを**client_id**に、シークレットを**client_secret**に貼り付けます。
4. **Save**をクリックします。

**client_id**に値が入るとすぐに共有client IDの通知が消えます。RcloneViewは両方の値を`rclone.conf`に書き込むので、同じ設定ファイルを使うrcloneのコマンドラインもそれを使います。

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-client-id-entered.png" alt="client_idとclient_secretが入力され、共有client IDの通知が消えたEdit Google Driveダイアログ" class="img-large img-center" />

## ステップ4 — Googleに再度サインインする

共有client IDで発行されたトークンは、自分のclient IDでは使えません。

1. **Save**の後、ブラウザーでGoogleのサインインページが開きます。テストユーザーとして追加したアカウントを選びます。
2. Googleがアプリを確認していないと警告します。それはステップ2で作成したアプリです。**Advanced**をクリックし、アプリへ進むリンクをクリックしてアクセスを許可します。
3. rcloneの成功ページが表示されたらタブを閉じます。

これでExplorerペインでリモートを開き、ライブラリのフォルダーを見られます。古いリモートがまだ失敗する場合は、**Remote**タブで**+ New Remote**をクリックし、プロバイダー一覧から**Google Drive**を選び、**Remote name**を入力し、**Show advanced options**を開いて同じ2つの値を貼り付け、**Add Remote**をクリックします。その後、古いリモートを削除します。

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-01.png" alt="WindowsのRcloneView New Remoteダイアログ。プロバイダー一覧とカテゴリータブが表示されています" class="img-large img-center" />

## ステップ5 — ストリーミング用にライブラリを再マウントする

1. **Remote**タブで**Mount Manager**をクリックします。このリモートの古いマウントが動いている場合は、先にアンマウントします。
2. **New mount**をクリックし、**Browse**でリモートとライブラリのフォルダー（例：`/Movies`）を選びます。
3. **Standard**ではなく**Media streaming**カードを選びます。Plex、Jellyfin、動画プレーヤー向けのキャッシュと先読みの値を入力し、読み取り専用でマウントし、最大キャッシュサイズを空きディスク容量に合わせて決めます。
4. **Mount location**を確認します。Windowsではドライブ文字、macOSとLinuxではフォルダーです。
5. **Save and mount**をクリックします。

これでMount Managerにマウントが「Media streaming」タグ付きで**Mounted**と表示されます。PlexやJellyfinのライブラリをそのドライブ文字またはフォルダーに向けてください。

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-01.png" alt="WindowsのRcloneView Mountウィンドウ。Google Drive /MusicにMedia streamingの種類が選択され、マウント先はドライブM:、リモートにまだclient_idがないため共有client IDのバナーが表示されたままです" class="img-large img-center" />

*client IDを設定する前に撮影したWindowsのスクリーンショットです。マウントにはドライブ文字M:が割り当てられます。macOSとLinuxではマウント先はドライブ文字ではなくフォルダーで、macOSはMedia streamingに常にnfsmountを使います。*

## うまくいったか確認する

1. リモートの**Edit**をもう一度開きます。共有client IDの通知がないはずです。
2. ファイルマネージャーでマウントを開き、いくつかのフォルダーを見ます。
3. ライブラリスキャンを開始します。Mount Managerを見てください。行は**Mounted**のままのはずです。**Error**状態ならrcloneの理由と**Remount**ボタンが表示されます。

<RvCta title="Client IDを直してからストリーミング" subtitle="RcloneViewは、どのGoogle Driveリモートがまだrcloneの共有client IDを使っているかを示し、修正したリモートをストリーミング向けのキャッシュ値でマウントします。" bullets={["client_idが空のリモートに通知", "Media streamingマウントの種類、無料", "起動時のAuto mount (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## さらに進める

メディアサーバーは再起動するもので、ドライブが戻っていなければPlexは空のフォルダーを見ることになります。**Auto mount**（PLUS — 14日間の無料トライアルに含まれます）はRcloneViewの起動時にライブラリを再マウントします。マウントの設定でオンにすると、マウントされているはずなのにされていないマウントをMount Managerが**Disconnected**と表示します。

新しくダウンロードしたファイルを定期的にDriveにコピーするなら、Batch Jobs（PLUS、独自の7日間トライアルあり）に「Media server automation (Plex/Jellyfin)」テンプレートがあります。

## 失敗したとき

| 症状 | 原因 | 対処 |
|---|---|---|
| アップロード中に`403 User Rate Limit Exceeded` | ユーザーごとの制限（[Google](https://developers.google.com/workspace/drive/api/guides/handle-errors)） | ジョブのAdvanced Settingsで**Number of file transfers**を下げ、後で再実行します。[Google Drive 403エラーの修正](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview)を参照 |
| 「Google Drive daily upload limit reached」 | ユーザーあたり1日750 GB（[Google](https://developers.google.com/workspace/drive/api/guides/limits)、Workspaceユーザー向けに記載） | 24時間後に再実行します。RcloneViewはコピー済みのファイルをスキップします |
| 1週間は動いたが、その後サインインエラー | アプリが**Testing**：許可が1週間で失効 | 再度サインインするか、アプリを公開します |
| ブラウザーに`redirect_uri_mismatch` | クライアントが**Desktop app**クライアントではない | [redirect_uri_mismatchの修正](https://rcloneview.com/support/blog/google-access-blocked-app-request-is-invalid-redirect-uri-rcloneview)を参照 |
| 再生が途切れ、キャッシュディスクがいっぱいになる | ディスクに対してキャッシュが大きすぎる | [VFSキャッシュのディスク容量不足エラーの修正](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview)を参照 |

## FAQ

**1つのclient IDを複数のリモートで使えますか？** はい。各リモートがそのIDで再度サインインする必要があります。

**キャッシュを増やすだけではだめですか？** キャッシュはすでに開いたファイルの読み込みに役立ちます。スキャンはAPIでフォルダー一覧を取得し、そのリクエストはclient IDのクォータにカウントされます。

**Media streamingでPlexはファイルを書き込めますか？** いいえ。読み取り専用でマウントされます。アップロードには**Standard**マウントかコピージョブを使ってください。

## 無料の機能とPLUSが必要な機能

- 共有client IDの通知、New RemoteとEdit Remote：無料。
- **Media streaming**の種類を含むマウントとMount Manager：無料。
- Auto mount：PLUS。
- Batch Jobs：PLUS、7日間のトライアルあり。

PLUSの機能は14日間の無料トライアルに含まれています。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

client IDを設定してライブラリをマウントしたら、再生を調整しましょう。[クラウドストレージをローカルドライブとしてマウントする](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)ではMount Managerとトレイメニューを扱っています。

同じライブラリをスマートフォンでも使いたいですか？RcloneView Mobileは68のクラウドで閲覧と転送を無料で行え、PLUSでストリーミング、同期、写真バックアップ、空き容量の確保が加わります：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)。[RcloneView Mobile：自分のクラウドでバックアップ、ストリーミング、同期](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)をご覧ください。

**[RcloneViewをダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linuxで無料。

**出典：** [rclone：自分のclient_idを作る](https://rclone.org/drive/#making-your-own-client-id) · [Google Drive API：エラーの解決](https://developers.google.com/workspace/drive/api/guides/handle-errors) · [Google Drive API：使用量の上限](https://developers.google.com/workspace/drive/api/guides/limits) · [rcloneフォーラム：client IDのお知らせ](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**関連ガイド：**

- [自分のGoogle Drive Client IDを使う](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [rclone用のGoogle Drive client IDを作成する — ステップごとの手順](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)
- [RcloneViewでPlexのバッファリングを解消する](https://rcloneview.com/support/blog/plex-buffering-fix-rcloneview)
- [VFSキャッシュのディスク容量不足エラーの修正](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview)

<CloudSupportGrid />
