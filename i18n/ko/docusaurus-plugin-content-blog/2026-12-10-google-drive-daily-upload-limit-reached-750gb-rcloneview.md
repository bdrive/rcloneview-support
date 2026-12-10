---
slug: google-drive-daily-upload-limit-reached-750gb-rcloneview
title: "Google Drive \"User rate limit exceeded\" 750 GB 이후 발생: 일일 업로드 한도 설명 — 그리고 업로드를 끝내는 방법"
authors:
  - tayson
description: "Google Drive에서 750 GB 이후 나타나는 \"User rate limit exceeded\"는 일일 업로드 한도입니다. RcloneView가 대용량 RAW 업로드를 멈추고, 이어서 실행하고, 예약하는 방법을 알아보세요."
keywords:
  - 'Google Drive "User rate limit exceeded" 750 GB 이후: 일일 업로드 한도 설명'
  - Google Drive 750 GB 일일 업로드 한도
  - '"User rate limit exceeded" rclone Google Drive'
  - userRateLimitExceeded 403 Google Drive 업로드
  - Google Drive 일일 업로드 한도 도달
  - rclone 하루 750GB 한도
  - 대용량 사진 라이브러리를 Google Drive에 업로드
  - 다음 날 Google Drive 업로드 이어서 하기 rclone
  - RcloneView로 Google Drive 백업 예약
  - RAW 파일을 Google Drive에 백업
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - photography
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google Drive "User rate limit exceeded" 750 GB 이후 발생: 일일 업로드 한도 설명 — 그리고 업로드를 끝내는 방법

:::tip[빠른 답변]

- 하루에 약 750 GB를 올린 뒤 오류가 시작됐다면 Google Drive의 일일 업로드 한도에 도달한 것입니다. 한도를 늘리는 방법은 없습니다. 한도가 초기화될 때까지(24시간 이내) 기다렸다가 같은 작업을 다시 실행하세요. 이미 복사된 파일은 건너뜁니다.
- RcloneView 1.7 이상은 며칠씩 재시도하는 대신 "Google Drive daily upload limit reached"로 작업을 멈춥니다. 다시 실행은 클릭 한 번이면 되고, 큰 라이브러리를 여러 날에 나눠 올리려면 예약을 쓰면 됩니다. 터미널은 필요 없습니다.
- 한도 처리, 작업 재시도, Dry Run, Job History는 무료입니다. 매일 밤 작업을 실행하려면 Job Scheduling(PLUS)이 필요하며, 14일 무료 체험에 포함됩니다.

:::

웨딩 시즌을 RAW로 촬영했고, 원본은 NAS에 있으며, Google Drive에 두 번째 사본을 두고 싶습니다. 2 TB의 첫 업로드는 몇 시간 동안 잘 진행되다가, 모든 파일이 `User rate limit exceeded`로 실패하고 진행 막대가 거의 움직이지 않습니다. 아무것도 바꾸지 않았고 파일에도 문제가 없습니다. Google에는 일일 상한이 있고, 방금 거기에 도달했을 뿐입니다.

<!-- truncate -->

## "User rate limit exceeded"의 의미

Google은 서로 다른 두 상황에서 `Error 403: User rate limit exceeded`(reason `userRateLimitExceeded`)를 반환하며, 어느 쪽이냐에 따라 해결 방법이 다릅니다.

