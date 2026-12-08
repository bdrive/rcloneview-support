---
slug: back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview
title: "YouTube 채널의 원본 영상을 매일 밤 Backblaze B2나 Wasabi에 백업하기"
authors:
  - alex
description: "RcloneView로 YouTube 원본 영상을 매일 밤 Backblaze B2나 Wasabi에 백업하세요: 편집용 드라이브나 NAS에서 Copy 작업 하나, 예약, 그리고 끝나면 이메일 알림."
keywords:
  - "YouTube 채널 원본 영상을 매일 밤 Backblaze B2나 Wasabi에 백업"
  - "원본 영상을 Backblaze B2에 백업"
  - "영상 파일을 Wasabi에 백업"
  - "유튜버를 위한 야간 영상 백업"
  - "영상 편집자 클라우드 백업 예약"
  - "Synology NAS 영상을 B2로"
  - "rclone copy 영상 오브젝트 스토리지 GUI"
  - "대용량 영상 파일 upload concurrency"
  - "백업 작업 이메일 알림 SMTP"
  - "백업 후 편집용 드라이브 공간 확보"
tags:
  - RcloneView
  - backblaze-b2
  - wasabi
  - video-production
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# YouTube 채널의 원본 영상을 매일 밤 Backblaze B2나 Wasabi에 백업하기

:::tip[빠른 답변]

- 영상 폴더(편집용 드라이브 또는 NAS 공유 폴더)에서 Backblaze B2 또는 Wasabi 버킷으로 가는 Copy 작업 하나를 만들고, 매일 밤 실행되도록 예약한 뒤, 끝나면 이메일을 받습니다.
- 터미널 없이 6단계: 버킷 연결, (필요하면) NAS 연결, Copy 작업 만들기, 미리 보고 한 번 실행, 예약, 이메일 설정.
- Copy 작업, Upload concurrency, Dry Run, Job History, 자체 SMTP 서버를 통한 이메일은 무료입니다. 야간 예약은 Job Scheduling(PLUS)이며, 설정이 필요 없는 RcloneView Email Relay도 PLUS입니다.

:::

촬영할 때마다 편집용 드라이브나 NAS에 카메라 파일이 수백 기가바이트씩 늘어나고, 지난달 영상의 유일한 사본은 공간을 비우려고 곧 덮어쓸 그 파일입니다. 아무것도 직접 시작하지 않아도, 새로 옮긴 카드 영상이 아침이면 모두 클라우드에 있기를 원합니다.

<!-- truncate -->

## 시작하기 전에

