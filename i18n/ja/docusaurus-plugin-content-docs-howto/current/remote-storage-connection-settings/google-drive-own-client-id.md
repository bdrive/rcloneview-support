---
sidebar_position: 13
description: Google Cloud コンソールで Google Drive 用の OAuth クライアント ID を自分で作成して RcloneView に入力すると、Google Drive リモートは rclone の共有クライアント ID を使わなくなります。
keywords:
  - rcloneview
  - rclone
  - google drive
  - client_id
  - client_secret
  - OAuth
  - google cloud console
  - 403
  - rate limit
  - Remote Connection
  - remote storage
tags:
  - Remote-Storage
  - google-drive
  - OAuth
  - remote-connection
  - cloud-storage
date: 2026-12-02
author: Jay
---

# Google Drive で独自のクライアント ID を使う

Google Drive リモートに `client_id` がない場合、rclone は **rclone の共有クライアント ID** でサインインします。このクライアント ID のリクエスト上限は多くの rclone ユーザーで共有されているため、共有 ID を使うリモートは遅くなったり、**403** エラーで失敗したりすることがあります。rclone のドキュメントによると、共有クライアント ID は廃止が進められており、2026 年中に動作しなくなります。

`client_id` が空の場合、RcloneView は **Add Google Drive** ダイアログと **Edit Remote** ダイアログに次の案内を表示します。

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-light-02.png" alt="Add Google Drive dialog showing the shared client ID notice and the How to create your own client ID link" class="img-medium img-center" />

このガイドでは、独自のクライアント ID とクライアントシークレットを作成して RcloneView に入力し、再度サインインする方法を説明します。

---

## ステップ 1: Google Cloud コンソールでクライアント ID を作成する