1. **일일 업로드 한도.** Google 관리자 도움말에 따르면 각 사용자는 "24시간 이내에 Drive에 750 GB를 업로드하고 복사할 수 있고", 한도에 도달한 사용자는 "한도가 초기화될 때까지 파일을 더 업로드하거나 복사할 수 없으며", "한도를 넘는 첫 번째 파일만 업로드가 완료됩니다"([Google Workspace 관리자 고객센터: 저장용량 및 업로드 한도](https://support.google.com/a/answer/172541), 2026년 12월 기준). rclone의 Drive 문서도 하루 750 GiB 한도를 설명합니다([rclone: Google Drive](https://rclone.org/drive/)).
2. **너무 많은 API 요청.** rclone의 공유 클라이언트 ID를 쓰는 리모트는 요청 할당량을 다른 많은 rclone 사용자와 나눠 쓰므로, 양과 관계없이 속도 제한에 걸릴 수 있습니다.

이 검색어의 배경이 된 [rclone 포럼 스레드](https://forum.rclone.org/t/error-googleapi-error-403-user-rate-limit-exceeded-userratelimitexceeded/41956)에서는 한 사용자의 복사가 바로 이 메시지로 멈췄고, rclone 속도를 낮춘 뒤에도 전송 속도는 0에 머물렀습니다. 경험 많은 포럼 회원이 하루 750 GB 업로드 할당량을 지목하며, Google은 요청해도 한도를 올려 주지 않으니 초기화될 때까지 기다려야 한다고 덧붙였습니다.

1.7 이전에는 한도에 도달한 작업이 상한에 걸린 뒤에도 오랫동안 재시도를 계속할 수 있었습니다. 버전 1.7부터 RcloneView는 Google의 일일 한도를 인식해 작업을 멈추고 **Google Drive daily upload limit reached** 대화상자를 표시하며, 나중에 작업을 다시 실행하면 이미 복사된 파일은 건너뛴다고 안내합니다.

## 원인과 해결

| 원인 | 확인 방법 | 해결 |
|---|---|---|
| 하루 750 GB 업로드 한도 도달 | 대용량 업로드 후 오류가 시작됨, 최근 24시간 동안 전송한 파일 합계가 약 750 GB, RcloneView에 **Google Drive daily upload limit reached** 표시 | 최대 24시간 기다린 뒤 같은 작업을 다시 실행(1–3단계). 큰 라이브러리는 하루 한 번 실행(4단계) |
| rclone 공유 클라이언트 ID의 API 속도 제한 | 적은 양에서도 일찍 오류가 나타남, **Edit Remote**에 rclone 공유 클라이언트 ID 관련 안내가 표시됨 | 자체 클라이언트 ID를 만든 뒤([가이드](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)) 작업을 다시 실행 |
| 같은 Google 계정이 다른 곳에서도 업로드 중 | 다른 PC, Drive for desktop 또는 휴대폰 백업이 같은 날 같은 계정에 업로드 | 750 GB는 사용자 단위이므로 다른 업로드를 멈추거나 일일 계획에 포함 |
| 오늘 남은 한도보다 큰 단일 파일 | 대기열에 아주 큰 동영상이나 압축 파일 하나 | 한도를 넘는 첫 파일만 완료됨. 작업이 멈추게 두면 다음 실행에서 나머지 파일을 이어서 처리 |

## 단계별 해결

아래 단계는 RAW 파일이 든 NAS 폴더를 Google Drive로 복사하는 사진가의 작업을 기준으로 합니다. 화면 이름은 [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) 가이드를 따릅니다.

### 1단계 — 중단 메시지를 읽고 시간을 기록하기

1. 작업이 멈추면 대화상자를 읽습니다. **Google Drive daily upload limit reached**는 표의 원인 1임을 확인해 줍니다.
2. 시간을 기록합니다. 한도는 24시간 이내에 초기화되므로 다음 실행은 내일 같은 시간 이후로 계획합니다.
3. 바로 작업을 다시 시작하지 마세요. 닫힌 한도에 더 시도해도 데이터는 옮겨지지 않습니다.

이제 작업이 멈춰 있고, 지금까지 업로드된 파일은 이미 Google Drive에 있을 것입니다.

### 2단계 — 작업의 재시도 설정 확인하기

1.7부터 재시도 설정은 실패한 Sync 또는 Copy 작업을 실제로 다시 실행합니다. 짧은 네트워크 오류에는 도움이 되지만 일일 한도에는 소용이 없으므로 기본값을 유지하세요.

1. **Home** 탭에서 **Job Manager**를 열고 작업을 선택한 다음 **Edit Job**을 클릭합니다.
2. **Next**를 클릭해 **Advanced Settings**로 이동하고 **Error control**까지 스크롤합니다.
3. **Retry the entire operation if it fails this many times**를 비워 두면 rclone 기본값 3을 사용하고, 원하면 숫자를 입력합니다.
4. **Save**를 클릭합니다.

이제 스크린샷처럼 재시도 필드가 비어 있고 rclone 기본값 3이 회색으로 표시될 것입니다.

<img src="/support/images/en/captures/macos/job-retries-mac-dark-01.png" alt="macOS의 RcloneView Sync 대화상자 Advanced Settings 단계: Detect renamed files와 Keep old versions가 꺼져 있고, Error control의 Retry the entire operation if it fails this many times 필드가 비어 있으며 rclone 기본값 3이 표시됨" class="img-large img-center" />

### 3단계 — 한도가 초기화된 뒤 작업 다시 실행하기

1. 다음 날 **Job Manager**를 열고 같은 작업을 선택한 다음 **Dry run**을 클릭합니다.
2. 미리보기를 확인합니다. 이미 Google Drive에 도착한 파일은 복사 대상으로 나오지 않고, 나머지만 표시됩니다.
3. 미리보기에서 **Run**을 클릭하면 미리 본 작업을 그대로 시작합니다.

이제 **Transfer** 탭에서 지난 실행이 멈춘 지점부터 전송이 이어질 것입니다. 2 TB 라이브러리라면 하루에 한 번씩 서너 번 실행하게 됩니다.

### 4단계 — 예약으로 큰 라이브러리를 여러 날에 나누기

몇 테라바이트 규모의 아카이브라면 RcloneView가 매일 밤 작업을 시작하게 하세요.

1. **Job Manager**에서 작업을 선택하고 **Edit Job**을 클릭한 다음 **Scheduling** 단계로 이동합니다. Job Scheduling(PLUS — 14일 무료 체험에 포함)은 저장된 작업을 시간표에 따라 실행합니다.
2. **Enable schedule**을 켜고 **Simple**을 선택합니다.
3. **Every day**와, 아무도 업로드 대역폭이 필요 없는 시간(예: 02:00)을 고릅니다.
4. **Simulate**를 클릭해 다음 실행 시각을 확인한 뒤 **Save**를 클릭합니다.

이제 스크린샷처럼 다음 실행 일정이 담긴 달력이 보일 것입니다(다른 작업인 Summer Photos Backup에서 촬영).

<img src="/support/images/en/captures/macos/schedule-simple-mac-dark-01.png" alt="macOS의 RcloneView Edit Job Scheduling 단계: Enable schedule 켜짐, Simple 모드에서 Every day 02:00 설정, Simulate 결과로 3개월 달력과 다음 10회 실행 시각 표시" class="img-large img-center" />

매일 밤 실행은 한도에 도달하거나 끝날 때까지 업로드하고, 다음 날 밤에 이어서 진행합니다. 예약된 작업이 실행되려면 RcloneView가 실행 중이어야 하며, 예약 작업은 메인 창에서 실행됩니다. [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)을 참고하세요.

PLUS가 없나요? 대신 라이브러리를 나누세요. 연도 폴더(2023, 2024, 2025)마다 저장된 작업을 하나씩 만들고 각각 750 GB 미만으로 유지한 뒤, 하루에 하나씩 직접 실행합니다.

<RvCta title="여러 날에 걸친 Google Drive 업로드 마무리하기" subtitle="RcloneView는 며칠씩 재시도하는 대신 Google의 일일 업로드 한도에서 멈추고, 다음 실행에서는 이미 복사된 파일을 건너뜁니다." bullets={["일일 한도 대화상자와 함께 멈춤", "Dry Run으로 남은 파일 확인", "Job Scheduling(PLUS)으로 매일 밤 실행"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 해결됐는지 확인하기

1. **Job Manager**를 열고 작업 옆의 기록 아이콘을 클릭합니다.
2. Job History에서 가장 최근 실행을 봅니다. 세부 정보에 Action이 **Transferred**인 **Changed Items**가 나열됩니다.
3. 더 복사할 것이 없으면 작업의 **Dry run**에 전송할 파일이 나오지 않습니다. 이제 RAW 아카이브가 NAS와 Google Drive 두 곳에 있습니다.

## 다음에 예방하기

- **첫 업로드 일정을 잡으세요.** 라이브러리 크기를 약 700 GB로 나눠 필요한 일수를 추정하고, 두 번째 사본이 언제 완성되는지 고객이나 팀에 알리세요.
- **자체 클라이언트 ID를 쓰세요.** 표의 원인 2를 없애 줍니다. [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)를 따라 하세요.
- **실행이 끝나면 알림을 받으세요.** 자체 SMTP 서버를 통한 Email Notifications는 무료입니다. SMTP 서버가 없으면 RcloneView Email Relay(PLUS)가 보내 줍니다. 예약 실행에 대한 이메일에는 Job Scheduling이 필요합니다.
- **일일 변경량을 작게 유지하세요.** 첫 업로드 이후의 매일 밤 실행은 새 촬영분만 복사합니다.

## 그래도 해결되지 않나요?

적은 양에서도 오류가 나거나 작업이 일일 한도 대화상자와 함께 멈추지 않는다면 로그를 수집하세요.

1. Settings → **Embedded Rclone**을 열고 **Enable rclone Logging**을 켭니다.
2. **Log level**을 DEBUG로 설정합니다.
3. **Restart Embedded Rclone**을 클릭합니다.
4. 오류가 나타날 때까지 작업을 다시 실행합니다.
5. **Open log folder**를 클릭하고, 파일을 rcloneview@bdrive.com으로 보내거나 비밀 정보를 지운 뒤 [RcloneView 포럼](https://forum.rcloneview.com)에 올리세요.

## FAQ

**Google에 750 GB 한도를 올려 달라고 요청할 수 있나요?** 아니요. 포럼 스레드의 답변은 Google이 요청해도 바꿔 주지 않으며, 한도는 그냥 초기화된다는 것이었습니다.

**Google Drive에서 다운로드하는 것도 포함되나요?** 750 GB 한도는 Drive로 업로드하고 복사하는 데 적용됩니다. NAS로 다운로드하는 것은 다른 방향이며 여기에 포함되지 않습니다.

## 무료 기능과 PLUS가 필요한 기능

- Google Drive 일일 업로드 한도에서 멈추고 다음 실행에서 복사된 파일 건너뛰기: 무료.
- **Retry the entire operation if it fails this many times**, Dry Run, Job History: 무료.
- 자체 SMTP 서버를 통한 Email Notifications: 무료. RcloneView Email Relay: PLUS.
- Job Scheduling(매일 밤 실행): PLUS.

PLUS 기능은 14일 무료 체험에 포함됩니다. [가격](https://rcloneview.com/src/pricing.html)을 확인하세요.

## 다음 단계

작업을 매일 밤 실행하도록 설정하고 아카이브를 차례로 처리하게 두세요. [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)에서 예약 옵션과 예약 실행 확인 방법을 다룹니다.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

휴대폰으로도 촬영한다면, RcloneView Mobile은 68개 클라우드를 무료로 탐색하고 전송하며, PLUS로 스트리밍, 동기화, 사진 백업, 공간 확보를 추가합니다: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753). [RcloneView Mobile이 휴대폰을 내 클라우드에 백업하는 방법](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)을 읽어 보세요.

**출처:** [Google Workspace 관리자 고객센터: 저장용량 및 업로드 한도](https://support.google.com/a/answer/172541) · [rclone: Google Drive](https://rclone.org/drive/) · [rclone 포럼: Error 403 User rate limit exceeded](https://forum.rclone.org/t/error-googleapi-error-403-user-rate-limit-exceeded-userratelimitexceeded/41956)

---

**관련 가이드:**

- [Sync 작업 만들기](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [작업 예약 및 자동 실행](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [rclone에서 Google Drive가 느리거나 403이 나나요? 원인은 아마 클라이언트 ID입니다](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview)
- [집에서 하는 3-2-1 백업: NAS와 클라우드 하나를 데스크톱에서 설정하기](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [이메일 SMTP 작업 알림 — 동기화 상태를 놓치지 마세요](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
