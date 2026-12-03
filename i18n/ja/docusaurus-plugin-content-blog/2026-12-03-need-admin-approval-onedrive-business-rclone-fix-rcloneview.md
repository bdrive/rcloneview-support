---
slug: need-admin-approval-onedrive-business-rclone-fix-rcloneview
title: "OneDrive for Business 接続時の \"Need admin approval\" — 管理者の同意または独自アプリで解決"
authors:
  - morgan
description: "OneDrive for Business を rclone または RcloneView に接続するときの \"Need admin approval\" を解決します：テナント管理者の同意、または独自の Entra アプリ登録。"
keywords:
  - 'OneDrive for Business 接続時の "Need admin approval"'
  - rclone OneDrive Need admin approval
  - OneDrive for Business rclone 管理者の同意
  - Microsoft Entra 管理者の同意を付与 rclone
  - rclone OneDrive 独自クライアント ID テナント
  - rclone onedrive auth_url token_url テナント ID
  - OneDrive Business アプリ登録 シングルテナント
  - 管理者同意ワークフロー Approval required
  - RcloneView OneDrive for Business
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - microsoft-365
  - enterprise
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# OneDrive for Business 接続時の "Need admin approval" — 管理者の同意または独自アプリで解決

:::tip[クイックアンサー]

- このメッセージは rclone ではなく Microsoft 365 テナントから出ています。ユーザーが自分でアプリに同意できない設定です。テナント管理者がアプリに同意を付与するか、組織独自のアプリを登録してその ID を渡す必要があります。
- 方法 A は管理者の操作 1 回と再試行 1 回です。方法 B は Microsoft Entra での短いアプリ登録と、RcloneView の **Show advanced options** にある 4 つのフィールドの入力で、ターミナルは不要です。
- リモートの追加、閲覧、手動の Copy または Sync ジョブは無料です。その後のバックアップのスケジュール化はジョブスケジュール（PLUS）です。

:::

あなたが IT 管理者、または管理者に依頼する立場だとします。同僚が OneDrive for Business リモートを追加すると、ブラウザーで Microsoft のサインインが開きますが、同意画面ではなく "Need admin approval" が表示されます。同じアカウントの他のアプリは動くので、rclone が壊れているように見えます。そうではありません。テナントの同意ポリシーが役目を果たしているだけで、解決策は Microsoft Entra 管理センターにあります。

<!-- truncate -->

## "Need admin approval" の意味

