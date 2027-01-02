---
slug: mountpoint-path-already-exists-windows-folder-mount-rcloneview
title: "「mountpoint path already exists」— Windowsでフォルダーにマウントするときのエラーの直し方"
authors:
  - steve
description: "Windowsの「mountpoint path already exists」の直し方: マウント先のフォルダーはまだ存在してはいけません。そこに何があるかを調べ、安全に取り除き、RcloneViewで再びマウントします。"
keywords:
  - 'Windowsでフォルダーにマウントするときの"mountpoint path already exists"'
  - mountpoint path already exists
  - rclone フォルダーにマウント Windows
  - failed to mount FUSE fs Windows
  - WinFsp mount point in use
  - OneDriveをフォルダーにマウント
  - Dropboxをフォルダーにマウント Windows
  - rclone mount Cドライブ フォルダー
  - RcloneView Mount to local path
tags:
  - RcloneView
  - windows
  - mount
  - troubleshooting
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# "mountpoint path already exists" — Windowsでフォルダーにマウントするときのエラーの直し方

:::tip[クイックアンサー]

- Windowsでは、マウント先のフォルダーが存在していては**いけません**。親フォルダー（`C:\Clouds`）だけを作り、最後のフォルダー（`C:\Clouds\OneDrive`）は作らずに、もう一度マウントします。
- 4つのステップと短いコマンド2つで済みます。フォルダーにファイルがある場合は、削除せずに新しい名前を選んでください。OneDriveやDropboxのアプリが同期しているフォルダーは絶対に削除しないでください。
- 手動のマウントとMount Managerは無料です。起動時のマウントはAuto mount (PLUS)です。

:::

ドライブ文字をもう1つ使う代わりに、`C:\Clouds\OneDrive`のようなパスでOneDriveやDropboxを開きたい。そこで当然のように、先にフォルダーを作りました。ところがマウントは始まらず、問題だと言われたフォルダーは空です。

<!-- truncate -->

## 「mountpoint path already exists」の意味

行全体は次のようになり、末尾に自分のパスが入ります:

```text
Fatal error: failed to mount FUSE fs: mountpoint path already exists: C:\tmp\mount
```

ターミナルで`rclone mount`を実行した後に出ることも、RcloneViewの**Mount Manager**で出ることもあります。後者では、失敗したマウントの状態が**Error**になり、rcloneが返した理由が表示されます。

