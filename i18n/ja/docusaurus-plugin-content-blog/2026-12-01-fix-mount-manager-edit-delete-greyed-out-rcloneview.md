---
slug: fix-mount-manager-edit-delete-greyed-out-rcloneview
title: "Mount ManagerのEdit・Deleteがグレーアウトする問題を解決 — RcloneViewでマウント設定を変更する"
authors:
  - steve
description: "RcloneViewのMount ManagerでEditやDeleteがグレーアウトしていませんか?マウント中のドライブがロックされる理由、安全なアンマウント方法、キャッシュとドライブ設定の変更方法を解説します。"
keywords:
  - RcloneView Mount Manager
  - マウント 編集 グレーアウト
  - RcloneView マウント 削除できない
  - マウント設定 変更
  - クラウドドライブ アンマウント
  - rclone マウント設定 GUI
  - VFS キャッシュモード 変更
  - クラウドドライブ トラブルシューティング
  - マウント Open ボタン 無効
tags:
  - RcloneView
  - troubleshooting
  - tips
  - mount
  - vfs
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Mount ManagerのEdit・Deleteがグレーアウトする問題を解決 — RcloneViewでマウント設定を変更する

> Mount ManagerでEditやDeleteボタンが反応しない場合、マウントはまだ有効な状態です。まずアンマウントし、設定を変更してから、もう一度マウントしてください。

クラウドドライブのキャッシュモードを切り替えたり、別のドライブ文字を割り当てたりしようとMount Managerを開くと、**Edit**と**Delete**ボタンが無効になっています。故障ではありません。RcloneViewは、マウントが有効な間はそのマウントの構成をロックします。このガイドでは、そのルール、変更を安全に適用する方法、そして**Open**がグレーアウトする関連ケースを説明します。マウント専用ツールとは異なり、RcloneViewはFREEライセンスで同期とフォルダ比較も行えます。

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## ボタンが無効になる理由

Mount Managerは、各マウントの状態に応じて異なる操作を表示します。**Mounted**のエントリでは**Unmount**と**Open**(ファイルエクスプローラーで開く)が使えます。**Unmounted**のエントリでは**Mount**、**Edit**、**Delete**が使えます。そのため、ドライブがマウントされている間はEditとDeleteが無効になり、アンマウントされている間はOpenが無効になります。

このロックは、稼働中のドライブのターゲット、キャッシュモード、リモートパスが、開いているファイルの下で変更されるのを防ぎます。マウントされた`S:`ドライブからプロジェクトを開いている動画編集者を想像してください。作業中にキャッシュ設定を変更すると、書きかけのファイルが不整合な状態で残る可能性があります。

<img src="/support/images/en/howto/rcloneview-basic/mount-from-mount-manager.png" alt="Mount Manager in RcloneView showing mounted and unmounted drives" class="img-large img-center" />

## 安全にアンマウントしてから編集する

1. マウントされたドライブを使用しているファイルやアプリケーションを閉じ、保留中のアップロードが終わるのを待ちます。デフォルトの**writes**キャッシュモードでは、最近保存したファイルがバックグラウンドでまだアップロード中の場合があるため、アンマウントする前に完了する時間を与えてください。
2. Mount Managerでドライブを選択し、**Unmount**をクリックします。システムトレイアイコンのMountメニューから切り替えることもできます。
3. エントリがUnmountedと表示され、**Edit**と**Delete**が使えるようになります。
4. **Edit**をクリックして必要な項目を変更し、**Save and mount**で新しい設定のままドライブを再接続します。

ファイルがまだ開いているためにUnmountが失敗する場合は、そのファイルを保持しているアプリケーション(マウントされたフォルダにとどまっているターミナルも含む)を閉じて、もう一度試してください。

<img src="/support/images/en/howto/rcloneview-basic/mount-from-remote-explorer.png" alt="Mounting a cloud folder from the Remote Explorer in RcloneView" class="img-large img-center" />

## ついでに見直したい設定

編集ダイアログは、マウントに関する不満の多くを引き起こすオプションを見直す良い機会です。

- **Cache mode** — off、minimal、writes(デフォルト)、full。大きなファイルへのランダムアクセスが必要なアプリは、fullのほうがうまく動作することがよくあります。
- **Maximum cache size** — 既定では空欄(rcloneの既定値で無制限)。キャッシュがローカルディスクを圧迫している場合は`10G`のようなサイズで上限を設定してください。
- **Folder listing cache time** — フォルダ一覧をどれだけの間信頼するかを制御します。新しいクラウドファイルの表示が遅い場合は値を下げてください。
- **Read only** — 変更されてはならないアーカイブ用ドライブに便利です。
- **Mount location** — Windowsではドライブ文字、macOSとLinuxではカスタムパスです。
- **Auto mount** — 起動時にドライブを再マウントします(PLUSライセンス)。

<img src="/support/images/en/blog/new-remote.png" alt="Reviewing remote and mount configuration in RcloneView" class="img-large img-center" />

## Deleteが正しい選択となる場合

マウントエントリを削除しても、削除されるのはマウント構成だけで、リモートやクラウド上のファイルは削除されません。不要になったドライブは、アンマウントしてからエントリを削除し、Mount Managerを整理しておきましょう。Remote Explorerからいつでも作り直せます。

## はじめに

1. [rcloneview.com](https://rcloneview.com/src/download.html)から**RcloneViewをダウンロード**します。
2. Remoteタブから**Mount Manager**を開き、変更したいドライブの状態を確認します。
3. 開いているファイルを閉じてから、ドライブを**Unmount**してEditとDeleteのロックを解除します。
4. 設定を編集し、**Save and mount**をクリックして適用します。

マウント/アンマウントのルールさえ分かれば、クラウドドライブの設定変更は手探りではなく日常的な作業になります。

---

**関連ガイド:**

- [マウントのドライブ文字の競合を解決 — RcloneViewでWindowsのクラウドストレージをトラブルシューティング](https://rcloneview.com/support/blog/fix-mount-drive-letter-conflict-windows-rcloneview)
- [読み取り専用マウント — RcloneViewでクラウドファイルを誤操作から守る](https://rcloneview.com/support/blog/read-only-mount-protect-cloud-files-rcloneview)
- [起動時の自動マウント — RcloneViewで常に使えるクラウドドライブ](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)

<CloudSupportGrid />
