---
slug: automatically-back-up-a-folder-to-the-cloud-on-windows-rcloneview
title: "Windows 폴더를 클라우드에 자동으로 백업하기(작업 스케줄러 스크립트 없이) — OneDrive, Google Drive 또는 Backblaze B2"
authors:
  - tayson
description: "RcloneView로 Windows 폴더를 OneDrive, Google Drive 또는 Backblaze B2에 매일 백업하세요. Copy 작업 하나와 예약 하나면 되고, 배치 파일이나 작업 스케줄러는 필요 없습니다."
keywords:
  - Windows 폴더 클라우드 자동 백업
  - 작업 스케줄러 없이 폴더를 클라우드에 백업
  - rclone Windows 예약 백업 GUI
  - Windows 11 폴더 자동 백업
  - 사무실 파일 OneDrive 매일 백업
  - Windows에서 Google Drive로 폴더 백업 예약
  - Windows 폴더 Backblaze B2 백업
  - IT 담당자 없는 소규모 사업장 클라우드 백업
  - RcloneView Job Scheduling
tags:
  - RcloneView
  - windows
  - backup
  - automation
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Windows 폴더를 클라우드에 자동으로 백업하기(작업 스케줄러 스크립트 없이) — OneDrive, Google Drive 또는 Backblaze B2

:::tip[빠른 답변]

- 폴더에서 OneDrive, Google Drive 또는 Backblaze B2로 가는 **Copy** 작업 하나를 저장한 다음, 작업의 **Scheduling** 단계에서 **Every day**로 설정하세요. 배치 파일도, 작업 스케줄러 항목도, 터미널도 필요 없습니다.
- 다섯 단계입니다. 백업할 폴더와 클라우드 계정, 그리고 예약 시각에 절전 상태가 아니고 RcloneView가 실행 중인 PC가 필요합니다.
- Copy 작업, Dry Run, Job History는 무료입니다. 매일 실행하는 예약은 Job Scheduling (PLUS)입니다.

:::

사무실의 청구서, 계약서, 스프레드시트가 Windows PC의 한 폴더에 모여 있는데, 직원 중 IT를 맡은 사람은 없습니다. 흔한 조언은 rclone을 호출하는 배치 파일을 만들고 작업 스케줄러에 등록해 실행하라는 것입니다. 스크립트를 고쳐야 하거나 누군가 어젯밤 백업이 실행됐는지 묻기 전까지는 그걸로 됩니다.

<!-- truncate -->

## 시작하기 전에

- 폴더가 있는 PC에 설치된 **RcloneView 1.7 이상**.
- **보호할 폴더**. 예: `D:\Office`.
- **클라우드 대상 하나:**

| 대상 | 준비할 것 |
|---|---|
| OneDrive | Microsoft 계정 로그인 정보. 회사 계정은 관리자가 앱을 승인해야 할 수도 있습니다 |
| Google Drive | Google 계정 로그인 정보. 매일 실행하는 작업이라면 [자체 client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)를 써서 rclone 공용 ID의 속도 저하와 403 오류를 피하세요 |
| Backblaze B2 | 버킷, **Application Key ID**, **Application Key** |

- **PC가 켜져 있는 시간.** RcloneView는 Windows 서비스가 아니라 데스크톱 앱이므로 백업 시각에 실행 중이어야 합니다. 모두 6시에 PC를 끄고 퇴근한다면 새벽 2시보다 점심시간이 낫습니다.

## 1단계 — 클라우드 연결하기

1. **Remote** 탭에서 **+ New Remote**를 클릭합니다.
2. 클라우드를 선택합니다.
   - **OneDrive 또는 Google Drive:** `OfficeCloud`처럼 **Remote name**을 입력하고 **Add Remote**를 클릭합니다. 열리는 브라우저 페이지에서 로그인합니다.
   - **Backblaze B2:** **Search Provider**에 `b2`를 입력하고 **Backblaze B2**를 선택한 다음, Key ID를 **account**에, Application Key를 **key**에 붙여넣습니다. **Add Remote**를 클릭합니다.

