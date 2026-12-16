---
slug: play-flac-from-dropbox-on-phone-cloud-music-player-rcloneview
title: "Dropbox や NAS の FLAC をダウンロードせずにスマホで再生 — RcloneView Mobile で"
authors:
  - alex
description: "Dropbox や NAS の FLAC をダウンロードせずにスマホで再生: RcloneView Mobile はロック画面のコントロール付きで、クラウドから直接音楽をストリーミングします。"
keywords:
  - Dropbox や NAS の FLAC をダウンロードせずにスマホで再生
  - iPhone で Dropbox の FLAC をストリーミング
  - Android で NAS の FLAC をストリーミング
  - FLAC 対応クラウド音楽プレーヤー
  - スマホで WebDAV の音楽を再生
  - Synology NAS 音楽ストリーミングアプリ
  - RcloneView Mobile ストリーミング
  - クラウドストレージのロスレス音楽を再生
  - Dropbox 音楽プレーヤーアプリ
tags:
  - RcloneView
  - mobile
  - dropbox
  - nas
  - webdav
  - media
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Dropbox や NAS の FLAC をダウンロードせずにスマホで再生 — RcloneView Mobile で

:::tip[クイックアンサー]

- RcloneView Mobile は **Streaming**(PLUS)で、Dropbox や NAS(WebDAV 経由)の FLAC、MP3、M4A、AAC、OGG、Opus、WAV を直接再生します。スマホには何も保存されず、ロック画面でも再生が続きます。
- 4 ステップ: PLUS を有効化、Dropbox か NAS を追加、音楽フォルダーを開く、トラックをタップ。Dropbox のログイン情報、または NAS のアドレス、ユーザー、パスワードを用意してください。
- クラウドの追加と閲覧は無料です。Streaming は PLUS で、iPhone ではアプリ内課金、Android ではライセンスキー、または RcloneView Desktop からの QR インポートで有効化します。

:::

リッピングした CD が FLAC ファイルとして Dropbox や自宅の Synology にあります。数百ギガバイトあり、スマホには到底収まりません。電車でアルバムを選んで再生したいけれど、ファイルを 1 つずつ先にダウンロードして、後で容量を空けるために消すのは避けたいところです。

<!-- truncate -->

## 始める前に

- iOS 15.0 以降の iPhone、または Android 7.0 以降の Android スマホ。
- Google Play または App Store の **RcloneView: Photo Backup**(RcloneView Mobile のストア名)。
- PLUS ライセンス: Streaming(PLUS)にはライセンスが必要で、アプリにはアプリ内トライアルがありません。
- Dropbox の場合: Dropbox のサインイン情報。
- NAS の場合: WebDAV のアドレス、ユーザー、パスワード。Synology では WebDAV Server パッケージで、既定の HTTPS ポートは 5006 です([Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server)、2026 年 12 月時点)。
- アーティストやアルバムごとのフォルダーに整理した音楽。アプリにはクラウド内検索がないので、アルバムまでたどって開きます。

## 設定する

### ステップ 1 — PLUS を有効化

1. アプリで **Settings** を開き、License Management に進みます。
2. iPhone ではアプリ内で "Plus Yearly" か "Plus Lifetime" を購入します。Android では、メールアドレスと 16 文字のキーで **Register license** を使うか、パソコンの RcloneView Desktop にすでに PLUS があれば **Import QR from desktop** を使います。

**Settings** のアカウント欄に、"Using RcloneView for free" の代わりにライセンスが表示されます。

### ステップ 2 — Dropbox か NAS を追加

