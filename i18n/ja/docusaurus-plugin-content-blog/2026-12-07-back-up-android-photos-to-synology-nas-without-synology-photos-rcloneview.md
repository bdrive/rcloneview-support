---
slug: back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview
title: "Android の写真を Synology NAS に自動バックアップ(Synology Photos 不要)— SMB、SFTP、WebDAV で"
authors:
  - casey
description: "RcloneView Mobile で SMB、SFTP、WebDAV を使い、Android の写真を Synology NAS に自動バックアップ。Synology Photos は不要で、共有フォルダーとアプリだけで済みます。"
keywords:
  - Android の写真を Synology NAS に自動バックアップ(Synology Photos 不要)
  - Android 写真 Synology NAS バックアップ
  - Synology Photos なしで Android 写真をバックアップ
  - SMB で Android 写真をバックアップ
  - SFTP で Android 写真をバックアップ
  - WebDAV で Android 写真をバックアップ
  - Synology NAS 写真バックアップ Android アプリ
  - RcloneView Mobile Media Backup NAS
  - スマホを自宅 NAS に自動バックアップ
tags:
  - RcloneView
  - mobile
  - android
  - synology
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Android の写真を Synology NAS に自動バックアップ(Synology Photos 不要)— SMB、SFTP、WebDAV で

:::tip[クイックアンサー]

- RcloneView Mobile は SMB、SFTP、WebDAV で Synology の共有フォルダーに直接接続し、**Media Backup**(PLUS)が新しい写真・動画と既存の写真・動画をバックグラウンドでそこへコピーします。NAS にはファイルサービス以外何もインストールしません。
- 6つのステップ: DSM でユーザーとフォルダーを準備、PLUS を有効化、NAS を追加、そしてフォルダー・レイアウト・ルールを選択。NAS のアドレス、ユーザー、パスワードを用意してください。
- NAS の追加と閲覧は無料です。Media Backup は PLUS で、Android ではライセンスキー、または RcloneView Desktop からの QR インポートで有効化します。

:::

Synology にはすでに家族の書類や古いノートパソコンのバックアップがあり、写真管理パッケージを導入せずにスマホのカメラロールもそこに置きたい。スマホが自宅の Wi-Fi につながっている間に、Android スマホの新しい写真と動画がすべて自動で NAS のフォルダーにコピーされてほしいのです。

<!-- truncate -->

## 始める前に

- Android 7.0 以降の Android スマホ。
- 自宅ネットワーク上の Synology NAS と、そのローカルアドレス(例: `192.168.1.20`)またはホスト名。
- 1つの共有フォルダーに書き込める DSM ユーザー。専用ユーザーと `phone-backup` のようなフォルダーを用意すると、バックアップを他のデータと分けられます。
- DSM で有効にしたファイルサービス1つ: SMB、SFTP、WebDAV のいずれか(下の表を参照)。
- PLUS ライセンス: Media Backup(PLUS)には必要で、アプリ内トライアルはありません。
- 初回はカメラロール全体をアップロードします。スマホを充電しながら Wi-Fi で始めてください。

バックアップは共有フォルダーに通常のファイルとして書き込みます。NAS に Synology Photos や他のパッケージは必要ありません。

## スマホから NAS への接続方法を選ぶ

RcloneView Mobile は、68 のクラウドに含まれる rclone のプロトコルバックエンドを通じて NAS に接続します。NAS がすでに提供しているものを選んでください。

