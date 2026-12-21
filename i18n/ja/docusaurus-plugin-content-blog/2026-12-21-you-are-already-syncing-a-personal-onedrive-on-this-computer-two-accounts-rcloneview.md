---
slug: you-are-already-syncing-a-personal-onedrive-on-this-computer-two-accounts-rcloneview
title: "\"You are already syncing a personal OneDrive on this computer\" — それでも 2 つ目の個人用 OneDrive を開く"
authors:
  - jay
description: "\"You are already syncing a personal OneDrive on this computer\" の解決: 2 つ目の個人用 OneDrive を RcloneView に別のリモートとして追加し、ドライブとしてマウントします。"
keywords:
  - '"You are already syncing a personal OneDrive on this computer" - それでも 2 つ目の個人用 OneDrive を開く'
  - 1 台の PC で個人用 OneDrive アカウントを 2 つ
  - Windows で 2 つ目の個人用 OneDrive アカウント
  - OneDrive 個人用アカウントは 1 つだけ
  - 2 つ目の OneDrive をドライブ文字にマウント
  - 2 つの OneDrive アカウントを同時に開く
  - rclone OneDrive マウント Windows
  - RcloneView OneDrive マウント
  - OneDrive デスクトップ 複数の Microsoft アカウント
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - mount
  - windows
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# "You are already syncing a personal OneDrive on this computer" — それでも 2 つ目の個人用 OneDrive を開く

:::tip[クイックアンサー]

- OneDrive アプリはユーザーごとに個人用 Microsoft アカウントを 1 つしか受け付けません。アプリはそのままにして、2 つ目の個人用アカウントを RcloneView に独立した OneDrive リモートとして追加し、別のドライブ文字にマウントします。
- 2 つの作業で約 10 クリック: 2 つ目のアカウントのブラウザーサインインと、マウントです。2 つ目のアカウントのパスワードと空いているドライブ文字が必要です。ターミナルは不要です。
- リモートの追加と手動マウントは Free です。アプリ起動のたびに自動で再マウントするのは Auto mount(PLUS)です。

:::

個人用 Microsoft アカウントを 2 つ持っているとします。何年分もの家族写真が入った古い Hotmail アドレスと、今使っている Outlook.com アカウントかもしれません。OneDrive アプリはすでにその一方を使っています。2 つ目を追加しようとすると、OneDrive は "You are already syncing a personal OneDrive on this computer" と表示して止め、アカウントを切り替えるには 1 つ目のリンクを解除しなければなりません。

<!-- truncate -->

## "You are already syncing a personal OneDrive on this computer" の意味

