---
slug: rcloneview-proxmox-ve-cloud-backup
title: "Proxmox VE에서 RcloneView 실행하기 — 가상 머신과 컨테이너를 위한 클라우드 백업"
authors:
  - tayson
description: "Proxmox VE는 VM과 컨테이너를 호스팅합니다. RcloneView를 추가하여 VM 데이터, ISO 라이브러리, 설정을 클라우드 스토리지에 백업하고 오프사이트 재해 복구를 준비하세요."
keywords:
  - proxmox cloud backup
  - proxmox rclone
  - proxmox offsite backup
  - proxmox ve cloud sync
  - proxmox backup s3
  - proxmox google drive backup
  - proxmox rcloneview
  - proxmox vm backup cloud
  - proxmox disaster recovery
  - proxmox cloud storage
tags:
  - RcloneView
  - platform
  - docker
  - backup
  - disaster-recovery
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Proxmox VE에서 RcloneView 실행하기 — 가상 머신과 컨테이너를 위한 클라우드 백업

> Proxmox VE는 VM을 로컬에 백업합니다. 하지만 로컬 백업만으로는 하드웨어 고장, 화재, 도난에서 살아남을 수 없습니다. RcloneView를 추가해 VM 백업을 클라우드 스토리지로 전송하여 완전한 재해 복구를 갖추세요.

Proxmox VE는 홈랩과 프로덕션 환경에서 가상 머신과 LXC 컨테이너를 구동하는 가장 인기 있는 오픈소스 하이퍼바이저 중 하나입니다. 내장된 Proxmox Backup Server는 로컬 백업을 훌륭하게 처리하지만, 로컬 전용 백업만으로는 부족합니다. RcloneView는 VM 백업, ISO 라이브러리, 설정 내보내기를 S3, B2, Google Drive 등 원하는 클라우드 제공업체로 전송하는 클라우드 계층을 추가합니다.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Proxmox에 클라우드 백업이 필요한 이유

Proxmox의 로컬 백업은 VM 손상과 실수로 인한 삭제로부터 보호해줍니다. 클라우드 백업은 다음으로부터 보호해줍니다:

- **하드웨어 고장** — 서버 전체가 다운되는 경우
- **랜섬웨어** — 로컬 백업이 VM과 함께 암호화되는 경우
- **물리적 재해** — 화재, 홍수, 도난
- **사이트 장애** — 데이터센터나 홈랩이 사라지는 경우

## 배포 옵션

RcloneView는 Windows, macOS, Linux용 데스크톱 GUI 앱입니다. 그래픽 데스크톱 환경이 필요하므로 Proxmox 호스트에서 헤드리스 Docker 또는 LXC 컨테이너로는 실행되지 않습니다. 대신 다음 구성을 사용하세요:

### LXC 컨테이너의 rclone + 데스크톱의 RcloneView

백업 스토리지에 접근할 수 있는 작은 LXC 컨테이너를 만들고, 그 안에 rclone을 설치한 뒤 `rclone rcd --rc-user=<user> --rc-pass=<pass> --rc-addr=0.0.0.0:5572`로 원격 제어 데몬을 시작합니다. 컴퓨터의 RcloneView에서 **Settings > Rclone Connections > New Connection**을 열고 `http://<container-ip>:5572`와 같은 사용자 이름·비밀번호를 입력한 뒤 **Test Connection**을 누르고 저장하세요. 이후 전송은 백업 바로 옆인 컨테이너 안에서 실행됩니다. 5572 포트는 로컬 네트워크에서만 접근할 수 있도록 하세요.

### Linux 데스크톱 VM

RcloneView의 Linux 빌드(x86_64 및 ARM64)는 데스크톱 환경이 있는 VM에서 실행됩니다. Linux 데스크톱 VM을 만들고 백업 스토리지에 접근할 수 있게 한 뒤, Proxmox 콘솔이나 원격 데스크톱 세션으로 RcloneView를 사용하세요.

### 워크스테이션의 RcloneView

자신의 컴퓨터에서 RcloneView를 실행하고 Proxmox 백업 스토리지를 SFTP 리모트로 연결할 수도 있습니다.

예약 작업은 RcloneView가 직접 시작하므로, 어떤 구성을 선택하든 야간 예약이 실행되도록 앱을 실행 상태로 두세요.

## 주요 워크플로

### VM 백업을 클라우드로 동기화

RcloneView를 Proxmox 백업 스토리지에 연결하고 클라우드로 동기화합니다:

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="Proxmox backup to cloud" class="img-large img-center" />

### 야간 오프사이트 백업 예약

Proxmox가 로컬 백업을 생성한 후, RcloneView가 이를 클라우드로 전송합니다:

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="Schedule Proxmox cloud backup" class="img-large img-center" />

### ISO 라이브러리 백업

ISO 모음과 컨테이너 템플릿은 다시 만들기 어렵습니다. 이를 클라우드 스토리지에 백업하세요.

### 백업 무결성 확인

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Verify Proxmox backup" class="img-large img-center" />

### 민감한 VM 데이터 암호화

VM 백업에는 민감한 데이터가 포함될 수 있습니다. 업로드 전에 crypt 리모트를 사용하여 암호화하세요.

## 권장 전략

| 데이터 유형 | 클라우드 티어 | 보관 기간 |
|-----------|-----------|-----------|
| VM 백업 (최근) | S3 / B2 | 최근 7일 |
| VM 백업 (아카이브) | S3 Glacier | 최근 90일 |
| ISO 라이브러리 | B2 | 영구 |
| Proxmox 설정 | Google Drive | 최근 30일 |

## 시작하기

1. **RcloneView를 구성**하세요 — LXC 컨테이너의 `rclone rcd`에 데스크톱의 RcloneView를 연결하거나, Linux 데스크톱 VM을 쓰거나, 워크스테이션에서 SFTP로 연결합니다.
2. 백업 대상을 위한 **클라우드 계정을 추가**하세요.
3. 백업 스토리지를 대상으로 하는 **동기화 작업을 생성**하세요.
4. 로컬 백업 완료 후 **실행되도록 예약**하세요.
5. Folder Comparison으로 **정기적으로 확인**하세요.

로컬 백업은 실수로부터 여러분을 구해줍니다. 클라우드 백업은 재해로부터 여러분을 구해줍니다.

---

**관련 가이드:**

- [RcloneView로 설정하고 Docker에서 Rclone 실행하기](https://rcloneview.com/support/blog/run-rcloneview-docker-container-cloud-sync)
- [랜섬웨어로부터 보호하기](https://rcloneview.com/support/blog/protect-cloud-storage-ransomware-backup-rcloneview)
- [클라우드 백업 암호화하기](https://rcloneview.com/support/blog/encrypt-cloud-backups-crypt-remote-guide-rcloneview)

<CloudSupportGrid />
