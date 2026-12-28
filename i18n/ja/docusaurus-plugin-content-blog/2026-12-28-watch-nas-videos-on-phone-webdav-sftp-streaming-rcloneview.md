---
slug: watch-nas-videos-on-phone-webdav-sftp-streaming-rcloneview
title: "NAS の動画を WebDAV や SFTP でスマホから見る — ダウンロードもメディアサーバーも不要"
authors:
  - alex
description: "RcloneView Mobile なら、NAS の動画を WebDAV や SFTP 経由でスマホから見られます。NAS を追加してフォルダーを開き、MKV や MP4 をダウンロードせずにストリーミングします。"
keywords:
  - 'NAS の動画を WebDAV や SFTP でスマホから見る'
  - 'NAS の動画を iPhone でストリーミング'
  - 'NAS の動画を Android でストリーミング'
  - 'スマホ用 WebDAV 動画プレーヤー'
  - 'SFTP 動画プレーヤー iPhone Android'
  - 'スマホで Synology NAS の MKV を再生'
  - 'Plex なしで NAS の動画をストリーミング'
  - 'Synology WebDAV ストリーミングアプリ'
  - 'RcloneView Mobile ストリーミング'
tags:
  - RcloneView
  - mobile
  - nas
  - webdav
  - sftp
  - media
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# NAS の動画を WebDAV や SFTP でスマホから見る — ダウンロードもメディアサーバーも不要

:::tip[クイックアンサー]

