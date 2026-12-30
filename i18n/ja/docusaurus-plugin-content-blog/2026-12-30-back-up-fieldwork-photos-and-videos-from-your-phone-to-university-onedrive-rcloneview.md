---
slug: back-up-fieldwork-photos-and-videos-from-your-phone-to-university-onedrive-rcloneview
title: "フィールドワークの写真と動画をスマホから大学の OneDrive に自動バックアップする — そして確認まで"
authors:
  - kai
description: "RcloneView Mobile で、フィールドワークの写真と動画をスマホから大学の OneDrive にバックアップします。日付別フォルダー、Wi-Fi のルール、整合性チェックまで説明します。"
keywords:
  - フィールドワークの写真と動画をスマホから大学の OneDrive に自動バックアップ
  - フィールドワーク 写真 バックアップ
  - スマホの写真を大学の OneDrive にバックアップ
  - スマホの研究データ バックアップ
  - OneDrive 職場または学校アカウント 写真 バックアップ
  - 調査写真 日付別フォルダー クラウド バックアップ
  - スマホ写真のバックアップを確認 OneDrive
  - Need admin approval OneDrive 大学
  - RcloneView Mobile Media Backup
tags:
  - RcloneView
  - mobile
  - backup
  - onedrive
  - university
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# フィールドワークの写真と動画をスマホから大学の OneDrive に自動バックアップする — そして確認まで

:::tip[クイックアンサー]

