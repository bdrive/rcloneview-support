---
slug: rcloneview-asustor-nas-cloud-backup
title: "ASUSTOR NAS와 RcloneView로 자동 클라우드 백업 구성하기"
authors:
  - tayson
description: "ASUSTOR NAS 장치는 Docker로 rclone을 실행할 수 있습니다. 컴퓨터의 RcloneView를 여기에 연결해 예약 클라우드 백업을 설정하고, NAS에서 실행되는 전송을 모니터링하세요."
keywords:
  - rcloneview asustor nas
  - asustor nas cloud backup
  - asustor docker rclone
  - asustor cloud sync alternative
  - asustor nas rclone gui
  - asustor automated backup cloud
  - asustor mount cloud storage
  - asustor nas s3 backup
  - asustor cloud file manager
  - rcloneview nas setup
tags:
  - RcloneView
  - nas
  - platform
  - backup
  - cloud-backup
  - guide
  - automation
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# ASUSTOR NAS와 RcloneView로 자동 클라우드 백업 구성하기

> ASUSTOR NAS는 24시간 내내 작동합니다 — 클라우드 백업의 무거운 작업을 NAS에 맡겨 보세요. NAS에서는 rclone을 실행하고, 컴퓨터의 RcloneView로 예약 백업과 실시간 전송 모니터링을 관리합니다.

ASUSTOR NAS 장치는 Intel 또는 ARM 프로세서를 탑재하며, ADM(ASUSTOR Data Master) OS를 실행하고, Portainer 앱이나 명령줄을 통해 Docker를 지원합니다. RcloneView 자체는 Windows, macOS, Linux용 데스크톱 앱이며 Docker 이미지가 아니므로 NAS에서는 실행되지 않습니다. NAS에서 실행되는 것은 일반 rclone입니다. 컨테이너에서 rclone의 원격 제어 데몬을 시작하고 RcloneView를 연결하면, Backblaze B2, Google Drive, S3로의 백업은 NAS에서 실행되고 여러분은 익숙한 2분할 GUI에서 이를 관리할 수 있습니다.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## 왜 NAS에서 클라우드 백업을 실행해야 할까요

클라우드 백업을 워크스테이션이 아닌 NAS에서 직접 실행하면 여러 이점이 있습니다:

- **전송은 NAS에서 실행** — 작업이 시작되면 NAS의 rclone이 데이터를 읽고 업로드합니다. 컴퓨터는 명령을 보내고 진행 상황을 표시합니다.
- **NAS 데이터에 LAN 속도로 접근** — 업로드 전에 네트워크를 통해 PC로 파일을 가져올 필요가 없습니다. NAS가 자체 디스크에서 직접 읽습니다.
- **리모트는 NAS에 저장** — 연결된 상태에서 추가한 클라우드 리모트는 NAS의 rclone 설정에 저장됩니다.
- **워크스테이션 리소스 소모 없음** — 대용량 전송에 드는 CPU 및 대역폭 비용을 NAS로 넘길 수 있습니다.

컴퓨터에 남는 것은 RcloneView 하나입니다. 작업을 관리하는 GUI이자 예약 작업을 시작하는 주체이므로, 항상 켜져 있는 컴퓨터에서 실행 상태로 두세요.

## ASUSTOR NAS 호환성

Docker로 rclone을 실행하려면 다음 조건의 ASUSTOR 모델이 필요합니다:

- **Intel 기반**(x86_64) 프로세서: AS31, AS32, AS33, AS52, AS54, AS61, AS62, AS63, AS64, AS65, AS67, Lockerstor, Lockerstor Pro, Flashstor 시리즈.
- **ARM 기반** 프로세서: Drivestor 및 Drivestor Pro 시리즈(AS11, AS33 ARM 변형) — 사용 중인 모델의 Docker 지원 여부를 확인하세요.
- **ADM 4.0 이상**과 App Central에서 설치한 Docker(Portainer).
- **최소 2GB RAM** 권장(대용량 동시 전송 시 4GB 이상).
- NAS를 관리할 RcloneView가 설치된 **Windows, macOS 또는 Linux 컴퓨터**.

## Docker로 ASUSTOR에서 rclone 실행하기

RcloneView는 Windows, macOS, Linux용 데스크톱 앱입니다. Docker 이미지로 배포되지 않으므로, NAS에서 실행하는 컨테이너는 일반 rclone이며 컴퓨터의 RcloneView가 여기에 연결합니다.

