---
slug: laptop-storage-full-mount-cloud-instead-of-syncing-rcloneview
title: "ノート PC の SSD がいっぱい？すべてを同期する代わりにクラウドをドライブとしてマウントしよう"
authors:
  - tayson
description: "同期したクラウドのファイルでノート PC の SSD がいっぱいですか？RcloneView で Google Drive、OneDrive、Dropbox をドライブとしてマウントし、キャッシュに上限を設けてから、ローカルのコピーを安全に削除しましょう。"
keywords:
  - 'ノート PC SSD いっぱい クラウドをドライブとしてマウント'
  - 'ノート PC 容量不足 クラウド同期'
  - '同期の代わりにクラウドストレージをマウント'
  - '同期せずに Google Drive をマウント'
  - 'OneDrive をドライブ文字でマウント'
  - 'Dropbox をネットワークドライブとしてマウント'
  - 'クラウド同期で SSD が埋まるのを防ぐ'
  - 'rclone マウント キャッシュサイズ ノート PC'
  - 'RcloneView マウント'
tags:
  - RcloneView
  - mount
  - google-drive
  - onedrive
  - dropbox
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# ノート PC の SSD がいっぱい？すべてを同期する代わりにクラウドをドライブとしてマウントしよう

:::tip[クイックアンサー]

- RcloneView で Google Drive、OneDrive、Dropbox をマウントします。ファイルはクラウドに置いたまま、エクスプローラーや Finder から開け、ディスクに残るのはサイズを自分で決めたキャッシュです。
- ターミナル不要の 5 ステップです。クラウドを接続し、マウントを作成し、キャッシュに上限を設け、マウントしてから、古い同期コピーを正しい順序で削除します。ファイルを開くにはインターネット接続が必要です。
- マウントとキャッシュ設定は無料です。起動時に自動で再マウントする機能は Auto mount (PLUS) です。

:::

ノート PC の SSD は 256 GB。その大半を Google Drive、OneDrive、Dropbox の同期フォルダーが占めています。1 週間に開くファイルはせいぜい十数個なのに、すべてのファイルの完全なコピーがディスクにあります。手の届くところに置きたいだけで、全部を二重に保存したいわけではありません。

<!-- truncate -->

## 始める前に

- Windows、macOS、Linux のいずれかで動く **RcloneView 1.7 以降**。
- **システムに必要な場合はマウント用ドライバー。** Windows のマウントは WinFsp を使います。未インストールの場合は、マウント画面にアドレスが表示されます。Linux には FUSE（fuse3 を推奨）とデスクトップセッションが必要です。macOS は内蔵の NFS クライアントを使うため、追加するものはありません。
- キャッシュ用の **数 GB の空き容量**。
- **オフラインで必要なフォルダーのリスト。** これらは同期したままにしておきます。マウントは接続がないとファイルを開けません。

## 同期、オンラインのみ、マウント：ディスクを使うのは何か

| 方法 | SSD に置かれるもの | オフラインでの利用 |
|---|---|---|
| 完全な同期（Google Drive の「ミラーリング」） | すべてのファイルの完全なコピー | 可能 |
| クラウド純正アプリのオンラインのみのファイル | 開いたファイル（オンラインのみに戻すまで） | 開いたファイルのみ |
| RcloneView のマウント | 自分で上限サイズを決めたキャッシュ | 不可。オンライン用と考えてください |

使うクラウドが 1 つで、そのアプリが気に入っているなら、オンラインのみのファイルで十分かもしれません（ステップ 5）。クラウドが複数ある、それぞれにキャッシュの上限を設けたい、同期アプリを 3 つも動かしたくない、という場合はマウントのほうが向いています。