| プロトコル | DSM で有効にするもの | アプリのフォームで入力する項目 |
|---|---|---|
| SMB | SMB サービス([Synology: Windows/macOS ファイルサービス](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/file_winmacnfs_winmac))。パソコンからすでに NAS の共有フォルダーを開けているなら有効です | `host`、`user`、`pass`。共有名はパスの最初のフォルダーです([rclone SMB](https://rclone.org/smb/)) |
| SFTP | SFTP サービス([Synology: SFTP](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/file_ftp_sftp)) | `host`、`user`、`pass`、変更していれば `port`([rclone SFTP](https://rclone.org/sftp/)) |
| WebDAV | WebDAV Server パッケージ([Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server)) | **Url**、**User**、**Pass**([rclone WebDAV](https://rclone.org/webdav/)) |

`192.168.1.20` のようなローカルアドレスは、自宅ネットワークからしか NAS に届きません。外出先でのアップロードは失敗して **Retry** 待ちになりますが、毎晩帰宅するスマホにはちょうどよい動きです。

## 設定する

### ステップ1 — NAS でユーザーとフォルダーを準備する

1. DSM でバックアップ用の共有フォルダーを作成します。例: `phone-backup`。
2. DSM ユーザーにそのフォルダーの読み取り/書き込み権限を与えます。
3. 上で選んだファイルサービスを有効にします。

これで、パソコンからそのユーザーのパスワードで `phone-backup` を開けるはずです。

### ステップ2 — アプリをインストールして PLUS を有効化する

1. Google Play から **RcloneView: Photo Backup** をインストールします。
2. **Settings** で License Management を開き、**Register license**(メールアドレスと16文字のキー)を使います。パソコンの RcloneView Desktop がすでに PLUS なら、**Import QR from desktop** でリモートと一緒にライセンスも取り込めます。

**Settings** に "Using RcloneView for free" ではなく、ライセンスが表示されるはずです。

### ステップ3 — NAS を追加する

1. オンボーディング画面で **Add manually** をタップするか、後で **Add a cloud** ピッカーを開きます。
2. "File Servers" の下を見るか、検索ボックスに `WebDAV`、`SFTP`、`SMB` のいずれかを入力します。
3. リモートに名前(例: `My NAS`)を付け、表の項目を入力します。WebDAV の **Url** は、NAS のアドレスに WebDAV Server のポートと `https://` を付けたものです。
4. **Save and verify** をタップします。

**Home** タブの "My clouds" に `My NAS` が表示されます。開いて `phone-backup` まで進み、ユーザーがフォルダーを見られることを確認してください。

<img src="/support/images/en/captures/ios/add-cloud-webdav-form-ios-dark-01.png" alt="RcloneView Mobile の Add WebDAV フォーム。リモート名 My NAS、Url https://nas.example.com/webdav、ユーザー demo、空の Pass 欄、Advanced settings と Save and verify ボタン" class="img-phone img-center" />

スクリーンショットのアドレスは例です。パスワードは Android Keystore に保存されます。

すでに RcloneView Desktop に NAS がありますか? 代わりに **Import** を選び、**Send to Mobile** の QR をスキャンして6桁の PIN を入力します。アドレスとパスワードの入力が省けます。

### ステップ4 — Media Backup を NAS のフォルダーに向ける

1. **Media Backup** タブをタップし、紹介画面を進めて写真と動画へのアクセスを許可します。
2. "Where do we back up?" で `My NAS` を選びます。
3. 共有フォルダー内のバックアップ先フォルダーを指定します。例: `phone-backup/media-backup`(SMB では共有名が先頭)。

NAS が選択され、プレビューに保存先の完全なパスが表示されます。

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile の Where do we back up? 画面。Home NAS WebDAV リモートが選択され、SFTP Server、S3 Archive、Encrypted NAS も表示され、バックアップフォルダー media-backup とパスのプレビューがある" class="img-phone img-center" />

スクリーンショットでは Home NAS WebDAV というデモ用リモートを使っています。あなたの一覧には `My NAS` が表示されます。スマホのバックアップ先は1つです。ここで NAS を選び、2つ目のコピーが欲しいときは NAS からさらにコピーします(さらに進めるを参照)。

### ステップ5 — フォルダーレイアウトを選ぶ

1. "Folder layout" で **Year / Month folders** のままにします。

概要にレイアウトが表示され、NAS には `2026/12` 形式のフォルダーができます。

### ステップ6 — バックアップルールを設定して開始する

1. "Backup rules" で **Only on Wi-Fi** をオンのまま、**Minimum battery** を 30% のままにします。
2. **Photos** と **Videos** をオンのままにし、必要ならスクリーンショットもオンにします。
3. **Start backup** をタップします。

アプリがライブラリを調べている間 "Looking through your media" が表示され、その後アップロード件数が表示されます。

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="RcloneView Mobile の Backup rules 画面。Only on Wi-Fi オン、Minimum battery 30%、Photos と Videos オン、Screenshots オフ、Start backup ボタン" class="img-phone img-center" />

ファイルは元の形式のまま NAS に届きます。HEIC は変換されず、RAW+JPG のペアは両方アップロードされます。

## バックグラウンドで動かし続ける

Android では、アプリを離れた後も Media Backup がフォアグラウンドサービスとして動きます。それでもメーカーのバッテリー管理が停止させることがあるので、アプリの案内どおりアプリのバッテリー使用を **Unrestricted** に設定してください。1日進まなければ "Backup hasn't progressed for a day" のリマインダーが届きます。

## うまくいったか確認する

1. **Home** タブで `My NAS` を開き、`Year / Month` フォルダーに進みます。最新の写真があるはずです。
2. **Media Backup** タブの "Check backup integrity" で **Run check now** をタップします。アプリがスマホのメディアと NAS のコピーを比較します。
3. **Monthly auto check** をオンにすると、比較が自動で繰り返されます。

`All items verified ({count})` が表示されるはずです。"Missing files detected" は一部の項目が届いていないという意味で、チェックがそれらを再アップロードします。

**RcloneView Mobile を入手** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone と Android

| | Android | iPhone |
|---|---|---|
| バックグラウンドバックアップ | フォアグラウンドサービス。バッテリー使用を **Unrestricted** に設定 | アプリがいつ動けるかは iOS が決めるため、アップロードの大半はアプリを開いている間に行われる |
| 写真へのアクセス | 位置情報付きのオリジナルを読み取る | 限定アクセスを許可した場合は "Only the photos you selected will be backed up" |
| PLUS の入手 | ライセンスキー、または RcloneView Desktop からの QR インポート | アプリ内購入、ライセンスキー、または QR インポート |

## さらに進める

- **Free up space**(PLUS、Media Backup 内)は、各写真が NAS のコピーと一致した後でのみスマホから削除します。Android 11+ が必要です。**Start check** をタップし、`Remove {count} ({size})` をタップします。削除した項目はシステムのゴミ箱とアプリの **Trash** に30日間残ります。
- **オフサイトのコピー:** **Sync** タブの Sync ジョブ(PLUS)で、NAS の `phone-backup` を Backblaze B2 などのクラウドにコピーできます。保存先で何も削除されないよう、操作として **Backup** を選んでください。

## 失敗したとき

| 症状 | 原因 | 解決策 |
|---|---|---|
| **Save and verify** が失敗する | アドレス、ポート、パスワードが間違っているか、ファイルサービスがオフ | DSM でサービスを確認し、同じユーザーでパソコンからログインしてみる |
| 外出中にアップロードが失敗する | NAS のアドレスが自宅ネットワークのアドレス | 帰宅後に **Retry** をタップするか、**Only on Wi-Fi** をオンにして追いつかせる |
| 画面オフでアップロードが止まる | バッテリー管理がアプリを一時停止した | バッテリー使用を **Unrestricted** に設定 |
| "Media backup is a PLUS feature" | スマホに PLUS ライセンスがない | **Register license**、または RcloneView Desktop から QR をインポート |
| 一部の項目に失敗理由が表示される | ユーザーにフォルダーへの書き込み権限がない | DSM ユーザーに共有フォルダーの読み取り/書き込み権限を与え、**Retry** をタップ |

## FAQ

**スマホで写真を削除すると、NAS からも消えますか?** いいえ。Media Backup はコピーするだけです("We never delete cloud files")。

**Live Photos は残りますか?** 静止画のみがバックアップされます。

## 無料の機能と PLUS が必要な機能

- NAS の追加、デスクトップからの QR インポート、ファイルの閲覧: 無料。
- Media Backup と Check backup integrity: PLUS。
- Free up space: PLUS(Android 11+)。
- Sync タブの Sync ジョブ: PLUS。

iPhone: PLUS はアプリ内購入で購入します。Android: ライセンスキー、または RcloneView Desktop からの QR インポートで有効化します。[料金](https://rcloneview.com/src/pricing.html)を参照してください。

## 次のステップ

写真が NAS にそろったら、家の外にもコピーを置きましょう。[自宅での 3-2-1 バックアップ: NAS とクラウド1つ](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)で、パソコンから設定できます。

**RcloneView Mobile を入手** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**出典:** [rclone SMB](https://rclone.org/smb/) · [rclone SFTP](https://rclone.org/sftp/) · [rclone WebDAV](https://rclone.org/webdav/) · [Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server)

---

**関連ガイド:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [自宅での 3-2-1 バックアップ: NAS とクラウド1つをデスクトップから設定](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [RcloneView Mobile: 自分のクラウドでスマホをバックアップ・ストリーミング・同期](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Synology → クラウドを簡単に: RcloneView でオフサイトバックアップと同期](https://rcloneview.com/support/blog/synology-to-cloud-backup-with-rcloneview)

<CloudSupportGrid />
