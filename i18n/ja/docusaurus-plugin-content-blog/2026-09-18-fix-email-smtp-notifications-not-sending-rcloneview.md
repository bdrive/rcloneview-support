---
slug: fix-email-smtp-notifications-not-sending-rcloneview
title: "メール SMTP 通知が送信されない問題を修正 — RcloneView トラブルシューティングガイド"
authors:
  - morgan
description: "送信されない RcloneView のメール SMTP 通知を修正します。ジョブアラートのポートブロック、認証エラー、しきい値の設定ミスを解決します。"
keywords:
  - RcloneView メール通知 修正
  - SMTP 通知が送信されない
  - RcloneView メールアラートエラー
  - SMTP 認証失敗
  - 同期ジョブ通知 トラブルシューティング
  - ポート587 ブロック SMTP
  - バックアップアラート未受信
  - RcloneView メール通知設定
tags:
  - RcloneView
  - troubleshooting
  - automation
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# メール SMTP 通知が送信されない問題を修正 — RcloneView トラブルシューティングガイド

> RcloneViewのメール通知が届かなくなった場合、原因はほぼ常にSMTP設定、ポートのブロック、または高すぎる転送しきい値です — それぞれを診断して修正する方法を解説します。

メールアラートは実際に届いて初めて役立ちます。スケジュールされたバックアップが静かに失敗し、通知が受信トレイに届かない場合、無人監視の意味そのものが失われます。RcloneViewのSMTP通知システムは、間違えやすいいくつかの設定に依存しており、このガイドではジョブアラートが再び確実に機能するように、最も一般的な失敗ポイントを解説します。

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## 認証とホストのエラー

無音の通知失敗の最も多い原因は、SMTP認証の誤りです。メールプロバイダーがアプリ専用パスワードを要求する場合(二要素認証が有効なGmailやMicrosoft 365アカウントで一般的)、通常のアカウントパスワードを入力すると、フィールドが明確なエラーなくその値を受け付けても接続に失敗します。プロバイダーのセキュリティ設定からアプリパスワードを生成し、代わりに使用してください。

**SMTP host**フィールドも再確認してください — `smtp.gmial.com`のようなタイプミスや、SMTPホストの代わりにプロバイダーのIMAPホストを使用すると接続が失敗します。認証情報を修正した後は、実際のジョブに設定を使用する前に必ず**Send test email**をクリックしてください。これにより認証の問題と受信者・しきい値の問題を切り分けられます。

<img src="/support/images/en/captures/macos/email-notifications-mac-dark-02.png" alt="SMTP host, port, username, from email address, and Password / App key fields in RcloneView email notification settings" class="img-large img-center" />

## ポートのブロックとネットワークの問題

RcloneViewはSMTP配信にSTARTTLSを使用する**ポート587**を推奨しています。送信を制限するファイアウォールルールを持つネットワーク(企業ネットワーク、一部のVPSプロバイダー、特定の住宅用ISPで一般的)でRcloneViewを実行している場合、ポート587(特にポート25)が完全にブロックされ、明確なエラーではなくテストメールがタイムアウトすることがあります。

テストが認証エラーを返す代わりに一貫してタイムアウトする場合、問題はほぼ間違いなく認証情報レベルではなくネットワークレベルです。プロバイダーが対応していればポート465(SSL)への切り替えを試すか、ネットワーク管理者にアウトバウンドSMTPトラフィックが許可されているか確認してください。メールはrcloneではなくRcloneViewアプリ自体が送信します。外部rcloneに接続している場合でも、アプリが動作しているコンピューターから送信されるため、そのコンピューターのネットワークでアウトバウンドSMTPが許可されている必要があります。

<img src="/support/images/en/captures/macos/email-notifications-mac-dark-01.png" alt="Email Service Type with Own SMTP Server selected and SMTP host and port fields in RcloneView Settings" class="img-large img-center" />

## しきい値と受信者の設定ミス

SMTPが接続してテストが成功するのに、実際のジョブの通知が届かない場合は、**Only send email for jobs larger than**の設定を確認してください。このしきい値(MBまたはGB単位)はすべてのジョブに適用されます — 頻繁に実行され、データ移動がほとんどないジョブでアラート疲れを軽減するのに役立ちますが、逆に数ファイルしか転送しないジョブはしきい値を下回り、メールがまったく生成されないことがあります。これが原因かどうかを確認するために、一時的にしきい値を下げるか削除してください。

同じセクションの**Notification recipients**に入力されたアドレスも確認してください。受信者は全体で1つのリストで、ジョブごとの受信者設定はありません。そのため、リストが空だったりアドレスにタイプミスがあったりすると、どのジョブのアラートもその受信トレイには届きません。次に**Email Service Type**を確認してください。**RcloneView Email Relay Service**はPLUSが必要なため、Freeライセンスで選択しているとメールは送信されません。**Own SMTP Server**(無料)に切り替えるか、PLUSを有効化してください。最後に、手動実行ではメールが届くのにスケジュール実行では届かない場合は、ジョブのスケジュール実行自体がPLUS機能なので、PLUSライセンスが有効か確認してください。

<img src="/support/images/en/howto/rcloneview-basic/job-history.png" alt="Checking job history for a completed sync job in RcloneView" class="img-large img-center" />

## はじめに

1. まだダウンロードしていない場合は[rcloneview.com](https://rcloneview.com/src/download.html)から**RcloneViewをダウンロード**し、**Settings** → **Interfaces & Notifications** → **Email notifications**を開きます。
2. プロバイダーがアプリ専用パスワードを要求する場合はそれを使用してSMTP認証情報を再入力し、**Send test email**をクリックします。
3. テストがタイムアウトする場合は、ポート587からポート465に切り替えるか、アウトバウンドSMTPをブロックしているファイアウォールルールを確認します。
4. **Notification recipients**のリストと**Only send email for jobs larger than**のしきい値を確認し、PLUSがない場合は**Own SMTP Server**が選択されていることを確認します。

SMTP認証情報、ネットワークアクセス、通知設定がすべて確認できれば、メール通知はバックグラウンドで実行されるすべてのスケジュール同期にとって信頼できる安全網になります。

---

**関連ガイド:**

- [メールSMTPジョブ通知 — RcloneViewで同期状況を常に把握](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [RcloneViewでクラウド同期の通知とアラートを設定する](https://rcloneview.com/support/blog/notification-alerts-sync-complete-rcloneview)
- [スケジュール同期が実行されない問題を解決 — RcloneViewの自動クラウドジョブをトラブルシューティング](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview)

<CloudSupportGrid />