이제 새 리모트가 Explorer 패널에 열려야 합니다. 두 방법의 화면은 가이드에 있습니다: [브라우저 로그인](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login), [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze).

## 2단계 — Copy 작업 만들기

**Sync**가 아니라 **Copy**를 선택하세요. Sync는 대상을 원본과 똑같이 만들기 때문에, 사무실에서 실수로 지운 파일이 다음 실행 때 클라우드 폴더에서도 사라집니다. [rclone의 copy](https://rclone.org/commands/rclone_copy/)는 대상에서 파일을 삭제하지 않습니다.

1. 왼쪽 패널에서 백업할 폴더를 엽니다. 오른쪽 패널에서 클라우드를 열고 백업을 담을 폴더로 이동합니다. 예: `OfficeCloud:Backup/Office`. B2 리모트에서는 첫 번째 폴더 단계가 버킷입니다.
2. **Home** 탭에서 **Copy**를 클릭합니다.
3. **Configure Storage**에서 Windows 폴더가 원본이고 클라우드 폴더가 대상인지 확인합니다.
4. `office-daily`처럼 **Job Name**을 입력합니다. 영문자, 숫자, `-`, `_`만 쓸 수 있습니다.
5. **Next**를 클릭합니다. **Advanced Settings**는 기본값으로 둡니다.
6. **Filtering Settings**에서 업로드하지 않을 항목을 추가합니다. 예를 들어 사용자 지정 규칙 `.tmp`는 임시 파일을 건너뜁니다.
7. **Save to Jobs**를 클릭합니다.

이제 **Home** 탭의 **Job Manager**에 `office-daily`가 보이고, **Upcoming Schedule** 아래에 **Unscheduled**가 표시되어야 합니다.

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-01.png" alt="Windows의 RcloneView Jobs 창. Sync 작업과 Copy 작업이 Job Type, Details, Upcoming Schedule(둘 다 Unscheduled), Last execution, Created At, History 열과 함께 나열되고 Add Job, Edit Job, Dry run, Run 버튼이 보임" class="img-large img-center" />

스크린샷의 작업은 Google Drive에서 시작합니다. 여러분의 작업에는 화살표 왼쪽에 Windows 폴더가 표시됩니다.

## 3단계 — 미리 본 다음 직접 한 번 실행하기

예약은 작업이 하는 일을 실수까지 그대로 반복합니다. 지켜보는 동안 한 번 실행해 보세요.

1. **Job Manager**에서 `office-daily`를 선택하고 **Dry run**을 클릭합니다.
2. 복사될 파일 목록을 읽어 봅니다. 목록이 비어 있거나 엉뚱한 파일이 보이면 **Edit Job**을 클릭해 폴더를 바로잡습니다.
3. 미리보기에서 **Run**을 클릭해 같은 작업을 시작합니다.

이제 창 아래쪽 **Transfer** 탭에서 파일이 전송되는 모습이 보여야 합니다. 첫 실행은 폴더 전체를 업로드하므로, 폴더가 크다면 오후 시간을 통째로 잡아 두세요. 이후 실행은 클라우드에 이미 똑같이 있는 파일을 건너뜁니다.

## 4단계 — 매일 실행되도록 예약하기

이것이 Job Scheduling (PLUS — 14일 무료 체험에 포함)이며, 작업 스케줄러 항목을 대신합니다.

1. **Job Manager**에서 작업을 선택하고 **Edit Job**을 클릭한 다음 **Scheduling**으로 이동합니다.
2. **Enable schedule**을 체크하고 **Simple**이 선택된 상태로 둡니다.
3. **Repeat**를 **Every day**로 설정하고 **At** 옆에서 시각을 고릅니다. 예: `12:30`.
4. **Simulate**를 클릭합니다. 달력과 다음 10회 실행 시각이 나타납니다.
5. **Save**를 클릭합니다.

<img src="/support/images/en/captures/windows/schedule-simple-win-dark-01.png" alt="Windows의 RcloneView Edit Job 창 Scheduling 단계. Enable schedule 체크, Simple 선택, Repeat Every day 02:00, Simulate 버튼, 3개월 달력과 첫 10회 실행 시각이 보임" class="img-large img-center" />

이제 **Upcoming Schedule** 아래에 다음 실행 시각이 보여야 합니다. 근무일에만 실행하려면 **Advanced**로 바꾸고 Minute `30`, Hour `12`, Day of Week `1-5`(0은 일요일)를 입력하세요. 모든 필드는 [작업 예약 가이드](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)에 설명되어 있습니다.

## 5단계 — RcloneView를 계속 실행해 두기

스크립트를 쓰면 Windows가 알아서 해 주지만, 여기서는 직접 한 번 설정해야 하는 부분입니다.

1. **Settings** 탭을 열고 **General settings**를 클릭한 다음 **Launch at login**을 켭니다. 그러면 누군가 Windows에 로그인할 때 RcloneView가 시작됩니다.
2. **Start minimized**를 켜서 바탕 화면에 창이 열리는 대신 시스템 트레이에 머물게 합니다.
3. Windows 11에서 **Start** > **Settings** > **System** > **Power & battery** > **Screen, sleep, & hibernate timeouts**로 이동해 **Make my device sleep after** 값을 늘립니다. 그래야 백업 시각에 PC가 절전 상태에 들어가 있지 않습니다([Microsoft 전원 설정 페이지](https://support.microsoft.com/en-us/windows/power-settings-in-windows-11-0d6a2b6b-2e87-4611-9980-ac9ea2175734), 2026년 12월 기준).

다음 로그인 후에는 트레이에 RcloneView 아이콘이 보여야 합니다. 예약 작업은 RcloneView의 기본 창에서만 실행되므로, 같은 설정 페이지에서 **Quit on close**를 확인하세요. 켜져 있으면 그 창을 닫을 때 앱이 종료되고 예약도 함께 멈춥니다.

## 제대로 되었는지 확인하기

첫 예약 시각이 지난 뒤:

1. **Job Manager**를 열고 작업 행의 **History** 아이콘을 클릭합니다.
2. 가장 최근 줄을 봅니다. **Execution Type**은 **Scheduled**, **Status**는 완료(completed)여야 합니다.
3. **Files**와 **Total Size**를 그날 바뀐 내용과 비교합니다. 아무도 수정하지 않았다면 파일 0개가 정상입니다.

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-02.png" alt="Windows의 RcloneView 작업 기록 창. completed로 표시된 Manual 실행 1건, 0 B, 파일 0개, 그리고 Today, Yesterday, Last week, Last month 필터가 보임" class="img-large img-center" />

스크린샷은 수동 실행이며, 예약 실행도 같은 표에 나타납니다. 이 목록은 스크립트가 남기던 로그 파일도 대신합니다. 누군가 물어보면 **Yesterday**와 **Last week**로 범위를 좁히세요.

그다음 복원을 시험해 보세요. 클라우드 폴더를 열고 문서 하나를 오른쪽 클릭해 **Download**를 선택한 뒤, 받은 사본을 열어 봅니다.

<RvCta title="매일 백업 하나, 관리할 스크립트는 없음" subtitle="RcloneView는 사무실 백업의 폴더, 대상, 예약, 실행 기록을 작업 하나에 담아 둡니다." bullets={["업로드 전에 Dry Run으로 파일 확인", "Job Scheduling (PLUS)으로 매일 실행", "모든 실행을 Job History에 기록"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 더 활용하기

- **어제 버전을 보관하세요.** Copy 작업은 클라우드에서 변경된 파일을 덮어씁니다. **Advanced Settings**에서 **Keep old versions** (PLUS)를 켜면 교체된 파일이 시간 표시가 붙은 백업 폴더로 이동합니다. 백업 폴더는 대상 폴더 바깥으로 지정하세요.
- **실행할 때마다 이메일을 받으세요.** 자체 SMTP 서버를 통한 이메일은 무료이고, RcloneView Email Relay (PLUS)는 SMTP 정보가 필요 없습니다. [이메일 작업 알림](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)을 참고하세요.
- **두 번째 클라우드를 추가하세요.** **Configure Storage**의 **Add Destination**을 쓰면 같은 폴더를 두 곳으로 무료로 보낼 수 있습니다.

## 문제가 생겼을 때

| 증상 | 원인 | 해결 방법 |
|---|---|---|
| 기록에 **Scheduled** 줄이 없음 | PC가 꺼져 있거나 절전 상태였거나, 아무도 로그인하지 않았거나, RcloneView가 닫혀 있었음 | 5단계를 다시 하거나 실행 시각을 근무 시간으로 옮기세요. 추가 점검 항목은 [예약 동기화가 실행되지 않을 때 해결하기](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview)에 있습니다 |
| "can't copy - source file is being updated" | 업로드하는 동안 파일이 바뀌었음. rclone은 의도적으로 그 파일을 중단합니다([rclone 문서](https://rclone.org/local/)) | 파일에 쓰고 있는 프로그램을 닫거나 더 한가한 시간으로 예약하세요 |
| OneDrive 추가 시 "Need admin approval" | 회사의 Microsoft 365 설정이 새 앱을 차단함 | 관리자에게 요청하세요. [두 가지 해결 방법](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)을 참고하세요 |
| "Google Drive daily upload limit reached" | 첫 업로드가 하루 약 750 GB인 Google의 한도에 도달함([rclone 문서](https://rclone.org/drive/), 2026년 12월 기준) | 다음 날 작업을 다시 실행하세요. 이미 복사된 파일은 건너뜁니다 |

## FAQ

**5분마다 실행할 수 있나요?** 네, **Simple**에는 **Every X minutes**도 있습니다. 스크립트라면 첫 실행이 끝나기 전에 두 번째 복사가 시작되지 않도록 막는 장치가 필요합니다. 여기서는 기록에서 **Time Spent**를 확인하고 그보다 넉넉히 긴 간격을 고르세요. 사무 문서라면 대개 한 시간마다로 충분합니다.

**아무도 Windows에 로그인하지 않은 상태에서도 실행되나요?** 아니요. RcloneView는 데스크톱 앱이라 로그인된 세션이 필요합니다. 밤사이 PC가 다시 시작되면, 누군가 로그인하고 **Launch at login**이 앱을 시작할 때 예약이 재개됩니다.

**이미 rclone 스크립트가 있습니다. 처음부터 다시 해야 하나요?** 아니요. RcloneView는 rclone을 기반으로 합니다. 스크립트의 원본과 대상을 작업으로 다시 만들고 **Dry run**으로 결과를 비교한 다음, 둘이 겹치지 않도록 기존 작업 스케줄러 항목을 사용 중지하세요.

## 무료 기능과 PLUS가 필요한 기능

- 클라우드 연결, Copy 작업, Dry Run: 무료
- Job History와 자체 SMTP 서버를 통한 이메일: 무료
- Job Scheduling: PLUS
- Keep old versions와 RcloneView Email Relay: PLUS

PLUS 기능은 14일 무료 체험에 포함됩니다. [가격 안내](https://rcloneview.com/src/pricing.html)를 참고하세요.

## 다음 단계

첫 달에는 일주일에 한 번 기록을 확인하세요. 꾸준히 정상으로 완료되면 사무실 안에도 사본을 하나 추가하세요. [NAS와 클라우드 하나로 하는 3-2-1 백업](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)에서 각 요소가 어떻게 맞물리는지 볼 수 있습니다.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료입니다.

**출처:** [rclone copy](https://rclone.org/commands/rclone_copy/) · [rclone: 로컬 파일 시스템](https://rclone.org/local/) · [rclone: Google Drive](https://rclone.org/drive/) · [Microsoft: Windows 11의 전원 설정](https://support.microsoft.com/en-us/windows/power-settings-in-windows-11-0d6a2b6b-2e87-4611-9980-ac9ea2175734)

---

**관련 가이드:**

- [작업 예약 및 자동 실행](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [작업 실행 및 관리](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [자체 SMTP 서버로 이메일 작업 알림 받기](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [집에서 하는 3-2-1 백업: NAS와 클라우드 하나](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