### 1단계 — App Central에서 Docker 설치

1. ADM 웹 인터페이스에서 **App Central**을 엽니다.
2. **Portainer**(또는 사용 가능한 경우 Docker-CE)를 검색합니다.
3. Portainer 앱을 설치하고 실행합니다.

### 2단계 — rclone 컨테이너 배포

Portainer에서 새 컨테이너를 생성하거나, SSH를 사용해 명령줄에서 rclone 공식 이미지 `rclone/rclone`을 원격 제어 모드로 시작하도록 배포합니다:

```bash
docker run -d \
  --name rclone-rcd \
  -p 5572:5572 \
  -v /volume1/Docker/rclone/config:/config/rclone \
  -v /volume1:/data/volume1 \
  --restart unless-stopped \
  rclone/rclone:latest \
  rcd --rc-user=<user> --rc-pass=<pass> --rc-addr=0.0.0.0:5572
```

주요 볼륨 매핑:

- `/volume1/Docker/rclone/config` — rclone 리모트 설정을 영구적으로 저장합니다.
- `/volume1` — 백업 작업을 위해 메인 NAS 볼륨을 rclone에 `/data/volume1`로 노출합니다.

강력한 비밀번호를 사용하고, 5572 포트는 로컬 네트워크에서만 접근할 수 있도록 하세요.

### 3단계 — RcloneView를 NAS에 연결

컴퓨터에서 RcloneView를 열고 **Settings > Rclone Connections > New Connection**으로 이동합니다. 표시 이름, 원격 주소로 `http://your-nas-ip:5572`, 그리고 위 명령의 사용자 이름과 비밀번호를 입력합니다. **Test Connection**을 누른 뒤 저장하고 연결하세요.

<img src="/support/images/en/blog/new-remote.png" alt="RcloneView new remote setup while connected to an ASUSTOR NAS" class="img-large img-center" />

## 클라우드 리모트 연결

RcloneView가 NAS에 연결된 상태에서 클라우드 스토리지 제공업체를 추가하세요:

### NAS 백업을 위한 일반적인 설정

- **Backblaze B2** — 월 $6/TB로 대용량 NAS 백업에 비용 효율적입니다.
- **Wasabi** — 유출 비용(egress fee) 없는 정액제 S3 호환 스토리지입니다.
- **Google Drive** — NAS와 Drive 사이에서 중요한 폴더를 동기화합니다.
- **Amazon S3** — 유연한 스토리지 클래스를 갖춘 엔터프라이즈급 내구성을 제공합니다.
- **SFTP** — 원격 서버나 보조 NAS로 백업합니다.