- 영상에 접근할 수 있는 컴퓨터에 **RcloneView 1.7 이상**: 편집용 워크스테이션 또는 NAS와 같은 네트워크에 있는 데스크톱.
- Backblaze B2 또는 Wasabi의 **버킷**과 그 키:
  - B2: **Application Key ID**와 **Application Key** ([Backblaze: Create and Manage App Keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)).
  - Wasabi: **Access Key**, **Secret Key**, 버킷 리전의 엔드포인트 ([Wasabi: Creating a New Access Key](https://docs.wasabi.com/docs/creating-a-new-access-key), [리전별 서비스 URL](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions)).
- **영상 폴더**. 예: `D:\Footage\Raw` 또는 NAS 공유 폴더 `/video/raw`.
- **밤새 켜져 있는 컴퓨터.** RcloneView는 Windows 서비스가 아니라 데스크톱 앱입니다. 예약된 작업은 RcloneView가 실행 중일 때 메인 창에서만 시작되며, 시스템 트레이에 최소화해 두어도 됩니다.

## 1단계 — Backblaze B2 또는 Wasabi 연결하기

**Backblaze B2:**

1. **Remote** 탭에서 **+ New Remote**를 클릭합니다. **Search Provider** 창에 `b2`를 입력하고 **Backblaze B2**를 선택합니다.
2. `B2Footage` 같은 **Remote name**을 입력합니다.
3. Key ID를 **account**에, Application Key를 **key**에 붙여넣습니다. **Add Remote**를 클릭합니다.

**Wasabi:**

1. **+ New Remote**를 클릭하고 `Wasabi`를 검색한 뒤 **Wasabi** 타일을 선택합니다.
2. **Remote name**(`WasabiFootage`), **Access Key ID**, **Secret Access Key**, 그리고 버킷 리전의 **Endpoint**(예: `s3.ap-northeast-2.wasabisys.com`)를 입력합니다. **Add Remote**를 클릭합니다.

이제 **Remote Manager**에 리모트가 보이고, Explorer 창에서 열면 버킷이 폴더로 나타납니다. 단계별 화면: [Backblaze B2 가이드](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)와 [RcloneView에서 Wasabi 사용하기](https://rcloneview.com/support/tutorials/how-do-i-use-rcloneview-with-wasabi).

## 2단계 — NAS 연결하기 (영상이 로컬 드라이브에 있으면 건너뛰기)

1. Synology NAS가 같은 네트워크에 있으면 RcloneView가 자동으로 목록에 표시합니다. NAS를 고르고 연결 방법을 선택합니다: **WebDAV**, **SMB**, **FTP** 또는 **SFTP**.
2. 호스트와 포트(WebDAV는 전체 URL), NAS **Username**과 **Password**를 입력합니다. 리모트 이름을 예를 들어 `StudioNAS`로 바꿉니다. **Add Remote**를 클릭합니다.

이제 Explorer 창에서 NAS 공유 폴더가 보입니다. 로컬 드라이브는 리모트가 필요 없으며 로컬 디스크 아래에 표시됩니다. 각 방법은 [RcloneView와 Synology NAS 연동](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)을 참고하세요.

## 3단계 — Copy 작업 만들기

**Sync**가 아니라 **Copy**를 사용하세요. 프로젝트가 끝나면 공간을 비우려고 원본 클립을 로컬에서 지우게 됩니다. Sync라면 다음 날 밤 실행에서 버킷의 클립도 지웁니다. Copy는 추가하고 업데이트하기만 하므로, 한 번이라도 백업한 클립은 모두 클라우드에 남습니다.

1. 왼쪽 창에서 영상 폴더를, 오른쪽 창에서 버킷을 엽니다. 예: `B2Footage:channel-raw/footage`.
2. **Home** 탭에서 **Copy**를 클릭합니다. **Configure Storage**에서 소스와 대상을 확인하고 `yt-raw-nightly` 같은 **Job Name**을 입력합니다(영문자, 숫자, `-`, `_`만 사용).
3. **Next**를 클릭해 **Advanced Settings**로 갑니다. **Upload concurrency (backend)**를 찾습니다. 이 작업에만 rclone의 `upload_concurrency`를 설정하며, 같은 파일의 청크를 동시에 몇 개 업로드할지를 정합니다. 비워 두면 rclone 기본값을 사용합니다([rclone B2 문서](https://rclone.org/b2/)에 따르면 B2는 4, 2026년 12월 기준). 청크는 메모리에 보관되며 한 번에 최대 **Number of file transfers** × upload concurrency개까지 쌓이므로, 편집도 하는 워크스테이션에서는 조심해서 올리세요.
4. **Next**를 클릭해 **Filtering Settings**로 갑니다. 프로젝트 폴더에 편집 프로그램이 어차피 다시 만드는 렌더 미리 보기나 캐시 폴더가 있다면 `Cache/` 같은 사용자 지정 규칙을 추가해 건너뜁니다.
5. **Save to Jobs**를 클릭합니다.

이제 **Job Manager**에 `yt-raw-nightly`가 보입니다. 모든 항목은 [동기화 작업 만들기](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)에서 설명합니다.

## 4단계 — 미리 보고 첫 복사 실행하기

1. **Job Manager**에서 작업을 선택하고 **Dry run**을 클릭합니다. 미리 보기에 복사될 파일이 나열되며, Copy 작업은 삭제할 항목을 표시하지 않습니다.
2. 미리 보기에서 **Run**을 클릭해 그 작업을 그대로 시작합니다.

이제 **Transfer** 탭에서 진행률, 파일 수, 크기와 함께 전송이 보입니다. 첫 실행은 전체 아카이브를 업로드하므로 가장 오래 걸립니다. 그 이후 실행은 새 파일과 변경된 파일만 보냅니다.

## 5단계 — 매일 밤 실행되도록 예약하기

Job Scheduling(PLUS — 14일 무료 체험에 포함):

1. **Job Manager**에서 `yt-raw-nightly`를 선택하고 **Edit Job**을 클릭합니다. **Scheduling** 단계로 갑니다.
2. **Enable schedule**을 켜고 **Simple**, 이어서 **Every day**를 선택한 뒤, 편집하지 않는 시간(예: `02:00`)을 설정합니다.
3. **Simulate**를 클릭합니다. 달력과 다음 실행 시간이 나타납니다. 확인한 뒤 저장합니다.

<img src="/support/images/en/captures/windows/schedule-simple-win-dark-01.png" alt="Windows용 RcloneView Edit Job의 Scheduling 단계. Enable schedule 켜짐, Simple 모드, 매일 02:00, 달력과 다음 실행 10회를 보여 주는 Simulate 결과" class="img-large img-center" />

이제 **Job Manager**의 **Upcoming Schedule**에 다음 실행이 보입니다. 평일에만 실행하려면 **Advanced**를 선택하고 crontab 필드를 사용하세요. [작업 예약 가이드](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)에 방법이 나옵니다.

## 6단계 — 작업이 끝나면 이메일 받기

자체 SMTP 서버를 통한 이메일은 무료입니다.

1. **Settings** › **Interfaces & Notifications** › **Email notifications**를 열고 **Send email when job completes**를 켭니다.
2. **Own SMTP Server**를 선택한 상태로 둡니다. **SMTP host**, **Port**(587), **Username**, **From email address**, **Password / App key**를 입력합니다.
3. **Notification recipients**에 주소를 추가합니다.
4. 선택 사항: **Only send email for jobs larger than**을 설정하면 새 영상이 없는 조용한 밤에는 이메일이 오지 않습니다.

이제 실행마다 이메일이 한 통씩 옵니다. SMTP 설정을 직접 하고 싶지 않다면 RcloneView Email Relay(PLUS)가 설정 없이 같은 이메일을 보냅니다. 자세한 내용: [이메일 작업 알림](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview).

<RvCta title="아침이면 원본 영상이 클라우드에" subtitle="RcloneView는 매일 밤 편집용 드라이브나 NAS의 새 클립을 Backblaze B2 또는 Wasabi로 복사하고 결과를 이메일로 알려 줍니다." bullets={["Copy는 버킷의 클립을 절대 삭제하지 않음", "Job Scheduling으로 매일 밤 실행 (PLUS)", "자체 SMTP를 통한 이메일, 무료"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 제대로 됐는지 확인하기

1. 다음 날 아침 **Job Manager**를 열고 `yt-raw-nightly` 옆의 **History** 아이콘을 클릭합니다.
2. 최신 행의 **Execution Type**이 **Scheduled**, **Status**가 **Completed**여야 합니다. **Files**와 **Total Size**에 보낸 양이 표시되며, 새 영상이 없는 밤에는 0 files로 표시됩니다.
3. 실행 세부 정보를 엽니다: **Changed Items**에 각 클립이 **Transferred** 또는 **Failed**로 나열됩니다.

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-02.png" alt="수동 실행 1건이 completed로 표시되고 날짜 필터 버튼이 있는 Windows용 RcloneView 작업 기록 창" class="img-large img-center" />

스크린샷은 수동 실행을 보여 줍니다. 예약 실행도 같은 목록에 실행 유형 **Scheduled**로 나타납니다.

## 더 나아가기

완료된 프로젝트의 원본 클립을 편집용 드라이브에서 지우기 전에, 버킷에 있는지 증명하세요. 왼쪽에 프로젝트 폴더, 오른쪽에 버킷의 같은 폴더를 열고 **Home** 탭에서 **Compare**를 클릭한 뒤 요약을 기다립니다. **Left Only 0**이면 모든 클립이 클라우드에 있습니다. Folder Compare는 무료입니다. [폴더 내용 비교](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)를 참고하세요.

## 실패할 때

| 증상 | 원인 | 해결 |
|---|---|---|
| 기록에 예약 실행이 없음 | 그 시간에 컴퓨터가 절전 상태였거나 RcloneView가 닫혀 있었음 | 앱을 트레이에서 계속 실행하고 그 시간에 절전 모드를 끕니다. [예약 동기화가 실행되지 않을 때 해결](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview) 참고 |
| B2 실행이 **Errored**로 끝남 | 애플리케이션 키에 해당 버킷 접근 권한이 없음 | 키의 버킷 접근 권한을 확인합니다. [Backblaze B2 업로드 오류 해결](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview) 참고 |
| Wasabi 리모트에서 버킷이 열리지 않음 | 엔드포인트가 버킷 리전과 맞지 않음 | 리모트를 편집해 Wasabi 목록에서 해당 리전의 서비스 URL을 사용합니다 |
| 실행 중 워크스테이션이 느려짐 | 큰 청크가 한꺼번에 메모리에 많이 쌓임 | 이 작업의 **Upload concurrency (backend)** 또는 **Number of file transfers**를 낮춥니다 |
| 이메일이 오지 않음 | SMTP 호스트, 포트, 사용자 이름 또는 비밀번호가 틀렸거나, 크기 기준 때문에 작은 실행이 제외됨 | SMTP 항목과 **Only send email for jobs larger than**을 다시 확인합니다 |

## FAQ

**B2는 Backblaze의 컴퓨터 백업과 같은가요?** 아니요. B2는 직접 관리하는 오브젝트 스토리지입니다: 버킷, 폴더 구성, 복사할 대상을 직접 정합니다.

**NAS가 작업을 스스로 실행할 수 있나요?** RcloneView로는 안 됩니다: RcloneView는 GUI 데스크톱 앱이며 서비스로 실행할 수 없습니다. NAS에 접근할 수 있는 데스크톱에서 계속 실행해 두세요.

**영상을 B2와 두 번째 드라이브에 동시에 보낼 수 있나요?** 네. **Configure Storage** 페이지의 **Add Destination**으로 Copy 작업 하나에 여러 대상을 둘 수 있습니다(무료).

## 무료 기능과 PLUS가 필요한 기능

- B2, Wasabi, NAS 리모트: 무료.
- Copy 작업, Upload concurrency, Dry Run, Job History, Folder Compare: 무료.
- 자체 SMTP 서버를 통한 이메일 알림: 무료.
- Job Scheduling(야간 실행): PLUS.
- RcloneView Email Relay: PLUS.

PLUS 기능은 14일 무료 체험에 포함되어 있습니다. [가격](https://rcloneview.com/src/pricing.html)을 확인하세요.

## 다음 단계

야간 작업이 일주일 동안 문제없이 돌았다면 복원을 시험해 보세요: 버킷에서 클립 하나를 테스트 폴더로 복사해 재생해 봅니다. 집에 두 번째 사본을 두려면 [NAS와 클라우드 하나로 하는 3-2-1 백업](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)을 참고하세요.

휴대폰으로도 촬영하나요? RcloneView Mobile은 같은 버킷과 함께 동작합니다: Free에서는 68개 클라우드를 탐색하고 전송할 수 있고, PLUS는 스트리밍, 동기화, 사진 백업, 공간 확보를 추가합니다. [RcloneView Mobile](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)을 보거나 [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)에서 받으세요.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [rclone: Backblaze B2](https://rclone.org/b2/) · [Backblaze: Create and Manage App Keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) · [Wasabi: 리전별 서비스 URL](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions)

---

**관련 가이드:**

- [작업 예약 및 자동 실행](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [동기화 작업 만들기](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [자체 SMTP 서버를 이용한 이메일 작업 알림](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [예약 동기화가 실행되지 않을 때 해결](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview)
- [집에서 하는 3-2-1 백업: NAS와 클라우드 하나](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
