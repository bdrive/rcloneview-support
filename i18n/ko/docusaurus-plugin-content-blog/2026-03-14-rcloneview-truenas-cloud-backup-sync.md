---
slug: rcloneview-truenas-cloud-backup-sync
title: "TrueNAS와 RcloneView를 함께 사용해 클라우드 백업 및 멀티 클라우드 동기화하기"
authors:
  - tayson
description: "TrueNAS는 로컬 스토리지에 특화되어 있습니다. RcloneView와 함께 사용하면 클라우드까지 확장할 수 있습니다 — 데이터셋을 S3로 백업하고, 풀을 Google Drive와 동기화하며, 하나의 데스크톱 앱에서 멀티 클라우드 스토리지를 관리하세요."
keywords:
  - truenas cloud backup
  - truenas rclone
  - truenas cloud sync
  - truenas s3 backup
  - truenas google drive
  - truenas offsite backup
  - truenas rcloneview
  - truenas cloud storage
  - freenas cloud sync
  - truenas multi cloud
tags:
  - RcloneView
  - nas
  - platform
  - backup
  - cloud-storage
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# TrueNAS와 RcloneView를 함께 사용해 클라우드 백업 및 멀티 클라우드 동기화하기

> TrueNAS는 ZFS 기반의 견고한 로컬 스토리지를 제공합니다. 하지만 로컬 스토리지만으로는 백업 전략이 될 수 없습니다. RcloneView를 추가해 시각적 파일 관리자로 NAS 데이터셋을 클라우드와 동기화하세요.

TrueNAS(구 FreeNAS)는 ZFS 기반의 데이터 무결성으로 신뢰받는, 가장 인기 있는 NAS 운영체제 중 하나입니다. 하지만 ZFS는 드라이브 장애로부터는 보호해 주지만, 화재, 도난, 랜섬웨어, 또는 사이트 전체를 덮치는 재해로부터는 보호해 주지 못합니다. 진정한 데이터 보호를 위해서는 오프사이트 백업이 필요합니다. RcloneView는 TrueNAS 환경에 시각적 클라우드 관리 기능을 더해, 90개 이상의 클라우드 제공업체 중 어디로든 데이터셋을 쉽게 동기화할 수 있게 해줍니다.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## 왜 TrueNAS + RcloneView인가?

TrueNAS는 기본적인 Cloud Sync Tasks 기능을 제공하지만, 범위가 제한적이고 문제 해결이 어렵습니다. RcloneView는 다음을 제공합니다:

- **시각적 파일 탐색** — TrueNAS 파일과 클라우드 스토리지를 나란히 확인
- **90개 이상의 클라우드 제공업체** — TrueNAS Cloud Sync가 기본 지원하는 것보다 훨씬 많음
- **폴더 비교** — 백업이 완전하고 정확한지 검증
- **작업 스케줄링** — 모니터링을 포함한 유연한 스케줄링
- **암호화된 백업** — 제로 지식 암호화를 위한 crypt 리모트

## 배포 옵션

RcloneView는 Windows, macOS, Linux용 데스크톱 GUI 앱입니다. Docker 이미지나 TrueNAS 앱으로 배포되지 않으며 NAS에서 헤드리스로 실행할 수 없으므로, 다음 두 가지 방법 중 하나로 TrueNAS와 함께 사용합니다.

### 데스크톱의 RcloneView + 리모트로 연결한 TrueNAS (가장 간단)

Windows, macOS 또는 Linux 컴퓨터에 RcloneView를 설치하고 TrueNAS 데이터셋을 SFTP 또는 SMB 리모트로 추가하세요. NAS에는 아무것도 설치하지 않으며, 클라우드 스토리지 옆에서 NAS 데이터셋을 탐색할 수 있습니다.

### TrueNAS의 rclone + 제어판 역할의 RcloneView

전송을 NAS 자체에서 실행하려면 NAS에서 일반 rclone을 실행하세요 — 예를 들어 TrueNAS SCALE에서 rclone 공식 Docker 이미지 `rclone/rclone`을 사용하고, `rclone rcd --rc-user=<user> --rc-pass=<pass> --rc-addr=0.0.0.0:5572`로 원격 제어 데몬을 시작합니다. 그런 다음 RcloneView에서 **Settings > Rclone Connections > New Connection**을 열고 `http://<truenas-ip>:5572`와 같은 사용자 이름·비밀번호를 입력한 뒤 **Test Connection**을 누르고 저장하세요. 이후 데이터는 데스크톱을 거치지 않고 TrueNAS에서 클라우드로 바로 전송됩니다. 5572 포트는 로컬 네트워크에서만 접근할 수 있도록 하세요.

어느 방법이든 예약 작업은 RcloneView 앱이 직접 시작하므로, 항상 켜져 있는 컴퓨터에서 앱을 실행 상태로 두세요(시스템 트레이에 둘 수 있습니다).

## 주요 워크플로

### 데이터셋을 S3 또는 B2로 백업

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="TrueNAS to cloud backup" class="img-large img-center" />

한쪽 창에는 TrueNAS 데이터셋을, 다른 쪽 창에는 클라우드 스토리지를 표시하세요. 중요한 데이터셋을 Backblaze B2, AWS S3, 또는 Wasabi로 백업하는 동기화 작업을 만들 수 있습니다.

### 야간 백업 스케줄링

클라우드 사본을 최신 상태로 유지하기 위해 자동화된 야간 백업을 설정하세요:

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="Schedule TrueNAS backup" class="img-large img-center" />

### 백업 무결성 검증

ZFS 체크섬은 로컬 데이터를 보호합니다. 폴더 비교 기능을 사용해 클라우드 백업이 NAS와 일치하는지 검증하세요:

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Verify TrueNAS backup" class="img-large img-center" />

### 업로드 전 암호화

crypt 리모트로 민감한 NAS 데이터를 보호하세요. 백업 제공업체는 파일을 읽을 수 없으며, 오직 사용자만 암호화 키를 보유합니다.

### 멀티 클라우드 이중화

두 개 이상의 제공업체에 동시에 백업하세요. 한 제공업체에 장애가 발생해도 다른 제공업체에 데이터가 안전하게 보관됩니다.

## 권장 백업 전략

| 데이터 유형 | 클라우드 티어 | 스케줄 |
|-----------|-----------|----------|
| 중요 문서 | S3 Standard | 6시간마다 |
| 미디어 라이브러리 | Backblaze B2 | 매일 밤 |
| 아카이브 | S3 Glacier | 매주 |

## 시작하기

1. 데스크톱에 **RcloneView를 설치**한 뒤 TrueNAS를 SFTP 또는 SMB 리모트로 추가하거나, Rclone Connections로 NAS의 `rclone rcd`에 연결
2. 리모트 관리자에서 **클라우드 계정 추가**
3. 중요한 데이터셋에 대해 **백업 작업 생성**
4. 폴더 비교로 **스케줄 설정 및 검증**

ZFS는 로컬에서 데이터를 보호합니다. RcloneView는 그 외 모든 곳에서 데이터를 보호합니다.

---

**관련 가이드:**

- [RcloneView로 설정하고 Docker에서 Rclone 실행하기](https://rcloneview.com/support/blog/run-rcloneview-docker-container-cloud-sync)
- [NAS를 여러 클라우드로 백업하기](https://rcloneview.com/support/blog/backup-nas-to-multiple-clouds-rcloneview)
- [클라우드 백업 암호화하기](https://rcloneview.com/support/blog/encrypt-cloud-backups-crypt-remote-guide-rcloneview)

<CloudSupportGrid />