このメッセージは、OneDrive デスクトップアプリで **Settings** > **Account** > **Add an account** を開き、2 つ目の個人用 Microsoft アカウントでサインインしたときに表示されます。何も壊れていません。2026 年 12 月時点で、Microsoft の [アカウントの追加](https://support.microsoft.com/en-gb/topic/6b5e7a12-2d19-4438-89f4-bc8f4ba74d23) ページには、職場または学校アカウントは複数持てるが「個人用 OneDrive アカウントは 1 つだけ」と書かれており、Windows でも Mac でも同じです。

RcloneView は OneDrive アプリもその制限も変えません。rclone 独自の OneDrive バックエンドで OneDrive と通信するため、追加するアカウントはそれぞれ独自のサインインを持つ別のリモートになります。個人用アカウント 2 つは並んだ 2 つのリモートであり、それぞれを専用のドライブとしてマウントできます。

## 原因と対処

| 原因 | 確認方法 | 対処 |
|---|---|---|
| OneDrive アプリにすでに個人用アカウントがある | OneDrive の **Settings** > **Account** に個人用アカウントが表示される | そのままにします。2 つ目のアカウントを RcloneView に追加してマウントします(下の手順) |
| 両方のアカウントを同時にエクスプローラーで使いたい | 一日中 Windows ユーザーやブラウザーのタブを切り替えている | 2 つ目のアカウントを `O:` などの専用ドライブ文字にマウント |
| 2 つ目のアカウントのファイルをオフラインで使いたい | インターネットのない場所でノート PC を使う | マウントは必要なときにファイルを取得します。代わりに Sync ジョブで必要なフォルダーをローカルフォルダーにコピーしてください(FAQ 参照) |
| 2 つ目のアカウントはたまにしか開かない | 月に数回ダウンロードする程度 | プライベートブラウザーウィンドウの onedrive.com で十分です。設定は不要です |

## 手順どおりに解決する

この手順はガイド [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) と [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) に沿っています。Windows、macOS、Linux のいずれかで RcloneView 1.7 以降が必要です。スクリーンショットは Windows のものです。

### ステップ 1 — ブラウザーで 1 つ目のアカウントからサインアウト

1. 既定のブラウザーを開き、onedrive.com にアクセスします。
2. OneDrive アプリがすでに使っているアカウントが表示されたら、サインアウトします。

アカウントが入力されていない Microsoft のサインインページが表示されるはずです。RcloneView は既定のブラウザーでサインインを開くため、サインインしたままのブラウザーでは 1 つ目のアカウントのまま進んでしまうことがあるので、これは重要です。

### ステップ 2 — 2 つ目の個人用アカウントを新しいリモートとして追加

1. RcloneView で **Remote** タブを開き、**New Remote** をクリックします。
2. プロバイダー一覧から **Microsoft OneDrive** を選びます。**personal** タブで一覧を絞り込めます。

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-01.png" alt="Windows の RcloneView New Remote プロバイダー一覧と、all、personal、s3_compatible、servers、virtual、business のカテゴリタブ" class="img-large img-center" />

3. **Remote name** にアカウントを区別できる名前を入力します。例: `OneDrive-Family`。**Show advanced options** は閉じたままにします。
4. **Add Remote** をクリックします。ブラウザーで Microsoft のサインインページが開きます。
5. **2 つ目** の個人用アカウントでサインインし、アクセス許可を承認します。

RcloneView のエクスプローラーペインに `OneDrive-Family` が開き、2 つ目のアカウントのフォルダーが表示されるはずです。OneDrive アプリの 1 つ目のアカウントには影響しません。

### ステップ 3 — 2 つ目のアカウントを空いているドライブ文字にマウント

1. `OneDrive-Family` ペインで、ドライブの最上位にしたいフォルダーを開きます。アカウント全体にする場合はルートのままにします。
2. ペインのツールバーにある **Mount folder** アイコンをクリックします。リモートパスが入力された状態でマウントウィンドウが開きます。
3. **Standard** カード("For opening and saving files, such as documents and photos")を選びます。
4. **Mount location** を開き、使われていない文字を選びます。例: `O:`。ローカルディスクや他のマウントがすでに使っている文字は一覧に表示されます。

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-02.png" alt="Windows の Mount location ドロップダウンにドライブ文字が並び、C: と D: はローカルドライブ、M: は Google Drive のマウントで使用中" class="img-large img-center" />

5. **Volume name** に `OneDrive Family` と入力し、エクスプローラーに読みやすいラベルが表示されるようにします。
6. **Save and mount** をクリックします。

エクスプローラーで、通常の OneDrive フォルダーの隣に `O:` が表示されるはずです。macOS と Linux では **Mount location** は文字ではなくフォルダーパスなので、**Browse** で空のフォルダーを選んでください。

**Cache mode** は既定値の `writes` のままにします。開いたファイルは必要なときにクラウドから取得され、保存したファイルはまずローカルキャッシュに書き込まれてからアップロードされます。

## 解決したことを確認する

1. **Remote** タブを開き、**Mount Manager** をクリックします。
2. `OneDrive-Family` の行を探します。**Status** が **Mounted**、**Mount point** が `O:` になっているはずです。

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Windows の Mount Manager に Mounted の 2 行: Media streaming タグ付きの M: の Google Drive:/Music と、P: の Home NAS:/Family Photos" class="img-large img-center" />

スクリーンショットには別のリモートが 2 つ表示されています。あなたの一覧には `O:` の `OneDrive-Family` が表示されます。

3. エクスプローラーで `O:` を開き、写真か文書を 1 つ開きます。短いダウンロードの後に開くはずです。
4. 小さなテストファイルを `O:` に保存し、2 つ目のアカウントでサインインした状態で onedrive.com を確認します。ファイルが表示されるはずです。

これで両方の個人用アカウントが同じコンピューターで開いています。1 つ目は OneDrive アプリで、2 つ目は `O:` として。

<RvCta title="1 台の PC に個人用 OneDrive を 2 つ" subtitle="各 Microsoft アカウントを RcloneView に別のリモートとして追加し、OneDrive アプリには触れずに 2 つ目をドライブ文字にマウントします。" bullets={["ブラウザーで OneDrive にサインイン", "空いている任意の文字に手動マウント", "起動時の Auto mount (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 次回に備える

手動マウントは再起動すると消え、**Mount Manager** かトレイアイコンから再度マウントする必要があります。`O:` が自動で戻るようにするには、このマウントで **Auto mount**(PLUS — 14 日間の無料トライアルに含まれます)をオンにします。

1. **Mount Manager** で `OneDrive-Family` 行の ⋯ メニューを開き、**Edit** を選びます。
2. **Auto mount** をオンにして **Save** をクリックします。

**Auto** 列でこの行にマークが付くはずです。RcloneView が起動してもマウントがない場合、Mount Manager は **Disconnected**("Auto mount is on, but this is not mounted")と表示するので気づけます。一般設定で **Launch at login** をオンにすると、Windows にサインインしたときにアプリとマウントが一緒に起動します。

## FAQ

**OneDrive アプリのように 2 つ目のアカウントのファイルを PC に同期しますか?** いいえ。マウントはオフライン同期ではありません。ファイルはクラウドにあり、開いたときにダウンロードされます。いくつかのフォルダーのオフラインコピーが必要なら、`OneDrive-Family` からローカルフォルダーへの一方向 Sync ジョブ(Free)を作成してください。そのジョブを時間割どおりに実行するのは Job Scheduling(PLUS)です。

**3 つ目や 4 つ目の個人用アカウントも追加できますか?** はい。アカウントごとに、独自の名前とドライブ文字を持つリモートが 1 つ増えます。

**2 つのアカウント間でファイルをコピーできますか?** はい。2 つのリモートを 2 つのペインで開いてファイルをドラッグするか、Copy ジョブを作成します。

## それでも解決しない場合

サインインやマウントが失敗する場合は、ログを収集します。

1. **Settings** > **Embedded Rclone** を開き、**Enable rclone Logging** にチェックを入れます。
2. **Log level** を **DEBUG** にして、**Restart Embedded Rclone** をクリックします。
3. 失敗した手順をもう一度行います。
4. **Open log folder** をクリックし、最新のログファイルを rcloneview@bdrive.com に送るか、エラー行を [RcloneView フォーラム](https://forum.rcloneview.com) に投稿してください。

## 無料の機能と PLUS が必要な機能

- OneDrive のブラウザーサインインによる New Remote: Free。
- 手動マウント、Mount Manager、トレイのマウントメニュー: Free。
- 手動で実行する一方向 Sync ジョブと Copy ジョブ: Free。
- 起動時の Auto mount: PLUS。
- Job Scheduling: PLUS。

PLUS 機能は 14 日間の無料トライアルに含まれます。[価格](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

両方のアカウントが開いたので、一方のファイルをもう一方へフォルダーごとに移せます。[Remote Manager](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager) で、後からリモートの名前を変更したり編集したりする方法を確認できます。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料。

**出典:** [Microsoft サポート: Microsoft OneDrive にアカウントを追加する方法](https://support.microsoft.com/en-gb/topic/6b5e7a12-2d19-4438-89f4-bc8f4ba74d23) · [rclone OneDrive バックエンド](https://rclone.org/onedrive/)

---

**関連ガイド:**

- [クラウドストレージをローカルドライブとしてマウント](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [自動ログイン(OneDrive、Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [OneDrive の職場アカウントのファイルを個人用 OneDrive に移動](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview)
- [起動時に Auto mount が動作しない問題の解決](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)
- [マウントした Google Drive を Drive for Desktop のように: キャッシュ設定](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)

<CloudSupportGrid />