この点で、WindowsとLinuxは正反対に動きます。LinuxとmacOSでは、rcloneは既にある空のフォルダーにマウントします。Windowsでは、パスは「既存の親ディレクトリまたはドライブの、存在しないサブディレクトリ」でなければなりません（[rclone mountドキュメント](https://rclone.org/commands/rclone_mount/)、2027年1月時点）。最後のフォルダーはマウント自体が作ります。その名前のものが既にあれば、空のフォルダーであってもrcloneは停止します。

フォルダーが空でも解決しないのはこのためです。このメッセージに関する[rcloneフォーラムのスレッド](https://forum.rclone.org/t/fatal-error-failed-to-mount-fuse-fs-mountpoint-path-already-exists/46812)でも、ユーザーのフォルダーにデータはなく、ほかのrcloneも動いていませんでした。助言は、フォルダーを削除してマウントを再実行することでした。

## 原因と対処法

| 原因 | 確認方法 | 対処法 |
|---|---|---|
| マウント用フォルダーを自分で作った | `<DIR>`と表示され、空である | 空のフォルダーを削除（ステップ3） |
| フォルダーにファイルがある | `<DIR>`と表示され、中身がある | そのままにして、新しい名前にマウント（ステップ4） |
| パスがOneDriveまたはDropboxの同期フォルダーである | `C:\Users\you\OneDrive`のように、同期アプリが使うフォルダーである | 別のパスを選ぶ。このフォルダーは削除しない |
| 別のマウントがパスを使っている | `<JUNCTION>`と表示される | そのマウントを解除（ステップ2） |
| スクリプトやプログラムがフォルダーを作り直している | 削除した後にまた現れる | スクリプトから`mkdir`の行を削除するか、別のパスを使う |

## 手順を追って直す

例では、親フォルダーに`C:\Clouds`、マウント先のパスに`C:\Clouds\OneDrive`を使います。どちらも自分のものに置き換えてください。

### ステップ1 — パスに何があるかを見る

1. スタートメニューを開き、`cmd`と入力して**Command Prompt**（コマンドプロンプト）を開きます。
2. 隠し項目も含めて、親フォルダーの一覧を表示します:

```bat
dir /a "C:\Clouds"
```

これで、`OneDrive`の横に次の3つのいずれかが表示されるはずです:

- `<DIR>`: 通常のフォルダーが邪魔をしています。ステップ3へ進みます。
- `<JUNCTION>`: リンクです。[フォーラムに投稿された一覧](https://forum.rclone.org/t/fatal-error-failed-to-mount-fuse-fs-mountpoint-path-already-exists/46812)では、マウントされたフォルダーがこのように表示されています。ステップ2へ進みます。
- `OneDrive`の行がまったくない: パスは空いています。ステップ4へ進みます。

Windowsが`C:\Clouds`自体を見つけられない場合は、作成してください。親フォルダーは存在している必要があります。

### ステップ2 — まだフォルダーを使っているマウントを解除する

1. RcloneViewで**Remote**タブを開き、**Mount Manager**をクリックします。
2. **Mount point**列で同じパスを探します。その行が**Mounted**なら、そこから開いているファイルをすべて閉じ、**Unmount**をクリックします。
3. ターミナルで`rclone mount`を使ってマウントを始めた場合は、そのウィンドウで`Ctrl+C`を押します。
4. ステップ1の`dir`コマンドをもう一度実行します。

これで、`OneDrive`の行がなくなっているはずです。通常の`<DIR>`が残っていれば、ステップ3に進みます。

タスクマネージャーに見つかる`rclone.exe`をすべて終了させないでください。RcloneViewは自身のrcloneを動かしており、それを止めると、ほかのマウントや転送も終了します。

### ステップ3 — 空のフォルダーを削除する

**OneDriveやDropboxのアプリが同期しているフォルダーなら、ここで止まってください。** そこにあるオンライン専用ファイルを削除すると、クラウドやほかのデバイスからも削除されます（[Microsoft](https://support.microsoft.com/en-us/onedrive/save-disk-space-with-onedrive-files-on-demand-for-windows)、[Dropbox](https://help.dropbox.com/sync/make-files-online-only)）。ステップ4に進み、別のパスを使ってください。

そうでなければ、**Command Prompt**で次を実行します:

```bat
rmdir "C:\Clouds\OneDrive"
```

`/s`を付けずに、このとおりに入力してください。通常の`rmdir`は、ファイルのあるフォルダーの削除を拒み、`The directory is not empty`と返します（[Microsoft](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/rmdir)）。そのため、ここではDeleteキーよりも適しています。`/s`を付けると中身も削除されます。

これで、メッセージは表示されず、フォルダーがなくなっているはずです。「not empty」と表示されたら、フォルダーはそのまま残し、次のステップで新しい名前を使います。

### ステップ4 — まだ存在しないパスにマウントする

1. **Mount Manager**で、失敗した行の **⋯** メニューを開き、**Edit**をクリックします。初めてマウントする場合は、代わりに**New mount**をクリックします。
2. **Standard**を選びます。次に**Remote**を選択し、その中の1つのフォルダーだけが必要なら**Remote path**も指定します。
3. **Mount location**の下で**Mount to local path**にチェックを入れ、フルパスを入力します。例: `C:\Clouds\OneDrive`。最後のフォルダーは作らないでください。

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-01.png" alt="WindowsのRcloneView MountウィンドウのBasicセクション。Remote、Remote path、M:ドライブに設定されたMount locationと、その横のチェックされていないMount to local pathチェックボックスが表示されている" class="img-large img-center" />

*このスクリーンショットは、ドライブ文字M:へのMedia streamingマウントです。フォルダーにマウントするには、ドライブ文字の横の**Mount to local path**にチェックを入れます。*

4. **Network drive**はオフのままにします。rcloneのネットワークドライブモードはドライブ文字で使うもので、フォルダーパスには対応していません（[rcloneドキュメント](https://rclone.org/commands/rclone_mount/)）。
5. **Save and mount**をクリックします。

これで、行が**Mounted**に変わるはずです。その他の項目は[クラウドストレージをローカルドライブとしてマウントする](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)で説明しています。

**フォルダーパスが必要ない場合は？** **Mount to local path**のチェックを外したまま、**Mount location**を`Auto`にしておきます。空いているドライブ文字が割り当てられ、フォルダーが原因でこのエラーが出ることはありません。ドライブ文字どうしが衝突する場合は、[マウントのドライブ文字の競合を解決する](https://rcloneview.com/support/blog/fix-mount-drive-letter-conflict-windows-rcloneview)を参照してください。

## 直ったことを確認する

1. **Mount Manager**で**Status**が**Mounted**になり、**Mount point**にフォルダーのパスが表示され、下部の行が「0 need attention」で終わっている。

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="WindowsのRcloneView Mount Manager。状態がMountedの行が2つあり、Source、Mount point、Method、Autoの列と、2 mounts、2 mounted、0 need attentionという要約が表示されている" class="img-large img-center" />

*この2つのマウントはドライブ文字を使っています。フォルダーへのマウントでは、**Mount point**列に代わりにパスが表示されます。*

2. **⋯** メニューを開き、**Open folder**をクリックします。エクスプローラーにOneDriveまたはDropboxのファイルが表示されます。
3. マウントを解除し、もう一度マウントします。2回目も成功すれば、知らないうちにフォルダーを作り直しているものはありません。

<RvCta title="OneDriveやDropboxをフォルダーにマウント" subtitle="RcloneViewではフォルダーのパスをフォームに入力でき、マウントに失敗するとMount Managerがrcloneの返した理由を表示します。" bullets={["フォルダーパスまたはドライブ文字", "エラーの理由とRemountボタン", "起動時のAuto mount (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 別のメッセージが表示された場合

| メッセージまたは症状 | 原因 | 対処法 |
|---|---|---|
| `Cannot create WinFsp-FUSE file system: mount point in use` | 同じ問題で、[古いバージョンのrclone](https://forum.rclone.org/t/windows-rclone-mount-refuses-pathname-mount-point-winfsp-issue/15264)で報告されたもの | ステップ1～4に従う |
| `--allow-non-empty flag does nothing on Windows` | Linux向けガイドからコピーしたフラグ。[Windowsでは対応していません](https://rclone.org/commands/rclone_mount/) | 削除する。これでrcloneに既存のフォルダーを使わせることはできません |
| 最後のフォルダーがないのにマウントが失敗する | 親フォルダーまたはそのドライブがない | 親フォルダーを作成するか、ドライブを接続し直す |
| **Sign-in failed** | SFTP、FTP、WebDAV、SMBのいずれかのリモートのパスワードが拒否された | **Edit Remote**をクリックして修正し、**Retry**をクリック |

## 次回に備えて

- **マウント用の親フォルダーを1つ決めておく。** `C:\Clouds`を一度だけ作り、その中には手動で何も作らないようにします。
- **マウントごとに別の名前を付ける。** 例: `C:\Clouds\OneDrive`と`C:\Clouds\Dropbox`。2つのマウントで1つのパスは共有できません。
- **同期フォルダーを避ける。** OneDriveやDropboxのアプリがインストールされている場合、アプリが管理するフォルダーの中にはマウントしないでください。
- **マウントの開始はRcloneViewに任せる。** `rclone mount`の前に`mkdir`を実行するバッチファイルは、サインインのたびにこのエラーを再発させます。マウントを編集して**Auto mount** (PLUS — 14日間の無料トライアルに含まれます)をオンにし、**General**設定で**Launch at login**をオンにします。

## まだ解決しませんか？

1. Settings → **Embedded Rclone**を開き、**Enable rclone Logging**にチェックを入れます。
2. **Log level**を**DEBUG**にし、**Restart Embedded Rclone**をクリックします。実行中のマウントと転送は停止します。
3. もう一度マウントを試し、**Open log folder**をクリックして「mountpoint」を含む行を探します。

それらの行と、親フォルダーに対する`dir /a`の出力を[forum.rcloneview.com](https://forum.rcloneview.com)に投稿してください。先に名前とトークンを取り除いてください。

## FAQ

**空のフォルダーを削除すると、クラウドのファイルも消えますか？** マウント用に自分で作った空のフォルダーは、クラウドとつながっていません。何かを削除する前に、そこに何もマウントされていないこと、同期アプリのフォルダーではないことを確かめてください。

**1つのフォルダーの下に複数のクラウドをマウントできますか？** はい。クラウドごとにマウントを1つ追加し、同じ親フォルダーの下でそれぞれ別のサブフォルダー名を付けてください。

## 無料でできることとPLUSが必要なこと

- フォルダーまたはドライブ文字への手動マウント: 無料。
- エラーの理由と**Remount**を備えたMount Manager: 無料。
- rcloneのログ記録: 無料。
- 起動時のAuto mount: PLUS。

PLUSの機能は14日間の無料トライアルに含まれます。[料金](https://rcloneview.com/src/pricing.html)をご覧ください。

## 次のステップ

新しいフォルダーからファイルを開くのが遅い場合は、次に[キャッシュモードの設定](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview)を見直してください。

**[RcloneViewをダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linuxで無料。

**出典:** [rclone mountドキュメント](https://rclone.org/commands/rclone_mount/) · [Microsoft: rmdir](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/rmdir) · [Microsoft: OneDriveファイル オンデマンド](https://support.microsoft.com/en-us/onedrive/save-disk-space-with-onedrive-files-on-demand-for-windows) · [Dropbox: オンライン専用ファイル](https://help.dropbox.com/sync/make-files-online-only)

---

**関連ガイド:**

- [クラウドストレージをローカルドライブとしてマウントする](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Windowsでマウントのドライブ文字の競合を解決する](https://rcloneview.com/support/blog/fix-mount-drive-letter-conflict-windows-rcloneview)
- [起動時にAuto Mountが動作しない問題を解決する](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)
- [クラウドマウントでファイルを開くのが遅い問題を解決する](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview)

<CloudSupportGrid />