rclone フォーラムのあるユーザーは、マウントした Google Drive でも Google のクライアントのようにすべてをディスクに置きたいと考えましたが、[マウントではできない](https://forum.rclone.org/t/suggested-settings-to-have-an-rclone-mounted-google-drive-behave-like-googles-app/53539)と回答されました。容量がいっぱいのノート PC では、それこそが狙いです。

## ステップ 1 — クラウドを接続する

1. **Remote** タブで **New Remote** をクリックします。
2. **Google Drive**、**Microsoft OneDrive**、**Dropbox** のいずれかを選び、名前を付けます。
3. 開いたブラウザーのウィンドウでアカウントにサインインし、アクセスを許可します。

これで **Remote Manager** に各クラウドが表示されるはずです。サインイン画面は[自動ログインのガイド](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)にあります。毎日使う Google Drive では、rclone の共有クライアント ID が遅いことがあるため、[自分のクライアント ID を作成](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)してください。

## ステップ 2 — マウントを作成する

1. **Remote** タブで **Mount Manager** をクリックし、続けて **New mount** をクリックします。
2. リモートを選択します。クラウド全体ならパスは空のままにし、フォルダーを 1 つ選ぶなら **Browse** を使います。
3. 書類や写真を開いて保存するための **Standard** カードを選びます。**Media streaming** は読み取り専用でマウントするため、ここでは使いません。
4. **Basic** で **Mount location** を設定します。Windows では `Auto` のままにするか、空いているドライブ文字を選びます。
5. `Work Drive` などの **Volume name** を入力します。

これでリモートと場所が入力された状態になるはずです。まだ保存しないでください。

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-02.png" alt="Windows 版 RcloneView の Mount ウィンドウ。Mount location のリストが開いており、Auto、空いているドライブ文字、ローカルドライブと表示された C: と D:、Google Drive のマウントで使用中の M: が並んでいる" class="img-large img-center" />

*Windows の画面です。macOS と Linux では、マウント先はドライブ文字ではなくフォルダーです。**Browse** で空のフォルダーを選んでください。*

その他のオプションは[マウントのガイド](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)で説明しています。

## ステップ 3 — キャッシュに上限を設けてマウントを小さく保つ

マウントもディスクを多少使います。どれだけ使うかは、**Cache** グループにある次の 3 つの項目で決まります。

| 項目 | SSD がほぼいっぱいの場合 | 働き |
|---|---|---|
| **Cache mode** | `writes`（RcloneView の既定値） | 読むだけのファイルはクラウドから直接届きます。編集または保存するファイルは、アップロード前にディスクを経由します |
| **Maximum cache size** | `5G` | 値がない場合、rclone は上限を設けません |
| **Cache retention time** | 空のまま（rclone の既定値は `1h`） | この時間だれも触れていないキャッシュファイルは削除されます |

1. **Cache** グループを開き、**Cache mode** が `writes` であることを確認します。
2. **Maximum cache size** に `5G` と入力します。

これで項目に入力したサイズが表示され、空の項目には rclone の既定値がグレーで表示されるはずです。

この上限は絶対的な壁ではありません。rclone は一定間隔で確認し、開いているファイルはキャッシュから追い出せません（[rclone mount：VFS ファイルキャッシュ](https://rclone.org/commands/rclone_mount/#vfs-file-caching)、2026 年 12 月時点）。少し余裕を残しておきましょう。

## ステップ 4 — マウントして実際のファイルで試す

1. **Save and mount** をクリックします。
2. **Mount Manager** で、該当する行の **Status** を確認します。
3. ⋯ メニューを開き、**Open folder** をクリックします。
4. マウントから書類を開き、単語を 1 つ変えて、保存して閉じます。
5. クラウドの Web サイトで同じファイルを確認します。

これでリストに **Mounted** と表示され、編集内容がオンラインでも見えるはずです。rclone は、ファイルが閉じられて数秒間触れられなかった後にアップロードするため、少し待ってください。

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Windows 版 RcloneView の Mount Manager。Google Drive の Music フォルダーが M: に、Home NAS の Family Photos フォルダーが P: にマウントされ、どちらもステータスが Mounted と表示されている" class="img-large img-center" />

*Windows の画面です。macOS と Linux では、**Mount point** 列にフォルダーのパスが表示されます。*

ディスクを圧迫しているクラウドごとに、ステップ 1～4 を繰り返します。

## ステップ 5 — 同期コピーを正しい順序で削除する

:::danger[まだ同期中のフォルダーからファイルを削除しないでください]
同期アプリが接続されている間は、そのフォルダーのファイルを削除するとクラウドからも削除されます。マウントしたドライブも同じで、表示されているのはクラウド上の実際のファイルです。
:::

1. 各同期アプリの処理が終わるのを待ちます。ステータスに保留中の項目がないことを確認します。
2. クラウドの Web サイトを開き、最近のファイルがあることを確認します。
3. クラウドごとに、どちらかの列を選びます。

| クラウド | アプリは残して容量を空ける | アプリの使用をやめる |
|---|---|---|
| Google Drive | Settings > Preferences > Folders from Drive > **Stream files** を選び、Drive for desktop を終了してから、古いミラーリングフォルダーを削除します（[Google](https://support.google.com/drive/answer/13401938)） | 同じ操作をした後、Drive for desktop を終了したままにします |
| OneDrive | フォルダーを右クリック > **Free up space**（[Microsoft](https://support.microsoft.com/en-us/office/save-disk-space-with-onedrive-files-on-demand-for-windows-0e6860d3-d9f3-4971-b321-7092438fb38e)） | OneDrive の設定 > **Account** > **Unlink this PC**（macOS では **Unlink this Mac**）（[Microsoft](https://support.microsoft.com/en-us/office/turn-off-disable-or-uninstall-onedrive-f32a17ce-3336-40fe-9c38-6efb09f944b0)）を選んでから、ローカルフォルダーを削除します |
| Dropbox | フォルダーを右クリック > **Make online-only**（[Dropbox](https://help.dropbox.com/sync/make-files-online-only)） | アプリをアンインストールします。フォルダーはディスクに残るので、その後で削除します（[Dropbox](https://help.dropbox.com/installs/uninstall-dropbox)） |

*各社のメニューは 2026 年 12 月時点のものです。*

**OneDrive フォルダーを削除する前に確認してください。** OneDrive がデスクトップ、ドキュメント、ピクチャをバックアップしている場合、それらのファイルは OneDrive フォルダーの中にあります。バックアップを停止すると、Windows では OneDrive だけに残すか PC だけに残すかを尋ねられ、Mac では OneDrive フォルダーに残ります（[Microsoft](https://support.microsoft.com/en-us/office/back-up-your-folders-with-onedrive-d61a7930-a6fb-4b95-b28a-6552e77c3057)）。ノート PC に残したいものを先に外へ移すか、**Free up space** を使ってアプリを残してください。

ゴミ箱を空にすると空き容量が増え、すべてのファイルは引き続きクラウドの Web サイトにあるはずです。

## うまくいったか確認する

1. エクスプローラーまたは Finder でマウントしたドライブを開き、いくつかのフォルダーを見てみます。
2. システムディスクの空き容量を今確認し、数日後にもう一度確認します。減り続けている場合は **Maximum cache size** を下げます。

<img src="/support/images/en/captures/windows/mount-explorer-win-dark-01.png" alt="RcloneView がマウントしたドライブ Home NAS Family Photos (P:) を開いた Windows エクスプローラー。2025 Summer フォルダーに写真のサムネイルが 12 枚表示されている" class="img-large img-center" />

*Windows エクスプローラーで開いた、マウント済みの NAS フォルダーです。クラウドのマウントも同じように開きます。macOS と Linux ではフォルダーとして開きます。*

<RvCta title="クラウドをコピーではなくドライブに" subtitle="RcloneView は Google Drive、OneDrive、Dropbox を 1 つのウィンドウからマウントし、それぞれに別々のキャッシュ上限を設定できます。" bullets={["手動マウントは無料", "マウントごとのキャッシュサイズ上限", "起動時の Auto mount (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## さらに便利に — 再起動後もドライブを使える状態にする

手動マウントは、再起動のたびに **Mount Manager** かトレイアイコンから開始し直す必要があります。これを省くには次のようにします。

1. **General settings** で **Launch at login** をオンにします。
2. **Mount Manager** でドライブのマウントを解除し、⋯ メニューを開いて **Edit** をクリックします。
3. **Auto mount** (PLUS — 14 日間の無料トライアルに含まれます) をオンにして保存します。

次にサインインすると、ドライブが戻っているはずです。戻らない場合、Mount Manager はその行を **Disconnected** と表示します。

同期コピーを削除すると、クラウドにあるファイルが最後のコピーになる場合があります。**Copy** ジョブで外付けディスクや 2 つ目のクラウドにバックアップしましょう。自分で実行するなら無料、毎週の実行なら Job Scheduling (PLUS) を使います。

## うまくいかないとき

| 症状 | 原因 | 対処 |
|---|---|---|
| ディスクがまたいっぱいになる | **Maximum cache size** が空、または **Cache mode** が `full` で上限が大きい | 小さいサイズを設定して再マウントします。[VFS キャッシュのディスク容量不足エラーを解決する](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview)を参照 |
| 30 MB の PDF を開くのが毎回遅い | `writes` モードでは、読み取りのたびにクラウドから取得する | 読んだ内容も保持する `full` を、サイズ上限付きで使います。[ファイルを開くのが遅い問題を解決する](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview)を参照 |
| 電車や飛行機でファイルが開かない | マウントに接続がない | それらのフォルダーは同期したままにするか、出発前にディスクへコピーします |
| ステータスが **Error** になる | ドライブ文字が使用中など、rclone がマウントできなかった | 行に表示された理由を読み、**Edit** で直してから **Remount** をクリックします |
| 編集内容がまだオンラインにない | アップロードが終わる前にノート PC がスリープしたか、RcloneView が閉じた | 同じ設定でドライブを再びマウントします。rclone が保留中のアップロードを再開します |

## FAQ

**マウントからプログラムを実行したり、動画を編集したりできますか？** 書類や写真には向いています。動画プロジェクトやデータベースは、作業ファイルを SSD にコピーし、終わったら戻してください。

## 無料の機能と PLUS が必要な機能

- クラウドの接続、手動マウント、Mount Manager：無料。
- キャッシュのモード、サイズ、保持時間の設定：無料。
- 起動時の Auto mount：PLUS。
- 自分で実行する Copy ジョブ：無料。Job Scheduling：PLUS。

PLUS の機能は 14 日間の無料トライアルに含まれます。[料金](https://rcloneview.com/src/pricing.html) をご覧ください。

## 次のステップ

最も容量を使っているクラウドから始め、数日間マウントで使ってみてから、そのクラウドのローカルコピーを削除しましょう。この使い方を続けると決めたら、[起動時の自動マウント](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)に進んでください。

**[RcloneView をダウンロード](https://rcloneview.com/src/download.html?utm_content=end)** — Windows、macOS、Linux で無料。

**出典：** [rclone mount](https://rclone.org/commands/rclone_mount/) · [Google Drive ヘルプ：ファイルのストリーミングとミラーリング](https://support.google.com/drive/answer/13401938) · [Microsoft：OneDrive ファイル オンデマンド](https://support.microsoft.com/en-us/office/save-disk-space-with-onedrive-files-on-demand-for-windows-0e6860d3-d9f3-4971-b321-7092438fb38e) · [Dropbox：オンラインのみのファイル](https://help.dropbox.com/sync/make-files-online-only)

---

**関連ガイド：**

- [クラウドストレージをローカルドライブとしてマウントする](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [起動時の自動マウント — RcloneView でいつでも使えるクラウドドライブ](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)
- [マウントした Google Drive を Drive for Desktop のように使う：重要なキャッシュ設定](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [VFS キャッシュのディスク容量不足エラーを解決する](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview)

<CloudSupportGrid />