- RcloneView Mobile の **Media Backup** (PLUS) で、大学の OneDrive のフォルダーを保存先に指定します。新しい写真と動画が日付別フォルダーにアップロードされ、**Check backup integrity** (PLUS) がスマホとクラウドを比較します。
- スマホでの 4 つのステップで、出発前に済ませます。大学のアカウントでは、IT 部門によるアプリの承認が必要な場合があります。iPhone では、アップロードの大半はアプリを開いている間に行われます。
- OneDrive の追加と閲覧は無料です。iPhone: アプリ内課金。Android: ライセンスキー、または RcloneView Desktop からの QR インポート。[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

コドラート、発掘トレンチ、インタビュー場所、計器の値をスマホで撮影し、何日もの間、そのスマホにしかコピーがない状態が続きます。これらのファイルを、大学が提供するストレージに、野帳と照合できるよう日付別に保存したいはずです。そして、スマホを濡れたポケットに戻す前に、抜けがないという証拠も欲しいところです。

<!-- truncate -->

## 調査に出発する前に

- **データ管理計画を確認する。** 調査写真をクラウドに置いてよいかどうかは、所属機関のデータ分類によって決まります。まずデータ管理計画を確認するか、研究データの担当部署に問い合わせてください。個人を特定できる人物や、機微な場所には特に注意が必要です。ファイルは元の形式でアップロードされ、Android では埋め込まれた位置情報も含まれます。
- **学内で OneDrive のサインインを試す。** 多くの大学は、職場または学校アカウントに接続できるアプリを制限しています。IT 部門の承認が必要なら、調査拠点ではなく今週のうちに知っておきたいものです。
- **何がバックアップされるかを知っておく。** Media Backup (PLUS) は、アルバム 1 つではなく、スマホのフォトライブラリ全体を対象にします。個人の写真を除外する必要がある場合は、下の「個人の写真を除外する」をご覧ください。
- **音声録音は別に計画する。** 写真でも動画でもないため、Media Backup の対象外です。無料の手動の方法を FAQ で紹介しています。
- iOS 15 以降、または Android 7.0 以降の**スマホ**と、PLUS ライセンス。

## 設定する

### ステップ 1 — アプリをインストールして PLUS を有効化

1. Google Play または App Store から **RcloneView: Photo Backup** をインストールします。
2. iPhone では、アプリ内で PLUS を購入します。Android では、**Settings** を開き、**Register license** にメールアドレスとライセンスキーを入力するか、RcloneView Desktop からの QR インポートでライセンスを引き継ぎます。

**Settings** に、"Using RcloneView for free" の代わりにライセンスの状態が表示されるはずです。

### ステップ 2 — 大学の OneDrive を接続する

1. **Add manually** をタップし、**Add a cloud** の一覧で `OneDrive` を検索します。
2. 個人のアカウントと混同しない名前を付けます。例: `Uni OneDrive`。
3. アプリ内で開く Microsoft のページで大学のアドレスを使ってサインインし、所属機関のいつもの認証を済ませます。

**Home** タブの "My clouds" に `Uni OneDrive` が表示されるはずです。開いて、見覚えのあるフォルダーかどうか確認してください。

代わりに Microsoft が "Need admin approval" や "Approval required" を表示したら、そこで止めます。Microsoft の[同意の概要](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview)が説明しているとおり(2026 年 12 月時点)、ユーザーが許可できるアプリは大学が決めており、アプリ側の設定では変えられません。スクリーンショットを[このメッセージの解説](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)と一緒に IT 部門に送ってください。断られた場合は、どのストレージに対応しているかを尋ねましょう。アプリは、Google Drive や、研究室のマシンのような SFTP サーバーを含む 68 のクラウドに直接接続します。

### ステップ 3 — フォルダーと日付の構成を選ぶ

1. **Media Backup** タブを開き、紹介画面を進めて、写真と動画へのアクセスを許可します。
2. "Where do we back up?" で `Uni OneDrive` を選びます。
3. **Backup folder path** に `Fieldwork/phone-photos` のようなプロジェクトフォルダーを入力するか、**Browse folders** をタップして選びます。**Continue** をタップします。

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile の Where do we back up? 画面。デモ用 WebDAV リモートが選択され、ほかに 3 つのデモ用リモート、media-backup と入力された Backup folder path 欄、Browse folders、パスのプレビュー、Continue ボタンがある" class="img-phone img-center" />

パス欄の下のプレビューに、ファイルの保存場所が表示されます。スクリーンショットのデモ用リモートの代わりに、あなたのリモートが表示されます。アプリのバックアップ先は 1 つだけなので、プロジェクトの記録を保管すべきアカウントを選んでください。

4. "Folder layout" で **Year / Month / Day folders** を選び、**Continue** をタップします。

"Backup rules" 画面が表示されるはずです。1 日 1 フォルダーにしておくと、写真を日付入りの野帳のページとすばやく照合できます。

### ステップ 4 — ルールを設定して開始する

1. モバイルデータが少ない、または高い場合は、"Backup rules" で **Only on Wi-Fi** をオン(既定値)のままにします。
2. **Minimum battery** を設定します。既定値は 30% です。スマホを GPS としても使うなら上げてください。
3. **Photos** と **Videos** はオンのままにします。**Screenshots** は、アプリの測定値や地図をスクリーンショットで残す場合だけオンにします。
4. **Start backup** をタップします。

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="RcloneView Mobile の Backup rules 画面。Only on Wi-Fi がオン、Minimum battery が 30%、Photos と Videos がオン、Screenshots がオフで、Start backup ボタンがある" class="img-phone img-center" />

"Looking through your media" に続いて、アップロードの進行状況が表示されるはずです。既存の写真も含まれるので、初回は自宅で終わらせ、調査中は新しいファイルだけが残るようにしましょう。

## 調査地で

バックアップは待たされるものと考えてください。接続が不安定だと一時停止し、ルールの条件がそろうと再開しますが、町に戻るまで終わらないこともあります。下の確認が通るまでは、スマホにあるものが唯一のコピーだと考えてください。

- **毎晩:** 調査拠点や宿の Wi-Fi に接続し、充電しながらアプリを開きます。
- **iPhone:** アップロード中はアプリを開いたままにします。アプリがバックグラウンドで動作できるタイミングは iOS が決めます。
- **Android:** アプリのバッテリー使用を **Unrestricted** に設定し、スマホのバッテリー管理がバックアップを止めないようにします。
- **何日もオフラインだった後:** "Backup hasn't progressed for a day" と表示されることがあります。これはリマインダーであり、データが失われたわけではありません。

## うまくいったことを確認する

1. **Media Backup** タブで、**Pending** と **Errors** がどちらも 0 であることを確認します。
2. 同じタブで **Check backup integrity** (PLUS) をタップします。アプリがスマホのメディアをクラウドと比較します。同じチェックは、"Backup settings" に **Run check now** としてもあります。
3. **Home** タブで `Uni OneDrive` を開き、覚えている日のフォルダーを確認します。

<img src="/support/images/en/captures/ios/backup-integrity-check-ios-dark-01.png" alt="整合性チェック後の RcloneView Mobile の Media backup 画面。48 件中 48 件が完了、Pending 0、Errors 0、All items verified (48) というメッセージが表示されている" class="img-phone img-center" />

"All items verified" と件数が表示されるはずです。"Missing files detected" と出た場合は、アプリがその項目を再アップロードします。Wi-Fi に接続したままにし、その後もう一度チェックしてください。長期のプロジェクトでは、"Backup settings" で **Monthly auto check** をオンにします。

**RcloneView Mobile を入手** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## 個人の写真を除外する

- **iPhone:** iOS が写真へのアクセスを求めたら、選択した写真だけを許可します。するとアプリに "Only the photos you selected will be backed up" と表示され、**Change selection** で追加できます。毎日の調査写真は、自分で追加する必要があります。
- **どちらのスマホでも:** アップロードしたくない個々の項目には **Exclude from backup** を使います。
- **専用端末:** 私的なものが入っていないプロジェクト用のスマホを使えば、この問題は起きません。

## iPhone と Android

| | iPhone | Android |
|---|---|---|
| バックグラウンドでのバックアップ | iOS が許可したとき。アップロードの大半はアプリを開いているときに行われる | 動作し続ける。一部のスマホではバッテリー使用を **Unrestricted** にする必要がある |
| Live Photos | 静止画だけがバックアップされる | — |
| PLUS の入手方法 | アプリ内課金 | ライセンスキー、または RcloneView Desktop からの QR インポート |

## うまくいかないとき

| 症状 | 原因 | 対処法 |
|---|---|---|
| サインイン時に "Need admin approval" | 大学が接続できるアプリを制限している | IT 部門に承認を依頼するか、大学が対応しているストレージを使います |
| キャンプで何もアップロードされない | Wi-Fi がない、またはバッテリーが設定した最小値を下回っている | 充電して Wi-Fi に接続します。**Only on Wi-Fi** をオフにするのは、データ容量に余裕がある場合だけにしてください |
| サインインのメッセージが出てアップロードが止まる | 大学のログインの有効期限が切れた | **Re-authenticate** をタップして、もう一度サインインします |
| **Errors** に項目が表示される | 接続が切れた、またはクラウドがファイルを拒否した | 表示された理由を読み、**Retry** をタップします |

## FAQ

**インタビューの録音はどうバックアップしますか?** スマホのファイルに保存または書き出し、**Home** タブで `Uni OneDrive` のプロジェクトフォルダーを開いて、**Files** でアップロードします。無料ですが、手動です。

**スマホから写真を削除すると、OneDrive からも消えますか?** いいえ。アプリには "We never delete cloud files" と明記されています。

**OneDrive にコピーが 1 つあれば十分ですか?** 二度と収集できないデータなら、十分ではありません。研究室のサーバーや別のクラウドなど、同じアカウントに依存しない場所に 2 つ目のコピーを置いてください。「次のステップ」のリンクで方法の 1 つを紹介しています。

## 無料の機能と PLUS が必要な機能

- OneDrive の追加、閲覧、手動でのファイルのアップロード: 無料
- Media Backup: PLUS
- Check backup integrity: PLUS

iPhone: PLUS はアプリ内課金です。Android: ライセンスキー、または RcloneView Desktop からの QR インポート。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

デスクに戻ったら、2 つ目のコピーを作りましょう: [研究データをオフサイトにバックアップし、チェックサムで確認する](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview)。そこで RcloneView Desktop を使っているなら、QR 1 つですべてのリモートをスマホに取り込めます。PLUS ライセンスは 1 つで両方のアプリに使えます。

**RcloneView Mobile を入手** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**出典:** [Microsoft: ユーザーと管理者の同意](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview)

---

**関連ガイド:**

- [自動ログイン(OneDrive、Box など)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [OneDrive for Business の接続時に表示される "Need admin approval"](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)
- [研究データをオフサイトにバックアップし、チェックサムで確認する](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview)
- [コマンドラインを使わずに大学の HPC や研究室のサーバーからファイルをコピーする](https://rcloneview.com/support/blog/copy-files-from-a-university-hpc-or-lab-server-without-the-command-line-rcloneview)

<CloudSupportGrid />
