---
slug: rcloneview-openmediavault-nas-cloud-backup
title: "OpenMediaVault와 RcloneView 함께 사용하기 — DIY NAS를 위한 클라우드 백업"
authors:
  - tayson
description: "OpenMediaVault는 어떤 PC든 NAS로 바꿔줍니다. RcloneView를 OMV 공유 폴더에 연결해 클라우드 스토리지와 동기화하고, 오프사이트 백업과 멀티 클라우드 관리를 구현하세요."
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

# OpenMediaVault와 RcloneView 함께 사용하기 — DIY NAS를 위한 클라우드 백업

> OpenMediaVault(OMV)는 저렴한 하드웨어에서도 강력한 NAS를 구축할 수 있게 해줍니다. 하지만 로컬 스토리지만으로는 안전하지 않습니다. RcloneView를 추가해 NAS 데이터를 클라우드로 전송하고 재해 복구에 대비하세요.

OpenMediaVault는 DIY 빌더들이 즐겨 찾는 NAS OS입니다 — 오래된 PC, 라즈베리 파이, 또는 전용 하드웨어에서 실행할 수 있습니다. RAID, SMB/NFS 공유, 웹 인터페이스를 제공하지만, 클라우드 백업 기능은 없습니다. RcloneView가 데스크톱에서 이 공백을 메워줍니다. OMV 공유 폴더에 연결해 70개 이상의 클라우드 제공업체와 동기화합니다.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## 왜 OMV + RcloneView인가?

OMV의 내장 기능은 로컬 스토리지를 잘 처리하지만, 클라우드 통합은 제한적입니다. RcloneView는 다음을 추가합니다.

- **70개 이상의 클라우드 제공업체** — Google Drive, S3, B2, Wasabi 등
- **시각적 파일 관리** — NAS와 클라우드 스토리지를 나란히 탐색
- **예약 백업** — 자동화된 오프사이트 보호
- **검증** — Folder Comparison으로 백업 무결성 확인
- **암호화** — crypt 리모트로 비공개 백업

## RcloneView를 OMV에 연결하는 방법

RcloneView는 Windows, macOS, Linux용 데스크톱 앱이며 Docker 이미지가 아니므로 OMV 내부에서는 실행되지 않습니다. 다음 두 가지 구성 중 하나를 선택하세요:

- **공유 폴더를 리모트로 연결(가장 간단)** — 컴퓨터에서 RcloneView를 실행하고 OMV 공유 폴더를 SMB 또는 SFTP 리모트로 추가합니다.
- **OMV에서 rclone 실행** — OMV는 omv-extras 플러그인을 통해 Docker를 지원합니다. 공유 폴더를 볼륨으로 마운트한 rclone 공식 이미지 `rclone/rclone`을 실행하고 `rclone rcd --rc-user=<user> --rc-pass=<pass> --rc-addr=0.0.0.0:5572`로 시작합니다. 그런 다음 RcloneView의 **Settings > Rclone Connections > New Connection**에서 `http://<omv-ip>:5572`와 같은 사용자 이름·비밀번호로 추가하고 **Test Connection**을 누른 뒤 저장하세요. 이후 전송은 NAS에서 실행됩니다. 5572 포트는 로컬 네트워크에서만 접근할 수 있도록 하세요.

예약 작업은 RcloneView가 직접 시작하므로, 항상 켜져 있는 컴퓨터에서 앱을 실행 상태로 두세요.

## 주요 워크플로우

### 공유 폴더를 클라우드로 백업

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="OMV to cloud backup" class="img-large img-center" />

### 야간 오프사이트 백업 예약

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="Schedule OMV backup" class="img-large img-center" />

### 백업 무결성 검증

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Verify OMV backup" class="img-large img-center" />

### 민감한 데이터 암호화

crypt 리모트를 사용해 백업 데이터가 네트워크를 벗어나기 전에 암호화하세요.

## 권장 설정

| OMV 공유 폴더 | 백업 대상 | 일정 |
|-----------|-------------------|----------|
| Documents | Google Drive | 6시간마다 |
| Photos | Backblaze B2 | 매일 밤 |
| Media | Wasabi | 매일 밤 |
| System config | B2 | 매주 |

## 시작하기

1. Windows, macOS 또는 Linux 컴퓨터에 **RcloneView 설치**.
2. OMV 공유 폴더를 SMB 또는 SFTP 리모트로 **연결** — 또는 OMV에서 rclone Docker 이미지로 `rclone rcd`를 실행(omv-extras로 Docker 설치)하고 Rclone Connections에 추가.
3. **클라우드 계정을 추가**하고 백업 작업 생성.
4. **예약 및 검증**.

DIY NAS, 프로급 클라우드 백업.

---

**관련 가이드:**

- [RcloneView로 설정하고 Docker에서 Rclone 실행하기](https://rcloneview.com/support/blog/run-rcloneview-docker-container-cloud-sync)
- [TrueNAS와 RcloneView 함께 사용하기](https://rcloneview.com/support/blog/rcloneview-truenas-cloud-backup-sync)
- [Unraid와 RcloneView 함께 사용하기](https://rcloneview.com/support/blog/run-rcloneview-unraid-server-cloud-sync)

<CloudSupportGrid />
