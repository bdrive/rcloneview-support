---
slug: create-google-drive-client-id-for-rclone-step-by-step-rcloneview
title: "rclone용 Google Drive 클라이언트 ID 직접 만들기 — 단계별 가이드 (2026)"
authors:
  - tayson
description: "rclone용 Google Drive 클라이언트 ID를 단계별로 직접 만들고, RcloneView의 New Remote 또는 Edit Remote에 붙여 넣어 느린 목록 조회와 403 오류를 피하세요."
keywords:
  - rclone용 Google Drive 클라이언트 ID 만들기
  - rclone Google Drive 클라이언트 ID
  - rclone client_id client_secret
  - Google Drive OAuth 클라이언트 rclone
  - rclone Google Drive 403
  - rclone 공유 클라이언트 ID 느림
  - Google Drive API 자격 증명 rclone
  - RcloneView Google Drive 설정
  - rclone GUI Google Drive
tags:
  - RcloneView
  - google-drive
  - rclone
  - guide
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# rclone용 Google Drive 클라이언트 ID 직접 만들기 — 단계별 가이드 (2026)

> 개인 OAuth 클라이언트 ID를 사용하면 Google Drive 리모트가 다른 모든 rclone 사용자와 할당량을 나누지 않고 자체 API 할당량을 갖게 됩니다.

명령줄에서 rclone을 이미 사용하고 있다면 Google Drive 목록 조회가 매우 느리거나 403 오류로 실패하는 경험을 해 보셨을 것입니다. 흔한 원인은 rclone의 공유 클라이언트 ID로, 이 API 할당량은 자신의 클라이언트 ID를 설정하지 않은 모든 사용자가 함께 씁니다. RcloneView는 같은 rclone 엔진과 같은 `rclone.conf`를 사용하므로 해결 방법도 동일합니다. 클라이언트 ID를 한 번 만들고 리모트에 입력하면 됩니다. RcloneView는 Windows, macOS, Linux에서 하나의 창으로 90개 이상의 프로바이더를 마운트하고 동기화하며, Drive 리모트가 아직 공유 ID를 사용 중이면 알려 줍니다.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## RcloneView가 비어 있는 client_id를 경고하는 이유

최신 RcloneView 빌드(버전 1.7 이상 — 알림이 보이지 않으면 업데이트하세요)에서는 Google Drive 리모트의 `client_id` 필드가 비어 있을 때 **New Remote**와 **Edit Remote**에 알림이 표시됩니다. rclone의 공유 클라이언트 ID는 느리거나 403을 반환할 수 있다는 내용입니다. 그 옆에는 **How to create your own client ID** 링크가 있으며, `rclone.org/drive/#making-your-own-client-id`의 rclone 공식 가이드를 엽니다. RcloneView는 자체 검증된 클라이언트 ID를 제공하지 않습니다 — 직접 만든 자격 증명은 사용자의 Google 계정에 속합니다.

이 알림은 **Media streaming** 유형으로 만든 Google Drive 마운트에도 나타나며, 이 경우 느린 목록 조회는 먼저 재생 끊김으로 드러납니다.

<img src="/support/images/en/blog/new-remote.png" alt="Google Drive 리모트를 추가하는 RcloneView New Remote 대화 상자" class="img-large img-center" />

## Google Cloud Console에서 단계별로 진행하기

rclone 가이드가 공식 참고 자료이며, 개요는 다음과 같습니다.

1. Google Cloud Console에 로그인하고 새 프로젝트를 만듭니다(또는 기존 프로젝트를 선택합니다).
2. 해당 프로젝트에서 **Google Drive API**를 사용 설정합니다.
3. OAuth 동의 화면을 구성하고, 자신의 Google 계정을 사용자로 추가한 뒤 rclone에 필요한 Drive 범위를 추가합니다.
4. 유형이 **Desktop app**인 **OAuth client ID**를 만듭니다.
5. **client ID**와 **client secret**을 복사합니다.

Google은 이 화면들을 자주 변경하므로 오래된 스크린샷이 아니라 rclone 가이드의 최신 문구를 따르세요.

## RcloneView에 자격 증명 붙여 넣기

**Remote Manager**를 열고 Google Drive 리모트를 선택한 뒤 **Edit**를 클릭하거나, **New Remote**로 새 리모트를 만드세요. `client_id`와 `client_secret`에 값을 입력하고 저장한 다음 브라우저 창에서 다시 인증합니다. `client_id`가 채워지면 알림이 사라집니다.

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="RcloneView 탐색기 패널에 Google Drive와 다른 클라우드를 나란히 연 화면" class="img-large img-center" />

RcloneView가 어떤 설정 파일을 편집하는지 궁금하신가요? Remote Manager의 **Where are my remotes saved?**가 `rclone.conf` 경로를 무료로 보여 줍니다. CLI 머신의 리모트를 가져오려면 **Import remotes from a file**(PLUS — 14일 무료 체험에 포함되며, Remote Import & Export에는 별도의 7일 체험도 있습니다)이 각 리모트를 비교하고 Keep mine, Use imported, Keep both 중에서 선택하게 해 줍니다.

## 대용량 Drive 작업을 안전하게 실행하기

개인 클라이언트 ID는 공유 할당량 병목을 없애 주지만, Google의 하루 약 750 GB 업로드 한도는 여전히 적용됩니다. RcloneView는 며칠 동안 재시도하는 대신 "Google Drive daily upload limit reached"로 작업을 멈추며, 나중에 다시 실행하면 이미 복사된 파일은 건너뜁니다. **Job Scheduling**(PLUS)으로 복사가 끝날 때까지 매일 다시 실행할 수 있으며, 수동 실행과 **Dry Run**은 무료로 유지됩니다.

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="반복 Google Drive 복사 작업을 위한 RcloneView 작업 예약 단계" class="img-large img-center" />

<img src="/support/images/en/howto/rcloneview-basic/mount-from-remote-explorer.png" alt="RcloneView 리모트 탐색기에서 Google Drive 폴더 마운트하기" class="img-large img-center" />

## 시작하기

1. [rcloneview.com](https://rcloneview.com/src/download.html)에서 **RcloneView를 다운로드**합니다.
2. rclone 가이드를 참고해 Google Cloud Console에서 Desktop app OAuth 클라이언트를 만듭니다.
3. New Remote 또는 Edit Remote에 `client_id`와 `client_secret`을 붙여 넣고 다시 인증합니다.
4. 드라이브를 탐색하고 Dry Run을 실행한 뒤 복사 또는 동기화 작업을 시작합니다.

Google Cloud Console에서의 짧은 설정만으로 자체 할당량으로 응답하는 Drive 리모트를 얻을 수 있습니다.

---

**관련 가이드:**

- [Google Drive 403 오류 및 속도 제한 해결: RcloneView 실전 가이드](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview)
- [RcloneView로 Rclone 설정 백업, 마이그레이션 및 관리하기](https://rcloneview.com/support/blog/backup-migrate-rclone-config-rcloneview)
- [RcloneView로 Windows 및 macOS에서 Google Drive를 로컬 드라이브로 마운트하기](https://rcloneview.com/support/blog/mount-google-drive-local-drive-rcloneview)

<CloudSupportGrid />