1. オンボーディング画面で **Add manually** をタップするか、後で **Home** タブから **Add a cloud** ピッカーを開きます。
2. Dropbox は一覧から選ぶか検索欄に `Dropbox` と入力し、サインインします。ログインはアプリ内のブラウザーで開きます。
3. NAS は "Frequently used" で **WebDAV** を選びます。`Home NAS` などの **Remote name**、**Url**(例: `https://192.168.1.20:5006`。NAS のアドレスと WebDAV ポート)、**User**、**Pass** を入力し、**Save and verify** をタップします([rclone WebDAV](https://rclone.org/webdav/))。

**Home** タブの "My clouds" に新しいリモートが表示されます。

すでに RcloneView Desktop で Dropbox や NAS を使っていますか? 代わりに **Import** を選びます。パソコンで **Send to Mobile** をクリックし、アプリで **Start QR Scan** をタップして 6 桁の PIN を入力します。QR は 60 秒で期限切れになり、デスクトップの PLUS ライセンスも一緒に移ります。

### ステップ 3 — 音楽フォルダーを開く

1. **Home** タブでリモートをタップします。
2. アルバムのフォルダーまでタップして進みます。例: `Music` › `Artist` › `Album`。リストとグリッドを切り替えられ、トラック順を保つには **Name** で並べ替えます。

アルバムの `.flac` ファイルとそのサイズが表示されます。

<img src="/support/images/en/captures/ios/file-browser-nas-root-ios-dark-01.png" alt="Home NAS WebDAV という WebDAV NAS リモートのルートを表示した RcloneView Mobile のファイルブラウザー。Documents、Encrypted、Music、Photos、Videos の 5 つのフォルダーが並ぶ" class="img-phone img-center" />

スクリーンショットのリモートは Home NAS WebDAV というデモ用 WebDAV サーバーです。あなたの一覧には自分の NAS や Dropbox のフォルダーが表示されます。

### ステップ 4 — トラックをタップして再生

1. 最初の FLAC ファイルをタップします。rclone がクラウドからファイルを取得しながら再生が始まり、スマホのストレージには何も書き込まれません。
2. **Next track**、**Shuffle**、**Repeat**(全曲または 1 曲)でフォルダーの残りを再生します。
3. スマホをロックします。音声は再生を続け、ロック画面 / Now Playing のコントロールで一時停止やスキップができます。

アルバムが聞こえ、ロック画面にトラックが表示されます。

**RcloneView Mobile を入手**("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## モバイルデータ向けのストリーミング設定

1. **Settings** を開き、**Streaming** までスクロールします。
2. モバイルデータで FLAC のアルバムを聴くとプランを使い切りそうなら、**Play only on Wi-Fi** をオンにします。オフのままだと、アプリは代わりにモバイルデータ通信の警告を表示します。
3. フォルダーを最後まで再生するよう、**Auto-play next item** はオンのままにします。
4. **Clear resume history** は保存された再生位置を消去します。

選んだ設定とともに 3 つの Streaming オプションが表示されます。

<img src="/support/images/en/captures/ios/settings-ios-dark-01.png" alt="RcloneView Mobile の Settings 画面。アカウント欄に PLUS Lifetime License、Appearance、Language、Clear cache 0 B、Download location Files app > RcloneView、そして Play only on Wi-Fi オフ、Auto-play next item オン、Clear resume history のある Streaming セクション" class="img-phone img-center" />

FLAC ファイルは MP3 より大きいので、ロスレスのアルバムは 1 分あたりのデータ使用量が多くなります。`192.168.1.20` のような自宅のアドレスで接続する NAS は、自宅の Wi-Fi でのみストリーミングできます。

## うまくいったか確認する

1. 1 曲を最後まで再生し、**Next track** で次の曲に進みます。
2. スマホをロックし、ロック画面から一時停止して再開します。
3. 別のフォルダーの 2 枚目のアルバムを再生し、ライブラリ全体にアクセスできることを確認します。

## iPhone と Android

| | iPhone | Android |
|---|---|---|
| PLUS の入手 | アプリ内課金、ライセンスキー、または QR インポート | ライセンスキー、または RcloneView Desktop からの QR インポート(アプリ内課金なし) |
| バックグラウンド再生 | ロック画面のコントロール付きで再生を継続 | ロック画面のコントロール付きで再生を継続 |
| **Download** の保存先 | Files app > RcloneView | Download/RcloneView |

## 失敗するとき

| 症状 | 原因 | 対処 |
|---|---|---|
| "Streaming is a PLUS feature" | このスマホに PLUS ライセンスがない | PLUS を有効化する(ステップ 1)か、**Download and open** を使います |
| "This format isn't supported" | ファイルのコーデックにプレーヤーが対応していない | **Download and open in another app** をタップします |
| 外出先で NAS が開かない | WebDAV の **Url** が自宅ネットワークのアドレス | 自宅の Wi-Fi で NAS から再生するか、旅行用のアルバムは Dropbox に置きます |
| Dropbox から再ログインを求められる | サインインの期限が切れた | リモートで **Re-authenticate** をタップします |
| モバイルデータで何も再生されない | **Play only on Wi-Fi** がオン | **Settings** › **Streaming** でオフにします |

## FAQ

**機内でオフラインで聴けますか?** Streaming はオフライン用にファイルをキャッシュしません。出発前に各ファイルの ⋯ メニューを開いて **Download** をタップすると、スマホにコピーが保存されます(無料)。

**アプリは Bdrive のサーバーからファイルを読みますか?** いいえ。アプリは Dropbox や NAS と直接通信し、中継サーバーもアカウントもありません。

**同じ NAS から動画もストリーミングできますか?** はい。Streaming(PLUS)は MP4、MKV、MOV などの動画形式も再生し、写真もダウンロードせずに表示します。

## 無料の機能と PLUS が必要な機能

- Dropbox や NAS の追加、デスクトップからの QR インポート: 無料。
- フォルダーの閲覧、**Download**、**Transfers** タブ: 無料。
- 音楽、動画、写真のストリーミング: PLUS。

iPhone: アプリ内課金で PLUS を購入します。Android: ライセンスキー、または RcloneView Desktop からの QR インポートで有効化します。[価格](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

アルバムが再生できたら、同じアプリの Media Backup(PLUS)でカメラロールを NAS にバックアップできます: [Android の写真を Synology NAS に自動バックアップ](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)。

**RcloneView Mobile を入手**("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**出典:** [rclone WebDAV](https://rclone.org/webdav/) · [rclone Dropbox](https://rclone.org/dropbox/) · [Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server)

---

**関連ガイド:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [RcloneView Mobile: 自分のクラウドでスマホをバックアップ、ストリーミング、同期](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Android の写真を Synology NAS に自動バックアップ(Synology Photos 不要)](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)
- [Plex と Jellyfin で途切れない rclone マウント: Media Streaming マウント](https://rcloneview.com/support/blog/media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview)

<CloudSupportGrid />
