---
slug: rcloneview-openmediavault-nas-cloud-backup
title: "OpenMediaVaultでRcloneViewを活用 — DIY NASのためのクラウドバックアップ"
authors:
  - tayson
description: "OpenMediaVaultはどんなPCもNASに変えます。RcloneViewをOMVの共有フォルダに接続してクラウドストレージと同期し、オフサイトバックアップとマルチクラウド管理を実現しましょう。"
keywords:
  - openmediavault cloud backup
  - openmediavault rclone
  - omv cloud sync
  - openmediavault s3 backup
  - omv rcloneview
  - openmediavault offsite backup
  - omv google drive
  - openmediavault docker rclone
  - diy nas cloud backup
  - omv backup solution
tags:
  - RcloneView
  - nas
  - docker
  - platform
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# OpenMediaVaultでRcloneViewを活用 — DIY NASのためのクラウドバックアップ

> OpenMediaVault(OMV)は、手頃なハードウェアで強力なNASを実現します。しかし、ローカルストレージだけでは安全とは言えません。RcloneViewを追加して、NASのデータをクラウドにプッシュし、災害復旧に備えましょう。

OpenMediaVaultは、DIYビルダーにとって定番のNAS OSです。古いPC、Raspberry Pi、専用ハードウェアなどで動かすことができます。RAID、SMB/NFS共有、Webインターフェースを備えていますが、クラウドバックアップは提供していません。RcloneViewはデスクトップからこのギャップを埋め、OMVの共有フォルダに接続して70以上のクラウドプロバイダーに同期します。

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## なぜOMV + RcloneViewなのか?

OMVの標準機能はローカルストレージの管理には優れていますが、クラウド連携は限定的です。RcloneViewは以下を追加します。

- **70以上のクラウドプロバイダー** — Google Drive、S3、B2、Wasabiなど
- **ビジュアルファイル管理** — NASとクラウドストレージを並べて閲覧
- **スケジュールバックアップ** — 自動化されたオフサイト保護
- **検証** — フォルダ比較機能でバックアップの整合性を確認
- **暗号化** — cryptリモートによるプライベートバックアップ

## RcloneViewをOMVに接続する方法

RcloneViewはWindows、macOS、Linux向けのデスクトップアプリで、Dockerイメージではないため、OMV内部では動作しません。次の2つの構成から選びます。

- **共有をリモートとして追加（最も簡単）** — お使いのコンピューターでRcloneViewを実行し、OMVの共有フォルダをSMBまたはSFTPリモートとして追加します。
- **OMV上でrcloneを実行** — OMVはomv-extrasプラグインを通じてDockerをサポートしています。共有フォルダをボリュームとしてマウントしたrclone公式イメージ `rclone/rclone` を実行し、`rclone rcd --rc-user=<user> --rc-pass=<pass> --rc-addr=0.0.0.0:5572` で起動します。次にRcloneViewの **Settings > Rclone Connections > New Connection** で `http://<omv-ip>:5572` と同じユーザー名・パスワードを入力し、**Test Connection** を押して保存します。以後、転送はNAS上で実行されます。ポート5572はローカルネットワークからのみ到達できるようにしてください。

スケジュールされたジョブはRcloneView自身が開始するため、常時稼働しているコンピューターでアプリを起動したままにしておきます。

## 主なワークフロー

### 共有フォルダをクラウドにバックアップ

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="OMV to cloud backup" class="img-large img-center" />

### 夜間のオフサイトバックアップをスケジュール

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="Schedule OMV backup" class="img-large img-center" />

### バックアップの整合性を検証

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Verify OMV backup" class="img-large img-center" />

### 機密データを暗号化

cryptリモートを使用して、ネットワークを出る前にバックアップを暗号化します。

## 推奨セットアップ

| OMV共有 | バックアップ先 | スケジュール |
|-----------|-------------------|----------|
| Documents | Google Drive | 6時間ごと |
| Photos | Backblaze B2 | 毎晩 |
| Media | Wasabi | 毎晩 |
| System config | B2 | 毎週 |

## はじめに

1. Windows、macOS、またはLinuxのコンピューターに**RcloneViewをインストール**します。
2. OMVの共有フォルダをSMBまたはSFTPリモートとして**接続**します — またはOMV上でrcloneのDockerイメージを使って `rclone rcd` を実行し（Dockerはomv-extras経由）、Rclone Connectionsに追加します。
3. **クラウドアカウントを追加**し、バックアップジョブを作成します。
4. **スケジュールを設定し、検証**します。

自作NASでも、プロ品質のクラウドバックアップを。

---

**関連ガイド:**

- [RcloneViewで設定してDockerでrcloneを実行](https://rcloneview.com/support/blog/run-rcloneview-docker-container-cloud-sync)
- [TrueNASとRcloneViewを組み合わせる](https://rcloneview.com/support/blog/rcloneview-truenas-cloud-backup-sync)
- [UnraidでRcloneViewを活用](https://rcloneview.com/support/blog/run-rcloneview-unraid-server-cloud-sync)

<CloudSupportGrid />
