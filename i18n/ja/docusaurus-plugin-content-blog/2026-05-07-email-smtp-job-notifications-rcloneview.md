---
slug: email-smtp-job-notifications-rcloneview
title: "メールSMTPジョブ通知 — RcloneViewで同期状況を常に把握"
authors:
  - tayson
description: "独自のSMTPサーバーを使ってRcloneViewのメール通知を無料で設定し、同期ジョブ完了アラートを受信、複数の受信者に通知し、無人バックアップジョブをメールで監視する方法。"
keywords:
  - RcloneView メール通知
  - SMTP 同期通知
  - クラウド同期 メールアラート
  - ジョブ通知 SMTP
  - バックアップ監視 メール
  - RcloneView 無料メール通知
  - 同期完了アラート
  - rclone メール通知
tags:
  - RcloneView
  - feature
  - automation
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# メールSMTPジョブ通知 — RcloneViewで同期状況を常に把握

> RcloneViewは、独自のSMTPサーバーを通じてすべての同期ジョブの結果をメールで送信できます。どのライセンスでも無料なので、手動で確認しなくても、チームはバックアップの完了(または失敗)を常に把握できます。

クラウド同期やバックアップジョブをスケジュール実行することは、自動化の半分にすぎません。もう半分は、アプリケーションを開いてジョブ履歴を手動で確認しなくても結果を知ることです。RcloneViewは独自のSMTPサーバーによるメール通知を無料で提供しており、ジョブが完了した瞬間に同期状況のメッセージを受信トレイに直接届けます。PLUSユーザーは、SMTP設定が不要なRcloneView Email Relayサービスを代わりに使うこともできます。これにより、個人でもチームでも無人バックアップの監視が実用的になります。

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## RcloneViewでのSMTP設定

メール通知を設定するには、**Settings**を開き、**Interfaces & Notifications**タブの**Email notifications**セクションへ移動します。**Send email when job completes**をオンにし、**Email Service Type**を選択します。**Own SMTP Server**(既定値、全ユーザー無料)または**RcloneView Email Relay Service**(PLUS専用、SMTP設定不要)のいずれかです。独自のサーバーを使う場合は、**SMTP Settings**に以下を入力してください。

- **SMTP host**: メールプロバイダーの送信メールサーバー(例: Gmailの場合は`smtp.gmail.com`、または組織のExchange/SMTPサーバー)。
- **ポート**: 通常はSTARTTLS(推奨)の場合はポート**587**、SSLの場合はポート465です。ポート25は多くのコンシューマー環境やクラウド環境でブロックされていることが多いため、避けてください。
- **Username**と**Password / App key**: メールのログイン名と、そのパスワードまたはアプリ専用パスワード。Gmailの場合、アカウントで2FAが有効になっている場合はアプリパスワードを使用してください。
- **From email address**: 通知メールに表示される送信者アドレス。

詳細を入力したら、**Send test email**をクリックしてテストメールを送信し、本番の通知で使用する前にSMTP接続が機能することを確認してください。

<img src="/support/images/en/captures/macos/email-notifications-mac-dark-01.png" alt="Email notifications in RcloneView Settings with Send email when job completes turned on and Own SMTP Server selected" class="img-large img-center" />

## 受信者とサイズしきい値を設定する

SMTP設定の下にある**Notification recipients**に、通知先のメールアドレスを追加します。アドレスを入力してEnterを押すかAddをクリックすれば、複数のアドレスを追加できます。受信者リストはジョブごとではなく全体共通の設定です。どのジョブが終了しても、リスト上のすべてのアドレスに「[RcloneView] SUCCESS — …」(またはFAILED、PARTIAL、CANCELLED)のような件名で結果メールが送られます。

**Only send email for jobs larger than**にMBまたはGB単位のサイズを指定することもできます。このサイズより小さいジョブではメールは送信されません。受信者リストと同様に、このしきい値もすべてのジョブに適用されます。これは頻繁に実行され、変更がないまま完了することが多いジョブに便利です。実質的な変化があったときだけ通知を受け取ることで、アラート疲れを軽減できます。

<img src="/support/images/en/captures/macos/email-notifications-mac-dark-02.png" alt="SMTP settings, notification recipients, and the Only send email for jobs larger than threshold in RcloneView Settings" class="img-large img-center" />

## メール通知のユースケース

**無人バックアップの監視**が主なユースケースです。ローカルファイルをBackblaze B2へ毎晩バックアップするようスケジュールしている場合、自分のアドレス宛にメール通知を設定します。ネットワーク障害、認証情報の問題、またはディスクの容量不足でジョブが失敗した場合、復旧作業中に何週間も後になって問題を発見するのではなく、翌朝に失敗メールを受け取ることができます。

**チームでの状況共有**も同様に価値があります。共有クラウド同期ジョブが完了したとき(例えば、共有プロジェクトフォルダをAmazon S3へ週次同期する場合)、チーム全体に通知することで、誰もRcloneViewにログインすることなく同期が最新であることを確認できます。メンバー各自のアドレスやチーム共有のメールボックスを受信者リストに追加すれば、全員が同じジョブ結果を受け取れます。

<img src="/support/images/en/howto/rcloneview-basic/job-history.png" alt="Job history in RcloneView listing completed sync jobs" class="img-large img-center" />

## はじめに

1. [rcloneview.com](https://rcloneview.com/src/download.html)から**RcloneViewをダウンロード**します。独自のSMTPサーバーによるメール通知はFreeライセンスでも使えます。Email Relayサービスとジョブのスケジュール実行にはPLUS(14日間の無料トライアルに含まれます)が必要です。
2. **Settings** → **Interfaces & Notifications**を開き、**Send email when job completes**をオンにして、**Own SMTP Server**を選択したままにします。
3. SMTPホスト、ポート587、ユーザー名、送信元アドレス、パスワードまたはアプリキーを入力し、**Send test email**をクリックして接続を確認します。
4. **Notification recipients**に通知先のメールアドレスを追加します。
5. 必要に応じて**Only send email for jobs larger than**を設定し、重要なデータが移動したときのみ通知が発生するようにします。

RcloneViewのメール通知は、独自のSMTPサーバーがあれば無料で使え、自動バックアップ監視のループを完結させます。クラウド同期ジョブが正常に実行されているという安心感を得られ、正常に実行されていない場合はすぐにアラートを受け取ることができます。

---

**関連ガイド:**

- [RcloneViewによる同期完了の通知アラート](https://rcloneview.com/support/blog/notification-alerts-sync-complete-rcloneview)
- [RcloneViewで毎日のクラウドバックアップを自動化する](https://rcloneview.com/support/blog/automate-daily-cloud-backups-with-rcloneview)
- [RcloneView Telegramリモートコントロール](https://rcloneview.com/support/blog/rcloneview-telegram-remote-control)

<CloudSupportGrid />