OneDrive リモートで **Add Remote** をクリックすると、rclone は Microsoft の OAuth サインインを開き、委任された Microsoft Graph のアクセス許可を要求します。rclone の [OneDrive ドキュメント](https://rclone.org/onedrive/)によると、既定の要求は `Files.Read Files.ReadWrite Files.Read.All Files.ReadWrite.All Sites.Read.All offline_access` です。`client_id` を設定しない場合、rclone はすべての rclone ユーザーが共有するクライアント ID を使います。

2026 年 12 月時点で、Microsoft の[同意の概要](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview)は、ユーザーが同意できるのを確認済み発行元のアプリまたはテナントに登録されたアプリに限り、さらに管理者が低影響に分類したアクセス許可に限る、あるいはまったく同意させない、といったテナント設定を説明しています。アプリまたはアクセス許可がこのポリシーから外れると、ユーザーには "Need admin approval" が表示されます。管理者同意ワークフローが有効な場合は、代わりに **Request approval** ボタン付きの "Approval required" ページが表示されます。

rclone フォーラムのあるユーザーは、大学の管理者から、Microsoft 側の変更で新規設定には承認が必要になり、以前に承認されたリモートは引き続き動作すると言われたと[報告しています](https://forum.rclone.org/t/need-admin-approval-when-setting-up-onedrive-business/53092)。多くの管理者が目にする状況と一致します。既存のリモートは問題なく、新しいリモートは失敗します。

RcloneView はテナントポリシーを回避できず、独自の Microsoft アプリ登録も同梱していません。解決は常に管理者の判断です。

## 原因と対処

| 原因 | 確認方法 | 対処 |
|---|---|---|
| テナントでユーザーの同意がオフになっている | 管理者：**Entra ID** > **Enterprise apps** > **Consent and permissions** にユーザーは同意できないと表示される | 方法 A：管理者がテナント全体の同意を付与、または方法 B |
| ユーザーは確認済み発行元またはテナントに登録されたアプリにのみ同意できる | 同じページに "verified publishers, for selected permissions" オプションが表示される | 方法 B：自社テナントに登録したアプリ |
| 要求されたアクセス許可が低影響に分類されていない | 同意ポリシーはユーザーの同意を許可しているが、選択したアクセス許可のみ | 方法 A（管理者がアクセス許可に同意）または管理者の同意を付与した方法 B |
| 独自アプリに `Sites.Read.All` がない | アプリの **API permissions** に含まれていない | 追加する、または **Show advanced options** で rclone の `disable_site_permission` を `true` に設定（[rclone ドキュメント](https://rclone.org/onedrive/)） |

## 手順どおりに解決する

### ステップ 1 — エラーを再現し、ページの表示を記録する

1. RcloneView で **Remote** タブを開き、**+ New Remote** をクリックして **Microsoft OneDrive** を選びます。
2. **Remote name** を入力します。例：`Work OneDrive`。
3. **Add Remote** をクリックします。ブラウザーで Microsoft のサインインページが開きます。

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-01.png" alt="リモート名 Work OneDrive、Show advanced options、Cancel と Add Remote ボタンがある Add Microsoft OneDrive フォーム" class="img-large img-center" />

4. 職場のアカウントでサインインします。"Need admin approval" が表示されるか、テナントが管理者同意ワークフローを使っている場合は "Approval required" が表示されます。後者では理由を入力して **Request approval** をクリックすると、レビュー担当者にメールが届きます。

ページのスクリーンショットを管理者に送ってください。管理者には表示されたアプリ名が必要です。

### ステップ 2 — 方法 A：管理者がテナント全体の同意を付与する

以下は 2026 年 12 月時点の Microsoft の[管理者の同意を付与する](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent)ガイドに沿った手順です。管理者には少なくとも Cloud Application Administrator ロールが必要です。

1. Microsoft Entra 管理センターにサインインします。
2. **Entra ID** > **Enterprise apps** > **All applications** に移動し、ステップ 1 のアプリ名を検索します。アプリはテナントにすでにプロビジョニングされている場合（たとえばユーザーが同意した後）にのみ表示されます。
3. アプリを開き、**Security** の下の **Permissions** を選択して一覧を確認し、**Grant admin consent** をクリックします。
4. ワークフロー経由で要求が届いている場合は、保留中の要求から承認することもできます（[管理者の同意要求を確認する](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/review-admin-consent-requests)）。

すべての rclone ユーザーと共有されるクライアント ID を持つアプリには同意しない組織も多くあります。断られた場合は方法 B を使ってください。

### ステップ 3 — 方法 B：組織独自のアプリを登録する

管理者は rclone の [Creating Client ID for OneDrive Business](https://rclone.org/onedrive/) の手順に従って、自社テナントにアプリを作成します。

1. Azure ポータルで **App registration** を開き、アプリを作成します。アカウントの種類は **Accounts in this organizational directory only**（Single tenant）を選びます。
2. **Redirect URI** で **Web** を選び、`http://localhost:53682/` と入力します。**Register** をクリックし、**Application (client) ID** をコピーします。
3. **Certificates & secrets** で **New client secret** をクリックし、有効期限を設定して、シークレットの **Value** をすぐにコピーします。後からは表示できません。
4. **API permissions** で **Add a permission** > **Microsoft Graph** > 委任されたアクセス許可をクリックし、`Files.Read`、`Files.ReadWrite`、`Files.Read.All`、`Files.ReadWrite.All`、`offline_access`、`User.Read`、`Sites.Read.All` を追加します。
5. 同じ **API permissions** で **Grant admin consent** をクリックし、ユーザーに再度確認が表示されないようにします。
6. テナント ID（組織のディレクトリ ID）を控えます。

これで 4 つがそろいます：クライアント ID、クライアントシークレット、テナント ID、そしてアプリに付与された同意です。

### ステップ 4 — 方法 B：RcloneView にアプリを入力する

1. 新しいリモートの場合：**Remote** タブ > **+ New Remote** > **Microsoft OneDrive** で **Remote name** を入力し、**Show advanced options** をクリックします。既存のリモートの場合：**Remote** タブ > **Remote Manager** でそのカードの **Edit** をクリックし、**Show advanced options** をクリックします（[Edit Remote Settings](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager) を参照）。
2. フィールドを入力します。

```
client_id     = <Application (client) ID>
client_secret = <client secret Value>
auth_url      = https://login.microsoftonline.com/<TENANT_ID>/oauth2/v2.0/authorize
token_url     = https://login.microsoftonline.com/<TENANT_ID>/oauth2/v2.0/token
```

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-02.png" alt="詳細オプションを表示した Add Microsoft OneDrive：client_id、client_secret、token、auth_url、token_url、client_credentials、region フィールド" class="img-large img-center" />

3. **Add Remote** をクリックし（既存のリモートの場合は **Edit Remote** ダイアログを保存）、ブラウザーで職場のアカウントでサインインします。

独自アプリの同意画面が表示されるか、ステップ 3 で管理者が同意を付与していればプロンプトは表示されず、新しいリモートが Explorer ペインで開きます。

このフォームは `rclone config` が入力するものと同じなので、同じ `rclone.conf` が書き込まれます。違いは、プロンプトに順番に答える代わりに、ラベル付きのフィールドに値を入力する点です。

## 解決したことを確認する

1. Explorer ペインで OneDrive リモートを開き、いくつかのフォルダーを閲覧します。パンくずパスバーにドライブの空き容量が表示されます。
2. 小さなテストを実行します。**Home** タブで **Copy** をクリックし、ローカルフォルダーをソース、OneDrive のテストフォルダーを宛先に選んで **Dry run** をクリックします。プレビューに転送される内容が一覧表示されます。実際にコピーするには **Run** をクリックします。
3. ウィンドウ下部の **Transferring** タブを確認します。コピーが終わると **Completed at** の時刻が表示されます。

<RvCta title="同意は一度で解決、あとは自動化" subtitle="RcloneView はテナント ID、クライアント ID、シークレットを 4 つのフォーム項目にまとめ、同じウィンドウから OneDrive のバックアップジョブを実行します。" bullets={["client_id、auth_url、token_url の詳細フィールド", "コピーのたびに Dry run プレビュー", "ジョブスケジュール（PLUS）で毎晩実行"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 次回に備えて

- **クライアントシークレットの有効期限を管理しましょう。** シークレットが期限切れになると、サインインは再び失敗します。有効期限をチームのカレンダーに入れ、**Edit** > **Show advanced options** で更新します。
- **ミラーリングの前にプレビューしましょう。** Dry run は無料です。ジョブのソースや宛先を変えるたびに使ってください。
- **バックアップをスケジュールしましょう。** ジョブスケジュール（PLUS — 14 日間の無料トライアルに含まれます）は、ジョブダイアログの **Scheduling** ステップからジョブを毎日実行します。[Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution) を参照してください。
- **失敗したら通知を受けましょう。** 自前の SMTP サーバーによるメール通知は無料です。RcloneView Email Relay（PLUS）は SMTP の設定なしで通知を送ります。

## よくある質問

**管理者なしでこのプロンプトを回避できますか？** 通常のサインインではできません。誰が同意できるかはテナントが決め、RcloneView はそれを変えられません。

**自分のアカウントの他のアプリはなぜ動くのですか？** 以前に本人または管理者が同意したか、より少ないアクセス許可しか要求していないためです。同意はアプリごとです。

**管理者は各ユーザーのサインインなしで全ユーザーの OneDrive をバックアップできますか？** rclone は Graph のアプリケーションのアクセス許可を使う OAuth クライアント資格情報フローをサポートしています。詳細オプションで `client_credentials` を `true` にし、`tenant` を入力して、各ユーザーの `drive_id` を指定します。rclone のドキュメントは設定方法を説明し、クライアント ID とシークレットを持つ人は誰でもそのファイルにアクセスできると警告しています。

## それでも解決しない場合

ログを収集します。**Settings** > **Embedded Rclone** で **Enable rclone Logging** をオンにし、**Log level** を `DEBUG` に設定して、組み込み rclone を再起動し、リモートを追加し直してから **Open log folder** でファイルを探します。シークレットを削除したうえで [RcloneView フォーラム](https://forum.rcloneview.com)に投稿してください。

## 無料の機能と PLUS が必要な機能

- New Remote、Edit Remote、詳細オプション：無料。
- 手動で実行する Copy と Sync ジョブ、Dry run：無料。
- 自前の SMTP によるメール通知：無料。
- ジョブスケジュール：PLUS。
- RcloneView Email Relay：PLUS。

PLUS 機能は 14 日間の無料トライアルに含まれています。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

リモートが接続できたら、バックアップ本体を設定しましょう。[Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) でジョブダイアログを順に説明しています。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料。

**出典：** [rclone: OneDrive](https://rclone.org/onedrive/) · [Microsoft：ユーザーと管理者の同意の概要](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview) · [Microsoft：テナント全体の管理者の同意を付与する](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent) · [Microsoft：管理者同意ワークフローを構成する](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-admin-consent-workflow)

---

**関連ガイド：**

- [自動ログイン (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [RcloneView でリモートストレージを追加・管理する](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Microsoft 365 ビジネスユーザー向け SharePoint](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-sharepoint-for-business)
- [RcloneView で OneDrive のファイル管理とクラウド同期](https://rcloneview.com/support/blog/manage-onedrive-cloud-sync-backup-rcloneview)
- [OneDrive を AWS S3 に同期 — RcloneView による企業向けクラウド間バックアップ](https://rcloneview.com/support/blog/sync-onedrive-to-s3-enterprise-backup-rcloneview)
- [OneDrive 共有フォルダーの同期エラーを解決 — RcloneView で修正](https://rcloneview.com/support/blog/fix-onedrive-shared-folder-sync-errors-rcloneview)

<CloudSupportGrid />
