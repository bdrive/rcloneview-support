---
slug: create-google-drive-client-id-for-rclone-step-by-step-rcloneview
title: "rclone 用の Google Drive クライアント ID を自分で作成する — ステップバイステップ (2026)"
authors:
  - tayson
description: "rclone 用の Google Drive クライアント ID をステップバイステップで作成し、RcloneView の New Remote または Edit Remote に貼り付けて、一覧表示の遅さや 403 エラーを回避しましょう。"
keywords:
  - rclone 用 Google Drive クライアント ID 作成
  - rclone Google Drive クライアント ID
  - rclone client_id client_secret
  - Google Drive OAuth クライアント rclone
  - rclone Google Drive 403
  - rclone 共有クライアント ID 遅い
  - Google Drive API 認証情報 rclone
  - RcloneView Google Drive 設定
  - rclone GUI Google Drive
tags:
  - RcloneView
  - google-drive
  - rclone
  - guide
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# rclone 用の Google Drive クライアント ID を自分で作成する — ステップバイステップ (2026)

> 個人の OAuth クライアント ID を使うと、Google Drive のリモートは他のすべての rclone ユーザーと共有するのではなく、独自の API クォータを持てます。

コマンドラインで rclone を使っているなら、Google Drive の一覧表示が非常に遅くなったり、403 エラーで失敗したりした経験があるでしょう。よくある原因は rclone の共有クライアント ID で、その API クォータは自分のクライアント ID を設定していないすべてのユーザーで共有されています。RcloneView は同じ rclone エンジンと同じ `rclone.conf` を使うため、解決方法も同じです。クライアント ID を一度作成し、リモートに入力するだけです。RcloneView は Windows、macOS、Linux で 90 以上のプロバイダーを 1 つのウィンドウからマウントして同期でき、Drive のリモートがまだ共有 ID を使っている場合は知らせてくれます。

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## RcloneView が空の client_id を警告する理由

現在の RcloneView ビルド(バージョン 1.7 以降 — 表示されない場合はアップデートしてください)では、Google Drive リモートの `client_id` フィールドが空のとき、**New Remote** と **Edit Remote** に通知が表示されます。rclone の共有クライアント ID は遅くなったり 403 を返したりする可能性がある、という内容です。その横には **How to create your own client ID** リンクがあり、`rclone.org/drive/#making-your-own-client-id` にある rclone の公式ガイドを開きます。RcloneView は独自の検証済みクライアント ID を同梱していません — 作成した認証情報はあなたの Google アカウントに属します。

この通知は **Media streaming** の種類で作成した Google Drive マウントにも表示されます。その場合、一覧表示の遅さはまず再生のカクつきとして現れます。

<img src="/support/images/en/blog/new-remote.png" alt="Google Drive リモートを追加する RcloneView の New Remote ダイアログ" class="img-large img-center" />

## Google Cloud Console での手順

rclone のガイドが正式な参照先です。概要は次のとおりです。

1. Google Cloud Console にサインインし、新しいプロジェクトを作成します(または既存のプロジェクトを選択します)。
2. そのプロジェクトで **Google Drive API** を有効にします。
3. OAuth 同意画面を構成し、自分の Google アカウントをユーザーとして追加し、rclone に必要な Drive スコープを追加します。
4. 種類が **Desktop app** の **OAuth client ID** を作成します。
5. **client ID** と **client secret** をコピーします。

Google はこれらの画面を頻繁に変更するため、古いスクリーンショットではなく rclone ガイドの最新の表記に従ってください。

## RcloneView に認証情報を貼り付ける

**Remote Manager** を開いて Google Drive リモートを選び **Edit** をクリックするか、**New Remote** で新しいリモートを作成します。`client_id` と `client_secret` に値を入力して保存し、ブラウザーウィンドウで再認証します。`client_id` が入力されると通知は消えます。

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="RcloneView のエクスプローラーパネルで Google Drive と別のクラウドを並べて開いた画面" class="img-large img-center" />

RcloneView がどの設定ファイルを編集しているか分からない場合は、Remote Manager の **Where are my remotes saved?** が `rclone.conf` のパスを無料で表示します。CLI マシンからリモートを持ち込むには、**Import remotes from a file**(PLUS — 14 日間の無料トライアルに含まれます。Remote Import & Export には独自の 7 日間トライアルもあります)が各リモートを比較し、Keep mine、Use imported、Keep both から選べるようにします。

## 大きな Drive ジョブを安全に実行する

個人のクライアント ID で共有クォータのボトルネックはなくなりますが、Google の 1 日あたり約 750 GB のアップロード上限は引き続き適用されます。RcloneView は何日も再試行し続ける代わりに「Google Drive daily upload limit reached」でジョブを停止し、後で再実行するとすでにコピー済みのファイルはスキップされます。**Job Scheduling**(PLUS)を使えば、完了するまで毎日コピーを再実行できます。手動実行と **Dry Run** は引き続き無料です。

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="定期的な Google Drive コピージョブのための RcloneView のジョブスケジュール設定ステップ" class="img-large img-center" />

<img src="/support/images/en/howto/rcloneview-basic/mount-from-remote-explorer.png" alt="RcloneView のリモートエクスプローラーから Google Drive フォルダーをマウントする" class="img-large img-center" />

## はじめに

1. [rcloneview.com](https://rcloneview.com/src/download.html) から **RcloneView をダウンロード**します。
2. rclone のガイドに従って、Google Cloud Console で Desktop app の OAuth クライアントを作成します。
3. New Remote または Edit Remote に `client_id` と `client_secret` を貼り付け、再認証します。
4. ドライブを閲覧し、Dry Run を実行してから、コピーまたは同期ジョブを開始します。

Google Cloud Console での短い設定だけで、独自のクォータで応答する Drive リモートが手に入ります。

---

**関連ガイド:**

- [Google Drive の 403 エラーとレート制限を解決する:RcloneView による実践ガイド](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview)
- [RcloneView で Rclone の設定をバックアップ・移行・管理する方法](https://rcloneview.com/support/blog/backup-migrate-rclone-config-rcloneview)
- [RcloneView で Windows と macOS に Google Drive をローカルドライブとしてマウントする](https://rcloneview.com/support/blog/mount-google-drive-local-drive-rcloneview)

<CloudSupportGrid />
