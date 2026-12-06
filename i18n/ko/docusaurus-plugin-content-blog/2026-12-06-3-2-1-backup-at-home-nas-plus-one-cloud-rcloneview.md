---
slug: 3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview
title: "집에서 하는 3-2-1 백업: NAS와 클라우드 하나, 데스크톱에서 설정하기"
authors:
  - kai
description: "RcloneView로 집에서 3-2-1 백업: 데스크톱에서 작업 하나로 NAS를 Backblaze B2와 USB 드라이브에 복사하고, 결과를 확인한 다음 예약하세요."
keywords:
  - "집에서 하는 3-2-1 백업 NAS와 클라우드 하나"
  - 3-2-1 백업 Synology Backblaze B2
  - NAS 클라우드 오프사이트 백업
  - NAS를 외장 USB 드라이브와 클라우드에 백업
  - rclone NAS를 Backblaze B2로 복사 GUI
  - 하나의 소스 여러 대상 백업
  - 데스크톱에서 가정용 NAS 백업
  - RcloneView 1:N 복사 작업
  - NAS를 B2로 백업 예약
tags:
  - RcloneView
  - nas
  - synology
  - backblaze-b2
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 집에서 하는 3-2-1 백업: NAS와 클라우드 하나, 데스크톱에서 설정하기

:::tip[빠른 답변]

- 원본은 NAS에 두고, 데스크톱에서 Copy 작업 하나를 실행해 같은 폴더를 USB 드라이브와 Backblaze B2 버킷에 씁니다. 그러면 사본 세 개, 두 종류의 미디어, 그중 하나는 오프사이트가 됩니다.
- 터미널 없이 6단계: NAS 연결, B2 연결, USB 폴더 선택, 대상이 두 개인 작업 만들기, Dry Run, 실행.
- 리모트, 1:N 작업, Dry Run, Job History는 무료입니다. 매일 밤 실행하려면 Job Scheduling(PLUS)이 필요합니다.

:::

가족 사진, 스캔한 문서, 미디어가 모두 집에 있는 NAS 한 대에 있습니다. RAID는 디스크 고장은 막아 주지만, 화재나 도난, 공유 폴더를 암호화하는 랜섬웨어는 막지 못합니다. 명령줄을 배우지 않고 집 밖에 사본을 하나 더 두고 싶습니다.

<!-- truncate -->

## 시작하기 전에

