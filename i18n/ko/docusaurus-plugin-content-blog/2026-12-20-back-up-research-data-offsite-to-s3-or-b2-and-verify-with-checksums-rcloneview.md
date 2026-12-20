---
slug: back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview
title: "연구 데이터를 S3 또는 Backblaze B2에 오프사이트 백업하고 체크섬으로 모든 파일 검증하기 — 명령줄 없이"
authors:
  - alex
description: "RcloneView로 연구 데이터를 Amazon S3 또는 Backblaze B2에 오프사이트 백업한 다음, Enable checksum과 해시 기반 Folder Compare로 모든 파일을 체크섬으로 검증하세요."
keywords:
  - 연구 데이터를 S3 또는 Backblaze B2에 오프사이트 백업하고 체크섬으로 모든 파일 검증
  - 연구 데이터 오프사이트 백업
  - 체크섬으로 백업 검증
  - 연구실 데이터 Amazon S3 백업
  - Backblaze B2 연구 데이터 백업
  - MD5 SHA1 체크섬 클라우드 백업 검증
  - 연구 데이터 3-2-1 규칙
  - 폴더 비교 해시 사용
  - rclone 체크섬 GUI
  - RcloneView 연구 데이터
tags:
  - RcloneView
  - backup
  - amazon-s3
  - backblaze-b2
  - university
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 연구 데이터를 S3 또는 Backblaze B2에 오프사이트 백업하고 체크섬으로 모든 파일 검증하기 — 명령줄 없이

:::tip[빠른 답변]

- **Enable checksum**을 켠 Copy 작업으로 데이터 폴더를 S3 또는 B2 버킷에 복사한 다음, **Use hashes for comparison**을 켜고 **Compare**를 실행해 모든 파일이 해시로 일치하는지 확인합니다.
- 4단계, 터미널 없이 진행합니다. 준비물: 버킷과 액세스 키, 로컬 디스크나 SFTP로 접근 가능한 연구실 서버의 데이터, RcloneView 1.7 이상.
- Copy 작업, Enable checksum, 해시를 쓰는 Folder Compare, Dry Run, Job History는 무료입니다. 매일 밤 실행은 Job Scheduling(PLUS), 덮어쓴 버전 보관은 Keep old versions(PLUS)를 씁니다.

:::