각 리모트는 NAS의 rclone 설정에 저장됩니다. S3 호환 서비스는 API 키만 있으면 됩니다. Google Drive, OneDrive 같은 OAuth 제공업체는 NAS에 로그인용 브라우저가 없으므로 [브라우저 없이 외부 Rclone에 Google Drive 추가하기](https://rcloneview.com/support/howto/remote-storage-connection-settings/ec2-google-drive-connection)를 따라 토큰을 추가하세요.

## 자동 백업 예약하기

NAS에서 rclone을 실행하면 백업 자체가 데이터 바로 옆인 NAS에서 실행됩니다. 설정 방법은 다음과 같습니다:

### 백업 작업 생성

1. RcloneView의 듀얼 패널 탐색기를 엽니다.
2. 왼쪽 패널을 rclone 컨테이너에서 보이는 NAS 폴더로 설정합니다(예: `/data/volume1/Photos`).
3. 오른쪽 패널을 클라우드 리모트로 설정합니다(예: `backblaze-b2:nas-backup/photos/`).
4. NAS 폴더를 클라우드에 그대로 미러링하려면 **동기화**를, 삭제 반영 없이 새 파일만 추가하려면 **복사**를 선택합니다.
5. 작업에 이름을 지정하여 저장합니다.

<img src="/support/images/en/howto/rcloneview-basic/job-run-click.png" alt="Run a backup job on ASUSTOR NAS with RcloneView" class="img-large img-center" />

### 작업 예약하기

작업이 자동으로 실행되도록 설정합니다(작업 예약은 PLUS 기능이며, 예약 작업은 RcloneView가 직접 시작하므로 시스템 트레이 등에서 앱을 실행 상태로 두세요):

- **매일 오전 2시** — NAS 성능에 영향을 주지 않도록 사용량이 적은 시간대에 백업합니다.
- **주간 전체 동기화** — 대역폭 수요가 가장 낮은 주말에 포괄적인 동기화를 수행합니다.
- **온디맨드** — 중요한 변경 작업 전에 수동으로 백업을 실행합니다.

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="Schedule automated cloud backups on ASUSTOR NAS" class="img-large img-center" />

## 클라우드 스토리지 마운트

마운트는 RcloneView가 실행되는 컴퓨터에서 동작합니다. 내장 rclone을 사용하면 Mount Manager가 리모트를 해당 컴퓨터의 로컬 드라이브나 폴더로 마운트합니다. 다음과 같은 경우에 유용합니다:

- 수동으로 다운로드하지 않고 **보관된 파일에 접근**.
- Media streaming 마운트 유형으로 클라우드 스토리지에서 **미디어 스트리밍**.
- 데스크톱 앱에서 **클라우드 파일을 바로 열기**.

이 가이드는 NAS 앱을 위해 클라우드 스토리지를 NAS 파일 시스템에 마운트하는 방법은 다루지 않습니다.

## 전송 모니터링

백업 작업이 실행되는 동안 RcloneView의 전송 모니터링은 실시간 진행 상황을 보여줍니다:

- 현재 전송 중인 파일
- 전송 속도 및 예상 완료 시간(ETA)
- 오류 및 재시도
- 완료된 파일 수

<img src="/support/images/en/tutorials/wasabi-real-time-monitoring-transferring.png" alt="Monitor NAS cloud backup progress in RcloneView" class="img-large img-center" />

작업 기록을 확인하여 예약된 백업이 성공적으로 완료되었는지 확인하세요. 작업이 실패하는 경우(네트워크 장애, 자격 증명 만료), RcloneView가 문제 해결을 위해 오류를 기록합니다.

## ASUSTOR NAS 백업 모범 사례

- **가장 중요한 데이터부터 시작하세요** — 사진, 문서, 데이터베이스를 먼저 백업하고 미디어 라이브러리는 나중에 진행하세요.
- 인터넷 연결이 포화되지 않도록 업무 시간에는 **대역폭 제한을 사용**하세요: 작업 옵션에서 `--bwlimit 10M`을 설정합니다.
- 랜섬웨어나 실수로 인한 덮어쓰기를 방지하기 위해 클라우드 스토리지에서 **버전 관리를 활성화**하세요.
- **rclone 설정 백업** — NAS의 `/volume1/Docker/rclone/config` 폴더에는 클라우드 자격 증명이 들어 있습니다. 다른 위치에 복사해 두세요.
- **디스크 상태를 모니터링하세요** — 백업이 실행되기 전에 NAS 디스크가 고장 나면 클라우드 백업도 소용이 없습니다. ADM의 스토리지 매니저 알림을 활용하세요.

## 시작하기

1. ASUSTOR App Central에서 **Portainer를 설치**합니다.
2. 위의 볼륨 매핑으로 **rclone 컨테이너를 배포**합니다(`rclone rcd`를 실행하는 `rclone/rclone`).
3. 컴퓨터의 RcloneView를 Settings > Rclone Connections로 **NAS에 연결**합니다.
4. Backblaze B2, S3, Google Drive 또는 지원되는 모든 제공업체의 **클라우드 리모트를 추가**합니다.
5. 가장 중요한 NAS 공유 폴더에 대한 **백업 작업을 생성하고 예약**합니다.
6. **매주 작업 기록을 확인**하여 모든 것이 원활하게 실행되고 있는지 점검합니다.

ASUSTOR NAS는 이미 RAID로 데이터를 로컬에서 보호하고 있습니다. NAS에서 rclone을 실행하고 RcloneView를 제어판으로 사용하면, 전송이 NAS 자체에서 실행되는 진정한 오프사이트 보호를 더할 수 있습니다.

---

**관련 가이드:**

- [클라우드-NAS 브리지: Synology로 백업하기](https://rcloneview.com/support/blog/cloud-to-synology-nas-with-rcloneview)
- [TrueNAS와 함께 RcloneView 사용하기](https://rcloneview.com/support/blog/rcloneview-truenas-cloud-backup)
- [매일 클라우드 백업 자동화하기](https://rcloneview.com/support/blog/automate-daily-cloud-backups-with-rcloneview)

<CloudSupportGrid />