Backblaze가 [설명하는](https://www.backblaze.com/blog/the-3-2-1-backup-strategy/)(2026년 12월 기준) 3-2-1 규칙: 데이터 사본 세 개, 서로 다른 두 종류의 저장 미디어, 그중 하나는 오프사이트. 여기서는 NAS(사본 1), USB 드라이브(사본 2), Backblaze B2(사본 3, 오프사이트)입니다.

- **데스크톱 또는 노트북**과 RcloneView 1.7 이상(Windows, macOS 또는 Linux). RcloneView는 NAS 패키지가 아니라 데스크톱 GUI 앱입니다. 컴퓨터에서 실행되고 네트워크로 NAS에 접근합니다. 데이터는 NAS → 컴퓨터 → USB 드라이브와 B2로 이동하므로, 실행 중에는 컴퓨터가 켜져 있어야 합니다.
- **NAS의 파일 서비스**: SMB, SFTP 또는 WebDAV를 켜고, 백업할 공유 폴더를 읽을 수 있는 NAS 계정.
- **Backblaze B2 버킷**과 애플리케이션 키(Key ID + Application Key). 키에 대한 설명은 Backblaze의 [Create and Manage App Keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)에 있습니다.
- 컴퓨터에 연결된 **USB 드라이브**, 백업할 폴더를 담을 만큼의 여유 공간.

## 1단계 — NAS 연결하기

1. 같은 네트워크에 Synology NAS가 있으면 RcloneView가 자동으로 목록에 표시합니다(General settings의 **Auto-detect Synology NAS**). NAS를 고르고 연결 방법을 선택합니다: **WebDAV**, **SMB**, **FTP** 또는 **SFTP**.
2. 그렇지 않으면 **Remote** 탭에서 **+ New Remote**를 클릭하고 SMB, SFTP 또는 WebDAV를 직접 선택합니다.
3. 호스트(예: `192.168.1.100`)와 포트(WebDAV는 전체 URL), 그리고 NAS **Username**과 **Password**를 입력합니다. **Remote Name**은 `HomeNAS`처럼 알아보기 쉽게 바꿉니다.
4. **Add Remote**를 클릭합니다.

이제 Explorer 창에서 리모트를 열면 NAS 공유 폴더가 보입니다. 각 연결 방법은 튜토리얼 [RcloneView와 Synology NAS 연동](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)에서 다룹니다.

<img src="/support/images/en/tutorials/synology-nas-auto-detect.png" alt="로컬 네트워크에서 감지된 Synology NAS 장치 목록. 장치 이름, IP 주소, DSM 포트가 표시된 RcloneView 화면" class="img-large img-center" />

## 2단계 — Backblaze B2 연결하기

1. **+ New Remote**를 클릭하고 검색창에 `b2`를 입력합니다. **Backblaze B2**를 선택합니다.
2. **Remote name**을 입력합니다(예: `B2Offsite`).
3. Key ID를 **account**에, Application Key를 **key**에 붙여넣습니다.
4. **Add Remote**를 클릭합니다.

이제 Explorer 창에서 `B2Offsite`를 열면 버킷이 보입니다. 자세한 내용: [Backblaze B2 가이드](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze).

<img src="/support/images/en/howto/remote-storage-connection-settings/remote-configure-backblaze-b2.png" alt="Remote name, account, key 필드와 Add Remote 버튼이 있는 RcloneView Backblaze B2 리모트 양식" class="img-large img-center" />

## 3단계 — USB 드라이브의 폴더 고르기

1. 두 번째 Explorer 창을 열고 로컬 디스크를 선택합니다.
2. USB 드라이브를 열고 `NAS-Backup` 같은 백업용 폴더를 만듭니다(마우스 오른쪽 클릭 › **New Folder**).

이제 창에 빈 폴더가 보입니다. macOS에서 드라이브가 보이지 않으면 `/Volumes`를 탐색해 그곳에 Alias 리모트를 만드세요([macOS의 외장 SSD](https://rcloneview.com/support/howto/FAQ/set-external-ssd-as-destination-macos) 참고).

## 4단계 — 대상이 두 개인 Copy 작업 하나 만들기

**Sync**가 아니라 **Copy**를 사용하세요. 단방향 동기화는 각 대상을 NAS와 똑같이 맞추므로, NAS에서 삭제되거나 암호화된 파일은 다음 실행 때 백업에서도 삭제되거나 덮어써집니다. Copy는 추가와 갱신만 하며, 대상에서 파일을 지우지 않습니다.

1. **Home** 탭에서 **Copy**를 클릭합니다. 작업 대화 상자가 **Configure Storage**에서 열립니다.
2. 소스를 선택합니다: `HomeNAS`와 보호할 공유 폴더, 예: `/photo`.
3. 첫 번째 대상을 선택합니다: `B2Offsite`와 버킷 안의 폴더, 예: `home-nas/photo`.
4. **Add Destination**을 클릭하고 3단계의 USB 폴더를 선택합니다.
5. 영문자, 숫자, `-`, `_`만 사용해 **Job Name**을 입력합니다. 예: `nas-photo-321`.
6. **Next**를 눌러 **Advanced Settings**와 **Filtering Settings**를 지나갑니다. 첫 실행에는 기본값이면 충분합니다. **Save to Jobs**를 클릭합니다.

이제 Job Manager에 `nas-photo-321`이 보입니다. 하나의 소스에서 여러 대상으로(1:N) 보내는 기능은 무료이며, 모든 대상이 같은 내용을 받습니다.

<img src="/support/images/en/captures/macos/one-to-many-mac-dark-01.png" alt="macOS의 RcloneView 작업 대화 상자 Configure Storage 단계. 소스 하나와 대상 두 개, Add Destination 버튼이 보입니다. 이 예시는 Google Drive:Photos를 소스로, Home NAS:Backups와 MEGA:Photos를 대상으로 사용합니다" class="img-large img-center" />

*데모 폴더를 사용한 Sync 대화 상자 예시입니다. Copy 작업도 같은 Configure Storage 단계를 사용합니다. 여러분의 소스는 NAS 공유 폴더이고, 대상은 B2와 USB 폴더입니다.*

## 5단계 — Dry run으로 미리 보기

1. **Job Manager**에서 작업을 선택하고 **Dry run**을 클릭합니다([작업 실행 및 관리](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job) 참고).
2. 미리 보기를 읽습니다: 각 대상에 복사될 파일 목록입니다. Copy 작업은 삭제할 항목을 표시하지 않습니다.
3. 목록이 맞으면 미리 보기에서 **Run**을 클릭합니다. 미리 본 작업이 그대로 실행됩니다.

이제 아래쪽 **Transfer** 탭에서 진행률, 파일 수, 크기와 함께 작업이 실행되는 것을 볼 수 있습니다. 첫 실행은 모든 것을 복사하므로 가장 오래 걸리고, 이후 실행은 새 파일과 변경된 파일만 복사합니다.

## 6단계 — 제대로 됐는지 확인하기

1. **Job Manager**에서 작업 옆의 **History** 아이콘을 클릭합니다. 대상이 여러 개이면 대상마다 탭이 따로 있습니다. 실행의 **Status**가 **Completed**이고, **Files**와 **Total Size**가 채워져 있어야 합니다.
2. 작업 세부 정보를 엽니다: **Changed Items**에 모든 파일이 **Transferred**(또는 **Failed**) 동작과 함께 나열됩니다.
3. Explorer 창에서 `B2Offsite`와 USB 폴더를 둘러보고 파일 몇 개를 열어 봅니다.

상태가 **Errored**이면 세부 정보에 실패한 파일이 표시됩니다. 작업을 다시 실행하세요. 이미 복사된 파일은 건너뜁니다.

<RvCta title="작업 하나로 NAS 사본 세 개" subtitle="RcloneView는 데스크톱에서 작업 하나로 NAS 공유 폴더를 USB 드라이브와 Backblaze B2 버킷에 복사하며, 무엇이든 쓰기 전에 미리 보여 줍니다." bullets={["소스 하나, 대상 여러 개, 무료", "매 실행 전 Dry Run 미리 보기", "Job Scheduling으로 매일 밤 실행 (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 더 나아가기

기억해서 실행해야 하는 백업은 빠지기 마련입니다. Job Scheduling(PLUS — 14일 무료 체험에 포함)이 작업을 대신 실행합니다:

1. Job Manager에서 `nas-photo-321`을 편집하고 **Scheduling** 단계로 이동합니다.
2. **Simple**과 **Every day**를 선택하거나, **Advanced**를 선택해 crontab 필드로 정확한 시각을 정합니다(예: 컴퓨터가 켜져 있지만 쉬고 있는 매일 밤 2:00이라면 Minute `0`, Hour `2`).
3. **Simulate**를 클릭해 다음 실행 시각을 확인한 다음 저장합니다.

예약된 작업은 RcloneView의 메인 창에서 실행되므로, 앱을 계속 실행해 두고(시스템 트레이에 있어도 됩니다) 그 시각에 컴퓨터가 절전 모드로 들어가지 않게 하세요.

Copy는 모든 파일을 유지하지만, NAS에서 덮어쓴 파일은 백업에서도 이전 버전을 대체합니다. **Advanced Settings**의 **Keep old versions**(PLUS)는 대체된 파일을 타임스탬프가 붙은 백업 폴더로 옮기고, **Versions to keep**은 그런 폴더를 몇 개까지 남길지 정합니다. 백업 폴더는 대상과 겹치면 안 됩니다. [backup-dir로 버전 관리 백업](https://rcloneview.com/support/blog/backup-dir-versioned-sync-rcloneview)을 참고하세요.

실행이 실패했을 때 알림을 받으려면, 자신의 SMTP 서버를 통한 이메일 알림은 무료입니다. [이메일 작업 알림](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)을 참고하세요.

## 실패할 때

| 증상 | 원인 | 해결 |
|---|---|---|
| NAS 리모트에 **Sign-in failed** | NAS 비밀번호가 틀림. NAS가 IP를 차단하지 않도록 RcloneView가 재시도를 멈춤 | **Edit Remote**를 클릭해 비밀번호를 고친 다음 **Retry** |
| 감지 목록에 NAS가 없음 | NAS가 VLAN이나 다른 네트워크 구간에 있어 자동 감지가 찾지 못할 수 있음 | **+ New Remote**로 IP를 입력해 리모트를 추가하세요. [Synology NAS 감지 오류 해결](https://rcloneview.com/support/blog/fix-synology-nas-detection-connection-errors-rcloneview) 참고 |
| macOS에서 USB 드라이브가 안 보임 | macOS 파일 권한, 또는 볼륨이 목록에 없음 | `/Volumes`를 탐색해 Alias 리모트를 만드세요 |
| B2 실행이 **Errored**로 끝남 | 키에 버킷 접근 권한이 없거나 버킷 한도(cap) | 키의 버킷 접근 권한을 확인하세요. [Backblaze B2 업로드 오류 해결](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview) 참고 |
| 밤 실행이 일어나지 않음 | 컴퓨터가 절전 중이었거나 앱이 닫혀 있었음 | [예약 동기화가 실행되지 않을 때](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview) 참고 |

## FAQ

**RcloneView를 NAS에 설치하면 안 되나요?** 안 됩니다. RcloneView는 GUI 데스크톱 앱이라 헤드리스로 실행할 수 없습니다. 서버에서는 rclone 자체를 실행하고, Settings 탭의 **Rclone Connections**로 RcloneView를 연결하세요.

**대상이 두 개인 Sync 작업은 왜 안 되나요?** Sync는 삭제까지 반영합니다. 백업에는 Copy가 더 안전합니다. 이전 파일 버전도 원하면 **Keep old versions**를 추가하세요.

**공유 폴더 여러 개를 백업할 수 있나요?** 네. 공유 폴더마다 Copy 작업을 하나씩 만들거나, 상위 폴더를 소스로 고르세요.

## 무료 기능과 PLUS가 필요한 기능

- NAS와 Backblaze B2 리모트, Explorer: 무료.
- 대상이 여러 개인 Copy 작업(1:N), Dry Run, Job History: 무료.
- 자신의 SMTP 서버를 통한 이메일 알림: 무료.
- Job Scheduling: PLUS.
- Keep old versions(Backup Versioning): PLUS.

PLUS 기능은 14일 무료 체험에 포함되어 있습니다. [가격](https://rcloneview.com/src/pricing.html)을 확인하세요.

## 다음 단계

필요해지기 전에 복원을 연습해 두세요: B2에서 폴더 하나를 테스트 폴더로 다시 복사해 봅니다. [동기화 작업 만들기](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)에서 작업 대화 상자의 모든 페이지를 안내합니다.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [Backblaze: 3-2-1 백업 전략](https://www.backblaze.com/blog/the-3-2-1-backup-strategy/) · [Backblaze: App Key 만들기 및 관리](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)

---

**관련 가이드:**

- [동기화 작업 만들기](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [작업 예약 및 자동 실행](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [backup-dir로 버전 관리 백업](https://rcloneview.com/support/blog/backup-dir-versioned-sync-rcloneview)
- [예약 동기화가 실행되지 않을 때](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview)

<CloudSupportGrid />
