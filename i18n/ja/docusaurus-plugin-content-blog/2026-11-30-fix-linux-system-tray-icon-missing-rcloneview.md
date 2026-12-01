---
slug: fix-linux-system-tray-icon-missing-rcloneview
title: "Linuxでシステムトレイアイコンが表示されない問題の解決 — RcloneViewのバックグラウンドアクセスを復旧する"
authors:
  - alex
description: "LinuxでRcloneViewのトレイアイコンが表示されない？AppIndicatorライブラリ、デスクトップのトレイ対応、Start minimized設定を確認して、トレイとマウントを取り戻しましょう。"
keywords:
  - rcloneview トレイアイコン 表示されない linux
  - linux システムトレイアイコン 表示されない
  - libayatana-appindicator3
  - libappindicator3 linux
  - rcloneview start minimized linux
  - rclone gui システムトレイ linux
  - appindicator トレイアイコン 解決
  - rcloneview linux トラブルシューティング
  - linux バックグラウンド クラウド同期
tags:
  - RcloneView
  - troubleshooting
  - tips
  - linux
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Linuxでシステムトレイアイコンが表示されない問題の解決 — RcloneViewのバックグラウンドアクセスを復旧する

> LinuxでRcloneViewのトレイアイコンが表示されない場合、原因はほぼ必ず、インジケーターライブラリの不足、トレイに対応していないデスクトップ、またはウィンドウを隠してしまう設定の組み合わせのいずれかです。

RcloneViewのシステムトレイアイコンは多くの役割を担っています。トレイからはマウント済みドライブの確認、マウントの切り替え、新しいマウントの開始、そしてジョブがバックグラウンドで実行され続けている間のメインウィンドウの再表示ができます。Linuxのトレイアイコンは単一の共通APIではなくAppIndicatorスタックとD-Busに依存しているため、最小構成のデスクトップに新規インストールすると、アイコンがまったく表示されないことがあります。以下の対処法は数分で終わり、リモートやジョブには影響しません。

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## RcloneViewに必要なAppIndicatorライブラリをインストールする

RcloneViewはFlutterで作られたデスクトップアプリです。LinuxではGTK+ 3.0、動作中のX11またはWaylandディスプレイサーバー、そしてトレイ用のインジケーターライブラリ（**libayatana-appindicator3-1**または**libappindicator3-1**）が必要です。どちらもない場合、メインウィンドウは開けても、トレイアイコンには登録先がありません。

ディストリビューションのパッケージマネージャーでこれらのパッケージのどちらかをインストールし、RcloneViewを完全に終了してから再起動してください。[rcloneview.com](https://rcloneview.com/src/download.html)から入手する.debと.rpmパッケージはパッケージリポジトリを経由せず直接インストールされるため、アプリ本体が問題なくインストールされても、軽量化されたシステムでは依存関係が欠けていることがあります。RcloneViewのテスト基準環境はUbuntu 22.04 LTSです。その他のディストリビューションでは、ディストリビューションのリポジトリでインジケーターパッケージの名前を確認してください。

<img src="/support/images/en/blog/new-remote.png" alt="Linuxデスクトップで動作するRcloneViewのメインウィンドウ" class="img-large img-center" />

## デスクトップが実際にトレイアイコンを表示するか確認する

一部のデスクトップ環境やウィンドウマネージャーは、初期状態ではAppIndicatorアイコンを表示せず、まずトレイ拡張機能、パネルアプレット、またはステータスバーモジュールを有効にする必要があります。他のアプリのトレイアイコンも表示されない場合、問題はRcloneViewではなくデスクトップセッションにあります。お使いの環境のインジケーターまたはstatus-notifierサポートを有効にし、ログアウトして再ログインしてから、RcloneViewを再起動してください。

簡単なテスト：メインウィンドウが開き、**Mount Manager**からマウントを使用できるなら、アプリ自体は正常で、トレイだけが欠けている状態です。

<img src="/support/images/en/howto/rcloneview-basic/mount-from-mount-manager.png" alt="トレイアイコンが使えないときにMount Managerからマウントを管理する" class="img-large img-center" />

## 「Start minimized」の落とし穴に注意する

Settings > Generalの**Start minimized**はRcloneViewを直接トレイに起動し、**Launch at login**はログイン時に自動起動します。トレイアイコンが表示できない状況でこの2つの設定を併用すると、アプリはウィンドウもアイコンもない状態で動作しているため、起動していないように見えます。アプリケーションメニューからRcloneViewを起動してください。それでもウィンドウが表示されない場合は、トレイが機能するまで**Start minimized**をオフにしてください。同様に、トレイがない間は**Quit on close**を有効にして、閉じるボタンでアプリが手の届かない場所に隠れるのではなく、実際に終了するようにしてください。

<img src="/support/images/en/howto/rcloneview-basic/job-history.png" alt="RcloneViewのJob Historyでバックグラウンドジョブの実行を確認する" class="img-large img-center" />

## バックグラウンドジョブが引き続き実行されているか確認する

ジョブはトレイアイコンの表示に関係なく実行され続けます。**Job History**を開き、最近の実行がCompletedステータスで終了しているか確認してください。サポート依頼にログが必要な場合は、Settings > Embedded Rcloneでrcloneのログ記録を有効にし、ログレベルをDEBUGに設定してください。

## はじめに

1. [rcloneview.com](https://rcloneview.com/src/download.html)から**RcloneViewをダウンロード**します。
2. libayatana-appindicator3-1またはlibappindicator3-1をインストールし、GTK+ 3のデスクトップセッションが動作していることを確認します。
3. デスクトップのトレイまたはインジケーターサポートを有効にしてから、RcloneViewを再起動します。
4. トレイアイコンが表示されてから、**Start minimized**を再びオンにします。

RcloneViewはWindows、macOS、Linuxで90以上のプロバイダーを1つのウィンドウからマウント・同期でき、トレイがそのすべてをワンクリックの距離に保ちます。

---

**関連ガイド：**

- [システムトレイとバックグラウンド同期 — RcloneViewでクラウドジョブを実行し続ける](https://rcloneview.com/support/blog/system-tray-background-sync-rcloneview)
- [Debian LinuxでのRcloneView — クラウドストレージの同期とバックアップ](https://rcloneview.com/support/blog/rcloneview-debian-linux-cloud-sync)
- [Linux MintにRcloneViewをインストールしてクラウド同期に使う](https://rcloneview.com/support/blog/rcloneview-linux-mint-cloud-sync)

<CloudSupportGrid />