연구실의 장비 출력, 분석 스크립트, 내년 논문의 바탕이 될 데이터셋이 워크스테이션 한 대나 연구실 서버 한 대에 있습니다. 두 대학의 데이터 관리 가이드는 같은 조언을 합니다: 두 종류의 저장 매체에 사본 세 개를 두고, 그중 하나는 오프사이트에 두라는 것입니다([Indiana University](https://rdc.iu.edu/faqs/storage-compute-analysis/best-practices-for-backing-up-research-data/), [University of Cambridge](https://data.cam.ac.uk/data-management-guide/looking-after-your-data)). Indiana University는 데이터를 복원할 수 있는지 정기적으로 테스트하라고 덧붙입니다. 이 글은 오프사이트 사본과 "정말 전부 있는가" 확인을 만듭니다.

<!-- truncate -->

## 시작하기 전에

- **스토리지 승인.** 오프사이트 위치는 데이터의 보안 등급에 맞고 소속 기관이 승인한 서비스여야 합니다. 민감한 데이터를 올리기 전에 연구 데이터 담당 부서나 IT 보안팀에 문의하세요. 이 글은 S3나 B2에 대해 어떤 규정 준수 주장도 하지 않습니다.
- **버킷과 키.** Amazon S3: Access Key ID, Secret Access Key, 버킷 리전([AWS 키 가이드](https://rcloneview.com/support/howto/cloud-storage-setting/aws-account-info)). Backblaze B2: Application Key ID와 Application Key([B2 가이드](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)).
- **소스.** 워크스테이션의 폴더, 외장 드라이브, 또는 **SFTP**로 연결하는 연구실 서버([SFTP 가이드](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)).
- Windows, macOS 또는 Linux의 **RcloneView 1.7 이상**. 작업 재시도와 Dry Run에서 Run은 1.7부터 작동합니다.
- **시간.** 설정에 약 15분. 큰 데이터셋의 첫 업로드는 몇 시간에서 며칠이 걸릴 수 있으며, 그 뒤 해시 확인은 모든 파일을 다시 읽습니다.

## 체크섬 확인에 양쪽의 같은 해시가 필요한 이유

체크섬 확인은 양쪽 끝이 **같은 종류**의 해시를 보고할 수 있을 때만 작동합니다. rclone 문서에 따르면 두 스토리지 시스템 사이에서 체크섬을 검증하려면 "they must support a common hash type"이어야 합니다([rclone overview](https://rclone.org/overview/)). 2026년 12월 기준으로 그 표는 다음과 같습니다:

| 스토리지 | rclone이 읽을 수 있는 해시 |
|---|---|
| 로컬 디스크 | 모든 종류 |
| SFTP 서버 | MD5, SHA-1(서버가 허용하는 경우) |
| Amazon S3 | MD5 |
| Backblaze B2 | SHA-1 |
| SMB 공유 | 없음 |

로컬 디스크나 SFTP와 S3는 MD5를 공유하고, 로컬 디스크나 SFTP와 B2는 SHA-1을 공유합니다. SMB 공유는 해시가 없으므로 SMB에서 하는 해시 비교는 아무것도 증명하지 못합니다. 대신 연구실 서버에서 SFTP로, 또는 로컬 디스크에서 복사하세요. 큰 파일의 경우 rclone은 업로드할 때 해시를 추가 메타데이터로 저장합니다: S3에서는 `X-Amz-Meta-Md5chksum`([rclone S3](https://rclone.org/s3/)), B2에서는 `large_file_sha1`([rclone B2](https://rclone.org/b2/)). 다른 도구로 업로드한 객체에는 이것이 없을 수 있으므로, 검증에 쓰는 도구로 백업하세요.

## 1단계 — 버킷을 리모트로 추가하기

1. **+ New Remote**를 클릭합니다.
2. **Provider** 탭에서 **Amazon S3**(또는 **Backblaze B2**)를 선택합니다.
3. **Options** 탭에 키(S3는 리전도)를 입력하고 리모트 이름을 `lab-offsite` 등으로 지정한 뒤 **Save**를 클릭합니다.
4. 데이터가 연구실 서버에 있다면 같은 방법으로 **SFTP** 리모트로 추가합니다.

이제 Explorer 창에 `lab-offsite`가 보이고 버킷이 나열됩니다. 그 안에 `lab-backup/2026` 같은 폴더를 만드세요.

## 2단계 — Enable checksum을 켠 Copy 작업 만들기

1. 왼쪽 창에 데이터 폴더를, 오른쪽 창에 `lab-backup/2026`을 엽니다.
2. **Home** 탭의 **Copy**를 클릭합니다. Copy는 버킷의 어떤 것도 지우지 않습니다.
3. **Configure Storage:** 작업 이름을 `lab-offsite-copy`로 지정합니다(영문자, 숫자, `-`, `_`만).
4. **Advanced Settings:** **Enable checksum**에 체크합니다. 그러면 rclone이 수정 시간과 크기 대신 해시와 크기로 파일을 비교합니다. **Retry the entire operation if it fails this many times**는 기본값 3으로 둡니다.

<img src="/support/images/en/howto/rcloneview-basic/sync-advanced-settings-details.png" alt="RcloneView 작업의 Advanced Settings 단계: 전송 수, Enable checksum 옵션, 재시도 횟수" class="img-large img-center" />

5. **Filtering Settings:** 오프사이트에 필요 없는 임시 데이터, 예를 들어 `tmp/` 폴더를 제외합니다. 모두 백업하려면 비워 두세요([Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)).
6. **Save to Jobs**를 클릭합니다.

이제 **Job Manager**에 `lab-offsite-copy`가 보입니다.

## 3단계 — Dry run 후 실행하기

1. **Job Manager**에서 작업을 선택하고 **Dry run**을 클릭합니다. 파일 수와 크기가 데이터 폴더와 일치하는지 확인합니다.
2. 미리보기에서 **Run**을 클릭해 실제 복사를 시작합니다.

이제 **Transfer** 탭에 진행률, 속도, 파일 수가 보입니다. 완료될 때까지 컴퓨터가 절전 모드로 들어가지 않게 하세요.

## 4단계 — 해시 비교로 모든 파일 검증하기

복사가 끝나면 작업과 별개로 확인합니다:

1. 왼쪽에 데이터 폴더, 오른쪽에 `lab-backup/2026`을 그대로 둡니다.
2. **Use hashes for comparison**을 켠 상태로 **Home** 탭의 **Compare**를 클릭해, 크기 대신 해시로 파일을 비교합니다([Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)).
3. **Comparison Completed** 요약을 읽습니다.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Windows의 RcloneView Comparison Completed 요약: Left Only 10, Right Only 0, Different 0, Identical 27" class="img-large img-center" />

원하는 결과는 **Left Only 0**과 **Different 0**이며, 모든 파일이 동일한 것으로 집계되는 것입니다. 위 예시에서는 10개 파일이 왼쪽에만 있으므로 아직 대상에 도착하지 않았습니다.

4. 왼쪽에만 있거나 다른 파일이 있으면 **Show left-only files**와 **Show different files**를 클릭해 목록을 보고 작업을 다시 실행합니다.

## 제대로 되었는지 확인하기

1. **Job Manager**를 열고 `lab-offsite-copy` 옆의 **History** 아이콘을 클릭합니다.
2. 최근 실행이 **Completed**여야 합니다. 세부 정보를 열면 **Changed Items**에 각 파일이 Transferred로 나열되며, Failed 행이 있다면 조사할 대상입니다([Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)).
3. 작업을 한 번 더 실행합니다. 바뀐 것이 없으면 0개 파일을 전송합니다.

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-02.png" alt="RcloneView 백업 작업의 Job history 창: Manual 실행 1건이 completed, 0 B, 0 files로 표시되고 날짜 필터 버튼이 있음" class="img-large img-center" />

4. 복원 테스트를 합니다: 버킷의 하위 폴더 하나를 빈 로컬 폴더로 복사하고 파일 몇 개를 열어 봅니다.

<RvCta title="해시로 확인하는 연구 데이터 오프사이트 백업" subtitle="연구실 데이터를 S3 또는 Backblaze B2에 복사하고, rclone 명령을 쓰지 않고 해시 기반 Folder Compare로 모든 파일을 확인합니다." bullets={["모든 작업에서 Enable checksum 무료", "크기만이 아니라 해시로 비교", "Job Scheduling(PLUS)으로 매일 밤 실행"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 더 나아가기

Run을 기억해서 눌러야 하는 백업은 바쁜 학기에 밀리기 마련입니다. **Job Scheduling**(PLUS — 14일 무료 체험에 포함)은 작업 대화상자의 4단계에서 `lab-offsite-copy`를 매일 밤 실행하며, **Simulate**로 다음 실행 시간을 보여 줍니다. 버킷이 이름 변경과 정리를 반영하도록 단방향 Sync로 바꾼다면 **Keep old versions**(PLUS)를 켜세요. 덮어쓰거나 삭제될 파일이 타임스탬프가 붙은 백업 폴더로 이동하고, **Versions to keep**이 오래된 것을 정리합니다. 각 실행 후 무인 해시 확인을 원하면 **Batch Jobs**(PLUS, 7일 체험) 워크플로로 Copy Folder 단계와 **Check** 단계를 연결할 수 있으며, Check는 파일이 다르면 실패합니다.

## 실패할 때

| 증상 | 원인 | 해결 |
|---|---|---|
| 복사 후 Compare에서 파일이 다르게 표시됨 | 복사 중 소스가 바뀌었거나, 양쪽이 공유하는 해시 종류가 없음 | 작업을 다시 실행한 뒤 다시 비교. SMB가 아니라 SFTP나 로컬 디스크에서 복사 |
| 해시 비교는 실행되지만 아무것도 증명하지 못함 | 소스가 SMB 공유(해시 없음) | 연구실 서버를 SFTP로 추가하거나 로컬 디스크에서 복사 |
| 버킷을 나열하거나 쓸 때 액세스 거부 | 키에 해당 버킷 권한이 없거나 리전이 틀림 | 키 권한이나 리전을 고치고 리모트를 편집([S3 액세스 오류](https://rcloneview.com/support/blog/fix-s3-access-denied-permission-errors-rcloneview)) |
| Job History에 **Errored** 표시 | 긴 업로드 중 네트워크 끊김 | 작업은 전체 실행을 최대 3회 재시도함. 다시 실행하면 누락된 파일만 전송됨 |
| Changed Items에 일부 파일이 **Failed**로 표시됨 | 소스의 권한 문제나 읽을 수 없는 파일 | 내 계정이 소스에서 그 파일을 읽을 수 있는지 확인한 뒤 작업을 다시 실행([B2 오류](https://rcloneview.com/support/blog/fix-backblaze-b2-sync-errors-rcloneview)) |

## FAQ

**Enable checksum이 백업을 느리게 하나요?** 모든 파일의 해시를 읽고 비교하므로, 큰 데이터셋에서는 확인 단계가 크기만 비교하는 실행보다 오래 걸린다고 예상하세요.

**해시가 일치하면 무결성이 보장되나요?** 양쪽이 같은 해시 종류를 공유하는 경우, 확인 시점에 버킷 사본이 그 해시로 소스와 일치함을 확인해 줍니다. 복원 테스트나 기관의 보존 규정을 대신하지는 않습니다.

**대신 OneDrive를 써도 되나요?** 기관이 OneDrive를 승인했다면 같은 단계가 적용됩니다. 비교를 신뢰하기 전에 rclone의 overview 표에서 양쪽이 공유하는 해시 종류를 확인하세요.

## 무료 기능과 PLUS가 필요한 기능

- 직접 실행하는 Copy와 Sync 작업, Enable checksum 포함: 무료
- Use hashes for comparison을 쓰는 Folder Compare: 무료
- Dry Run과 Changed Items가 있는 Job History: 무료
- Job Scheduling과 Keep old versions: PLUS
- Batch Jobs(Check 단계 포함): PLUS, 7일 체험 제공

PLUS 기능은 14일 무료 체험에 포함됩니다. [가격](https://rcloneview.com/src/pricing.html)을 확인하세요.

## 다음 단계

첫 해시 비교가 깨끗하게 나오면 오프사이트 사본이 최신 상태를 유지하도록 작업을 예약하세요. [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)에서 스케줄러를 단계별로 설명합니다.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [rclone overview(해시 종류)](https://rclone.org/overview/) · [rclone Amazon S3 백엔드](https://rclone.org/s3/) · [rclone Backblaze B2 백엔드](https://rclone.org/b2/)

---

**관련 가이드:**

- [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [AWS S3 및 S3 호환 스토리지](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3)
- [집에서 하는 3-2-1 백업: NAS와 클라우드 하나](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [RcloneView에서 클라우드 동기화 체크섬 불일치 오류 해결하기](https://rcloneview.com/support/blog/fix-cloud-sync-checksum-mismatch-rcloneview)
- [RcloneView의 Check와 Compare 기능으로 클라우드 파일 무결성 검증하기](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)

<CloudSupportGrid />