- NAS で WebDAV か SFTP を有効にし、RcloneView Mobile に追加して、フォルダーを開いて動画をタップします。**Streaming**(PLUS)が、ファイルをスマホに保存せずに再生します。
- 4 つのステップです。NAS のアドレス、ポート、ユーザー名、パスワードを用意してください。NAS 側には、NAS 自身の WebDAV または SFTP サービス以外に入れるものはありません。
- NAS の追加と閲覧は無料で、ダウンロードなしの再生は PLUS です。アプリは [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) または [App Store](https://apps.apple.com/app/id6773249753) から入手できます。

:::

映画やホームビデオは NAS にあり、テレビには Plex や Jellyfin が配信しています。ただ、ライブラリに入っていないファイルもあります。昨夜コピーしたクリップ、ドローンの映像、未編集の録画が入ったフォルダーなどです。ライブラリをスキャンしたり、先に 8 GB をコピーしたりせず、スマホで 1 つタップしてそのまま見たいところです。

<!-- truncate -->

## 始める前に

- iOS 15.0 以降の iPhone、または Android 7.0 以降の Android スマホ。
- Streaming (PLUS) 用のライセンス。ない場合、アプリは代わりに **Download and open** を提示します。
- 動画フォルダーを読み取れる NAS ユーザー。見るだけなら読み取り専用の権限で足ります。
- 約 10 分。その大半は NAS 側の設定です。

これはファイルプレーヤーであり、Plex や Jellyfin のクライアントではありません。タップしたファイルを再生するもので、ポスターや視聴リストは表示しません。メディアサーバーはそのまま並行して動かせます。

## WebDAV か SFTP のどちらかを選ぶ

どちらでも動作し、必要なのは片方だけです。ポートは 2026 年 12 月時点の Synology の既定値です。

| | WebDAV | SFTP |
|---|---|---|
| 有効にする方法(Synology) | WebDAV Server をインストールして開き、**Settings** > **HTTP/HTTPS** > **Enable HTTPS** ([Synology](https://kb.synology.com/en-us/DSM/help/WebDAVServer/webdav_server)) | **Control Panel** > **File Services** > **FTP** > **Enable SFTP service** ([Synology](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_ftp_sftp)) |
| 既定のポート | 5006(HTTPS)、5005(HTTP) | 22 |
| 入力する内容 | ポートを含む完全なアドレス | ホスト、ポート、ユーザー、パスワード |
| 選ぶ場面 | NAS に、有効な証明書のあるホスト名がある | 自宅で IP アドレスを使って接続する、または証明書がない |

すでに SMB が動いているなら、それが 3 つ目の選択肢です。その場合、パスは共有名から始まります([rclone SMB](https://rclone.org/smb/))。

## 設定する

### ステップ 1 — PLUS を有効化

1. **Settings** を開き、**Account** の下の枠をタップします。
2. iPhone では、アプリ内課金で Plus Yearly か Plus Lifetime を選びます。Android では、ライセンスキーを入力するか、RcloneView Desktop からの QR インポートを使います。

その枠に **PLUS** バッジが表示されるはずです。

### ステップ 2 — NAS を追加

1. **Home** で **Add a cloud** の選択画面を開きます。アプリが対応する 68 のクラウドが並びます。検索ボックスに `WebDAV` か `SFTP` と入力します。
2. **Remote name** に `My NAS` など、見分けやすい名前を入力します。
3. WebDAV の場合は、**Url** に `https://`、NAS の名前、ポートを入力します。例: `https://nas.example.com:5006`。続いて **User** と **Pass** を入力します。
4. SFTP の場合は、rclone の `host` の項目に NAS のアドレス(例: `192.168.1.20`)を入力し、`user`、`port`、`pass` を入力します([rclone SFTP](https://rclone.org/sftp/))。
5. **Save and verify** をタップします。

<img src="/support/images/en/captures/ios/add-cloud-webdav-form-ios-dark-01.png" alt="Remote name に My NAS、Url に例のアドレス、User に demo が入力され、Pass は空で、下部に Save and verify ボタンがある RcloneView Mobile の Add WebDAV フォーム" class="img-phone img-center" />

**Home** の "My clouds" の下に NAS が表示されるはずです。

RcloneView Desktop にすでに NAS を登録しているなら、入力を省けます。デスクトップで **Send to Mobile** をクリックし、スマホで QR を読み取り、コードが 60 秒で期限切れになる前に 6 桁の PIN を入力します。

### ステップ 3 — 動画をタップする

1. NAS を開き、`Videos` などのフォルダーに移動します。
2. ファイルをタップします。MP4、MOV、M4V、MKV、AVI、WebM、TS、M2TS、WMV、FLV、3GP に対応しています。

映像が表示され、その下にファイルのフォルダーとサイズが出るはずです。

<img src="/support/images/en/captures/ios/video-player-ios-dark-01.png" alt="Home NAS WebDAV という名前のリモートの Videos フォルダーにあるドローン動画 Autumn bog from above.mkv を再生中の RcloneView Mobile。シークバー、速度 1.0x、Subtitles、Audio、ロック、全画面のボタンがある" class="img-phone img-center" />

スクリーンショットはデモサーバーを使ったものです。映像の下の操作ボタンは次のとおりです。

- **Speed**: `1.0×` と表示されたボタンです。
- **Subtitles**: 動画に字幕ファイルを使います。
- **Audio**: ファイルに複数の言語がある場合にトラックを切り替えます。
- **Lock controls** と **Full screen**: 最後の 2 つのボタンです。

映画を途中で閉じ、あとでもう一度タップすると、時刻付きの "Resume from" か "Start over" を選べます。

### ステップ 4 — モバイルデータでの動作を決める

1. **Settings** を開き、**Streaming** までスクロールします。
2. データ通信での動画再生を止めるには、**Play only on Wi-Fi** をオンにします。オフの間は、モバイルデータで再生する前にアプリが確認します。
3. シリーズものなら **Auto-play next item** をオンのままにし、1 ファイルごとに止めたいならオフにします。

<img src="/support/images/en/captures/ios/settings-ios-dark-01.png" alt="Streaming セクションに Play only on Wi-Fi オフ、Auto-play next item オン、Clear resume history が表示された RcloneView Mobile の Settings" class="img-phone img-center" />

これで、出かける前に再生のルールが希望どおりに整いました。

## うまくいったか確認する

1. 動画を 1 分ほど再生し、シークバーを中央までドラッグします。そこから再生が続くはずです。
2. 動画を閉じて、もう一度開きます。"Resume from" に、止めた時刻が表示されるはずです。
3. **Download location** を確認します(iPhone は **Files app > RcloneView**、Android は Download/RcloneView)。映画はそこにないはずです。ストリーミングしたメディアはメモリ上にだけ置かれます。

**RcloneView Mobile を入手** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## 外出先で見る

`192.168.1.20` のようなアドレスは、自宅のネットワーク内にしか存在しません。別の場所から再生するには、外部から到達できるアドレスが NAS に必要です。Synology の[外部アクセスガイド](https://kb.synology.com/en-us/DSM/tutorial/Quick_Start_External_Access)では、DDNS のホスト名、ポート転送、それに伴うセキュリティ設定を説明しています。この用途には、暗号化なしの HTTP ではなく、HTTPS の WebDAV か SFTP を使い、NAS を追加するときにそのホスト名を入力します。どこまで滑らかに再生できるかは、自宅回線のアップロード速度に左右されます。

## iPhone と Android

| | iPhone | Android |
|---|---|---|
| PLUS の入手 | アプリ内課金 | ライセンスキー、または RcloneView Desktop からの QR インポート |
| **Download** の保存先 | Files app > RcloneView | Download/RcloneView |

どちらでも、アプリを離れると映像は止まり、音声は続きます。

## うまくいかないとき

| 症状 | 原因 | 対処法 |
|---|---|---|
| パスワードは正しいのに WebDAV で **Save and verify** が失敗する | `https://` のアドレスが IP になっている、または証明書が別の名前のもの。rclone は証明書とホスト名の両方を確認する([rclone ドキュメント](https://rclone.org/docs/#no-check-certificate)) | 証明書に記載されたホスト名を使うか、NAS を SFTP で追加する |
| "Streaming is a PLUS feature" | このスマホに PLUS ライセンスがない | 有効化する(ステップ 1)か、**Download and open** をタップする |
| "This format isn't supported" | プレーヤーがそのコーデックに対応していない | **Download and open in another app** をタップする |
| 動画は再生されるが、先に飛ばせない | サーバーがファイルサイズを返さない | 同じ NAS をもう一方のプロトコルで追加する |
| ソファでは見られるのに電車では見られない | 自宅ネットワークのアドレスを使っている、または **Play only on Wi-Fi** がオン | 「外出先で見る」とステップ 4 を参照 |

## FAQ

**動画は御社のサーバーを通りますか?** いいえ。スマホが NAS に直接つながり、中継サーバーもアカウントもありません。

**飛行機で見る映画を保存できますか?** はい。プレーヤーの下、またはファイルのメニューで **Download** をタップします。無料で、スマホの空き容量が必要です。ストリーミング自体はオフライン用のコピーを残しません。

## 無料の機能と PLUS が必要な機能

- WebDAV、SFTP、SMB での NAS の追加: 無料。
- 閲覧、**Download**、別のアプリでファイルを開くこと: 無料。
- 動画、音楽、写真のストリーミング: PLUS。

iPhone では、PLUS はアプリ内課金です。Android では、ライセンスキー、または RcloneView Desktop からの QR インポートで有効化します。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

同じ NAS リモートで音楽も再生できます。[Dropbox や NAS の FLAC をスマホで再生](https://rcloneview.com/support/blog/play-flac-from-dropbox-on-phone-cloud-music-player-rcloneview)では、アルバムとロック画面の操作を説明しています。RcloneView Desktop を使っているなら、QR 1 つですべてのリモートをスマホに取り込め、PLUS ライセンス 1 つで両方のアプリを使えます。

**RcloneView Mobile を入手** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**出典:** [Synology: WebDAV Server](https://kb.synology.com/en-us/DSM/help/WebDAVServer/webdav_server) · [Synology: SFTP](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_ftp_sftp) · [Synology: 外部アクセス](https://kb.synology.com/en-us/DSM/tutorial/Quick_Start_External_Access) · [rclone: SFTP](https://rclone.org/sftp/)

---

**関連ガイド:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [Dropbox や NAS の FLAC をスマホで再生](https://rcloneview.com/support/blog/play-flac-from-dropbox-on-phone-cloud-music-player-rcloneview)
- [スマホの写真とファイルを NAS や S3 バケットにアップロード](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [カクつかない Plex・Jellyfin 用 rclone マウント](https://rcloneview.com/support/blog/media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview)

<CloudSupportGrid />