以下の手順は rclone のガイド [Making your own client_id](https://rclone.org/drive/#making-your-own-client-id)（**How to create your own client ID** リンクが開くページ）に沿っています。Google はコンソールの画面をときどき変更します。以下の名称が画面と異なる場合は rclone のガイドを確認してください。

1. [Google API Console](https://console.developers.google.com/) にサインインします。どの Google アカウントでもかまいません。接続したい Google Drive のアカウントと同じである必要はありません。
2. プロジェクトを選択するか、新しく作成します。
3. **ENABLE APIS AND SERVICES** で「Drive」を検索し、**Google Drive API** を有効にします。
4. 左パネルの **Credentials** をクリックします（ウィザードが開く **Create credentials** ではありません）。
5. OAuth 同意画面をまだ構成していない場合は、**CONFIGURE CONSENT SCREEN** をクリックし、**Get started** をクリックします。
   - **Application name**（例: `rclone`）と **User Support Email**（自分のメールアドレスで問題ありません）を入力します。
   - **Audience** で **External** を選択します。（Google Workspace ユーザーは **Internal** を選ぶこともできますが、その場合は組織内のユーザーに限定されます。）
   - 連絡先情報を入力し、規約に同意して **Create** をクリックします。
6. スコープを追加します。左パネルの **Data Access** をクリックし、**Add or remove scopes** をクリックして次の 3 つのスコープを追加（または **Manually add scopes** に貼り付け）し、**Save** をクリックします。
   - `https://www.googleapis.com/auth/docs`
   - `https://www.googleapis.com/auth/drive`
   - `https://www.googleapis.com/auth/drive.metadata.readonly`
7. **Audience** をクリックし、**+ Add users** をクリックして自分をテストユーザーとして追加し、保存します。
8. **Overview** に移動して **Create OAuth client** をクリックし、アプリケーションの種類として **Desktop app** を選んで **Create** をクリックします。名前はデフォルトのままでかまいません。
9. Google が **クライアント ID** と **クライアントシークレット** を表示します。両方をコピーし、安全な場所に保管します。
10. **External** を選んだ場合は、**Audience** に移動して **PUBLISH APP** をクリックします。ボタンがグレーアウトしている場合は、先に **Branding** でアプリケーションのホームページとプライバシーポリシーのリンクを入力する必要があります。詳しくは rclone のガイドを参照してください。**Internal** を選んだ場合、この手順は不要です。

:::tip Testing と公開
アプリを **Testing** のままにしておくこともできますが、その場合 Google のサインイン許可は約 1 週間で失効し、再度サインインが必要になります。アプリを公開するとこの問題を避けられます。個人利用であれば Google のアプリ審査（verification）は不要で、サインイン時に「unverified app」の警告が表示されるだけなので、そのまま進めてかまいません。
:::

---

## ステップ 2: RcloneView にクライアント ID を入力する

### 新しい Google Drive リモートの場合

1. **Remote** メニューの **`+ New Remote`** をクリックし、**Google Drive** を選択します。

   <img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-light-01.png" alt="New Remote dialog with the list of providers including Google Drive" class="img-medium img-center" />

2. **Remote name** を入力します。
3. **`Show advanced options`** をクリックします。`client_id` と `client_secret` の欄は詳細オプションにあります。
4. **`client_id`** にクライアント ID を、**`client_secret`** にクライアントシークレットを貼り付けます。
5. **`Add Remote`** をクリックします。ブラウザで Google のサインインページが開きます。サインインしてアクセスを許可すると、リモートが追加されます。

### 既存の Google Drive リモートの場合

1. リモートの **Edit Remote** ダイアログを開きます。そのリモートを表示している Explorer ペインの右上にある **歯車アイコン** をクリックするか、**Remote Manager** でリモートのカードの **Edit** をクリックします。[リモート設定の編集](/howto/rcloneview-basic/remote-manager#リモート設定を編集する)を参照してください。
2. **`Show advanced options`** をクリックします。
3. **`client_id`** にクライアント ID を、**`client_secret`** にクライアントシークレットを貼り付けます。
4. **`Save`** をクリックします。

---

## ステップ 3: 再度サインインする

共有クライアント ID で行った Google のサインインは独自のクライアント ID には引き継がれないため、リモートは新しい ID で再度サインインする必要があります。

- 既存の Google Drive リモートを保存すると rclone がサインインを更新し、最初にリモートを追加したときと同じようにブラウザで Google のサインインページが開きます。Google Drive を所有するアカウントでサインインし、アクセスを許可します。
- 「unverified app」の警告が表示された場合、それはステップ 1 で作成したアプリのことです。そのまま進めてかまいません。
- 保存後もリモートが失敗する場合は、同じクライアント ID とクライアントシークレットで新しい Google Drive リモートを追加し（ステップ 2 の「新しい Google Drive リモートの場合」を参照）、**Remote Manager** で古いリモートを削除します。

`client_id` に値が入ると、ダイアログに共有クライアント ID の案内は表示されなくなります。

:::note Google Photos
Google Photos のリモートにも独自のクライアント ID が必要で、手順が異なります（Photos Library API とそのスコープ）。rclone のガイド [Google Photos: Making your own client_id](https://rclone.org/googlephotos/#making-your-own-client-id) を参照してください。
:::

:::info 外部 rclone
このガイドは、お使いのコンピューターでブラウザを開いてサインインできる RcloneView 内蔵の rclone を前提としています。ブラウザのないサーバーで動作する rclone については、[AWS EC2 上の外部 Rclone に Google Drive を追加する](/howto/remote-storage-connection-settings/ec2-google-drive-connection)を参照してください。
:::

---

## 関連ガイド

- [自動ログイン（OneDrive、Box など）](/howto/remote-storage-connection-settings/add-oath-online-login)
- [リモート設定の編集](/howto/rcloneview-basic/remote-manager#リモート設定を編集する)
- [Google 共有ドライブ（CLI）](/howto/remote-storage-connection-settings/connect-using-cli/add-google-shared-drive)
- [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id)
