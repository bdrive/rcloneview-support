---
slug: google-storage-full-move-drive-files-to-another-cloud-rcloneview
title: "Google 저장공간이 가득 찼나요? Drive 파일을 다른 클라우드로 옮기고 추가 요금을 그만 내세요 — 복사, 확인, 그다음 삭제"
authors:
  - jay
description: "Google 저장공간이 가득 찼나요? RcloneView로 Google Drive 파일을 OneDrive나 pCloud로 옮기세요: 클라우드 간 복사, Folder Compare로 확인, 그다음 안전하게 공간 확보."
keywords:
  - "Google 저장공간이 가득 찼나요? Drive 파일을 다른 클라우드로 옮기고 추가 요금을 그만 내세요"
  - Google Drive 파일을 OneDrive로 옮기기
  - Google Drive를 pCloud로 옮기기
  - 업그레이드 없이 Google 저장공간 확보
  - Google Drive 저장공간 가득 참 해결
  - 다운로드 없이 Google Drive를 다른 클라우드로 복사
  - 삭제 전에 클라우드 전송 확인
  - Gmail과 Photos가 공유하는 Google Drive 15 GB
  - RcloneView Google Drive 마이그레이션
tags:
  - RcloneView
  - google-drive
  - migration
  - onedrive
  - pcloud
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google 저장공간이 가득 찼나요? Drive 파일을 다른 클라우드로 옮기고 추가 요금을 그만 내세요 — 복사, 확인, 그다음 삭제

:::tip[빠른 답변]

- 큰 Google Drive 폴더를 이미 가진 클라우드(OneDrive, pCloud 등)로 바로 복사하고, Folder Compare로 빠진 파일이 없는지 확인한 뒤, Drive에서 삭제하고 Drive 휴지통을 비우세요.
- RcloneView에서 7단계이며, 터미널도 필요 없고 먼저 내 디스크로 다운로드할 필요도 없습니다. 새 클라우드 계정과 그곳의 충분한 여유 공간이 필요합니다.
- Explorer, Copy 작업, Dry Run, Folder Compare, Job History는 무료입니다. 보충 복사를 예약하는 것은 Job Scheduling(PLUS)입니다.

:::

"저장공간이 거의 가득 찼습니다" 배너가 Gmail에서 Drive까지 따라다니기 시작했습니다. 이미 다른 곳에 공간 비용을 내고 있습니다. Microsoft 365에 포함된 OneDrive나 pCloud 계정 같은 곳이죠. Google 요금제를 하나 더 추가하기보다 그 공간을 채우고 싶을 것입니다. 안전한 방법은 Drive 파일을 옮기고, 무엇이든 삭제하기 전에 모든 파일이 도착했는지 증명하는 것입니다.

<!-- truncate -->

## 시작하기 전에

- **무엇이 계산되는지 알아두세요.** 2026년 12월 기준, Google은 각 계정의 저장공간(무료 등급은 최대 15 GB)을 Gmail, Google Drive, Google Photos가 공유한다고 설명합니다([Google One 고객센터](https://support.google.com/googleone/answer/9312312)). 이 글은 **Drive 파일**을 옮깁니다. Photos와 Gmail은 따로 정리해야 합니다.
- **Google Photos는 여기에 포함되지 않습니다.** RcloneView는 기존 Photos 라이브러리를 읽을 수 없습니다(Google API는 서드파티 앱에 그 앱이 직접 업로드한 항목만 보여 주며, Google Photos 리모트에는 본인 소유의 OAuth client ID가 필요합니다). 사진을 내보내려면 Google Takeout을 사용하세요. [Google Photos를 외장 드라이브나 NAS에 백업하는 방법](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)을 참고하세요.
- **대상 계정**: 옮길 폴더보다 여유 공간이 많은 OneDrive 또는 pCloud.
- **RcloneView 1.7 이상** (Windows, macOS 또는 Linux).
- **시간**: 설정에 약 15분. 복사 자체는 두 클라우드 사이에서 진행되며 데이터 양만큼 걸립니다.

현실적인 예: 15 GB 중 14.6 GB를 쓰고 있고, `Drive/Clients/Archive`에 완료된 고객 프로젝트 9 GB가 있는 프리랜서 디자이너. 그 프로젝트는 pCloud로 옮기고, 진행 중인 작업은 Drive에 남깁니다.

## 1단계 — 공간을 차지하는 폴더 찾기

1. (브라우저에서) Google Drive의 저장용량 페이지를 열어 Drive, Gmail, Photos가 각각 얼마나 쓰는지 확인합니다.
2. RcloneView에서 Google Drive 리모트를 Explorer 창에 엽니다(아직 연결하지 않았다면 2단계에서 연결합니다).
3. 커 보이는 폴더를 마우스 오른쪽 버튼으로 클릭하고 **Get Size**를 선택합니다.

이제 그 폴더의 전체 크기가 보입니다. 최상위 폴더마다 반복하고 가장 큰 두세 개를 적어 두세요. 그것이 옮길 대상입니다.

## 2단계 — Google Drive와 새 클라우드 연결하기

1. **Remote** 탭에서 **New Remote**를 클릭하고 **Google Drive**를 선택한 뒤, `gdrive` 같은 **Remote name**을 입력하고 **Add Remote**를 클릭합니다. 브라우저에서 Google 로그인이 열리면 접근을 허용합니다.
2. 대상에도 반복합니다: **Microsoft OneDrive** 또는 **pCloud**를 선택합니다. 둘 다 브라우저로 로그인합니다.

화면이 포함된 단계별 설명은 [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)에 있습니다. Google Drive 양식에 공유 client ID 안내가 표시되어도 리모트는 작동합니다. 대량 이동이라면 [본인 소유의 client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)가 느린 목록 표시와 403 오류를 피하게 해 줍니다.

이제 빈 Explorer 창에 두 리모트가 카드로 보입니다.

## 3단계 — 두 클라우드를 나란히 열기

1. 왼쪽 창에서 창 머리글의 **+**를 클릭하고 Google Drive 리모트를 선택합니다.
2. 오른쪽 창에서 **+**를 클릭하고 대상 리모트를 선택합니다.
3. 오른쪽 창에서 마우스 오른쪽 버튼을 클릭하고 **New Folder**를 선택해 `From-Google-Drive`라는 이름을 붙이고 엽니다.

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="두 개의 Explorer 창: 왼쪽에 Google Drive 루트 폴더, 오른쪽에 두 번째 클라우드 리모트의 루트 폴더" class="img-large img-center" />

스크린샷은 다른 대상 리모트를 사용합니다. OneDrive나 pCloud도 똑같이 보입니다. 오른쪽 창의 경로 표시줄에 대상의 여유 공간("`{free} free`")이 표시되니 1단계의 크기와 비교하세요.

이제 왼쪽에는 Google Drive, 오른쪽에는 빈 `From-Google-Drive` 폴더가 보입니다.

## 4단계 — Sync가 아닌 Copy 작업 설정하기

Copy인 이유: 단방향 **Sync**는 대상을 원본과 똑같이 만들기 때문에, 7단계 이후 다시 실행하면 새 클라우드에서도 옮긴 파일이 삭제됩니다. **Copy**는 대상에서 절대 삭제하지 않습니다.

1. 왼쪽 창에서 옮길 폴더(예: `Clients/Archive`)를 선택합니다. 오른쪽 창은 `From-Google-Drive`에 그대로 둡니다.
2. **Home** 탭에서 **Copy**를 클릭합니다. 두 경로가 채워진 상태로 **Configure Storage** 단계가 열립니다.
3. 영문자, 숫자, `-` 또는 `_`로 **Job name**을 입력합니다. 예: `gdrive-archive-to-pcloud`.
4. **Advanced Settings**와 **Filtering Settings**는 **Next**로 넘어갑니다. 이번 이동에는 기본값으로 충분합니다.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="원본이 Google Drive이고 대상이 두 번째 클라우드 리모트인 작업 대화상자의 Configure Storage 단계와 방향 및 경고 문구" class="img-large img-center" />

스크린샷은 **Sync**에서 연 같은 **Configure Storage** 단계를 보여 줍니다. Copy 대화상자도 같은 레이아웃입니다. Google Docs, Sheets, Slides는 일반 파일이 아닙니다. rclone은 기본적으로 이를 `.docx`, `.xlsx`, `.pptx`로 내보냅니다([rclone Google Drive 문서](https://rclone.org/drive/#import-export-of-google-documents)).

이제 실행 준비가 된 작업 설정이 보입니다.

## 5단계 — Dry Run으로 미리 보고 실행하기

1. **Dry run**을 클릭합니다. 아직 아무것도 복사되지 않으며, RcloneView가 전송되거나 삭제될 항목을 나열합니다.
2. 요약을 확인합니다. 전송 크기는 1단계의 크기와 비슷해야 하고 **0 files deleted**여야 합니다.
3. 미리보기에서 **Run**을 클릭합니다. 미리 본 작업이 그대로 실행됩니다.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="전송될 크기, 0 files deleted, 10/10 파일 수, Run과 Cancel 버튼이 있는 Dry run 결과" class="img-large img-center" />

이제 아래쪽 **Transfer** 탭에서 진행률, 속도, 파일 수와 함께 작업이 보입니다. 복사는 클라우드에서 클라우드로 진행되며 내 디스크는 관여하지 않습니다. 나중을 위해 작업을 보관하려면 대화상자에서 **Save to Jobs**를 클릭하고 **Job Manager**에서 다시 실행하세요. 자세한 내용: [Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job).

## 6단계 — 제대로 되었는지 확인하기

파일을 하나라도 삭제하기 전에 이 단계를 하세요.

1. 왼쪽에는 Google Drive 폴더를, 오른쪽에는 복사된 폴더를 열어 둡니다.
2. **Home** 탭에서 **Compare**를 클릭합니다.
3. **Comparison Completed** 요약을 읽습니다.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Left Only 10, Right Only 0, Different 0, Identical 27이 표시된 Comparison Completed 요약" class="img-large img-center" />

목표는 **Left Only 0**입니다. 스크린샷에서는 10개 파일이 왼쪽에만 있고 오른쪽에는 없습니다. 도착하지 않은 것입니다. **Show left-only files**를 클릭해 목록을 표시하고, 선택한 다음 **Copy →**를 클릭합니다. 복사된 파일은 **equal**로 바뀝니다. 그런 다음 Compare를 다시 실행합니다.

작업의 **Job History**도 여세요. 상태는 **Errored**가 아니라 **Completed**여야 하며, **Changed Items**에 전송된 모든 파일이 나열됩니다. 전체 Compare 설명은 [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)에 있습니다.

<RvCta title="Drive를 다른 클라우드로 복사하고 확인하세요" subtitle="RcloneView는 Google Drive 폴더를 OneDrive나 pCloud로 바로 복사하고, 도착하지 않은 파일을 Folder Compare에서 보여 줍니다." bullets={["옮기기 전에 Dry Run", "Compare에서 왼쪽에만 있는 파일 표시", "Windows, macOS, Linux에서 무료"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 7단계 — Drive에서 삭제하고 휴지통 비우기

1. 왼쪽 창에서 옮긴 폴더를 마우스 오른쪽 버튼으로 클릭하고 **Delete**를 선택한 뒤 확인합니다. 또는 Google Drive 웹사이트에서 삭제합니다.
2. 브라우저에서 Google Drive를 열고 휴지통을 비웁니다. rclone은 기본적으로 삭제한 Drive 파일을 휴지통으로 보내며([rclone 문서](https://rclone.org/drive/#deleting-files)), Google은 휴지통 비우기를 가득 찬 계정의 단기 해결책으로 안내합니다([Google Drive 고객센터](https://support.google.com/drive/answer/6374270)).

이제 Google 저장용량 페이지에서 확보된 공간이 보입니다. Google은 수치가 잠시 후에 업데이트된다고 설명합니다.

## 더 알아보기

- **전환하는 동안 계속 보충하기.** 몇 주 더 Drive 폴더에 저장한다면, Job Scheduling(PLUS — 14일 무료 체험에 포함)이 **Scheduling** 단계에서 같은 Copy 작업을 매일 실행합니다. [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)을 참고하세요.
- **확인에서 폴더 하나 제외하기.** 일부러 하위 폴더 하나를 Drive에 남긴다면, Folder Compare with Filter(PLUS)로 그 폴더를 제외해 요약이 옮긴 파일만 세도록 할 수 있습니다.

## 실패할 때

| 증상 | 원인 | 해결 |
|---|---|---|
| Google Drive 목록 표시가 느리거나 작업이 **403** 오류로 멈춤 | 리모트가 rclone의 공유 client ID를 사용함 | 본인 소유의 client ID 만들기: [단계별 글](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview) |
| Google Docs 파일이 **Show different files**에 나타남 | rclone은 내보내기 전에 Google 문서의 크기를 알 수 없음([rclone 문서](https://rclone.org/drive/#limitations-of-google-docs)) | 대상에서 복사된 `.docx` / `.xlsx` 파일 몇 개를 열어 완전한지 확인 |
| 삭제 후에도 저장공간이 가득 참 | 파일이 Drive 휴지통에 있거나, Gmail과 Photos가 나머지를 사용함 | 휴지통 비우기. Google 저장용량 페이지에서 내역 확인 |
| 다른 사람이 공유한 파일이 복사되지 않음 | 이 파일은 내 드라이브가 아니라 "공유 문서함"에 있으며, 내 저장공간이 아니라 소유자의 저장공간에 계산됨 | 확보할 공간 없음. 내 사본이 필요하면 복사 |
| 작업이 대상에서 오류와 함께 도중에 멈춤 | 대상의 공간이 부족함 | "`{free} free`" 수치를 1단계와 비교하고, 한 번에 폴더 하나씩 옮기기 |

## FAQ

**Google Photos도 같은 방법으로 옮길 수 있나요?** 아니요. 기존 라이브러리는 Google Takeout을 사용한 다음 내보낸 파일을 복사하세요: [Google Photos를 외장 드라이브나 NAS에 백업하기](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview).

**계정을 한도 초과 상태로 그냥 두면 어떻게 되나요?** 2026년 12월 기준, Google은 할당량을 초과하면 Drive에 업로드하거나 Gmail을 주고받을 수 없으며, 2년 동안 초과 상태가 지속되면 콘텐츠가 삭제될 수 있다고 설명합니다([Google One 고객센터](https://support.google.com/googleone/answer/9312312)).

## 무료 기능과 PLUS가 필요한 기능

- Explorer, New Remote, Get Size: 무료.
- 수동으로 실행하는 Copy 작업, Dry Run, Job History: 무료.
- Folder Compare: 무료. Folder Compare with Filter: PLUS.
- Job Scheduling: PLUS.

PLUS 기능은 14일 무료 체험에 포함됩니다. [가격](https://rcloneview.com/src/pricing.html)을 참고하세요.

## 다음 단계

공간을 되찾았다면 무엇을 Drive에 남기고 무엇을 새 클라우드에 둘지 정하세요. 새 클라우드가 OneDrive라면 [Google Drive에서 OneDrive로 마이그레이션하는 방법](https://rcloneview.com/support/blog/migrate-google-drive-to-onedrive-rcloneview)에서 나머지 계정 이동을 다룹니다.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [Google One 고객센터: Google 저장용량의 작동 방식](https://support.google.com/googleone/answer/9312312) · [Google Drive 고객센터: 저장용량 관리](https://support.google.com/drive/answer/6374270) · [rclone: Google Drive](https://rclone.org/drive/)

---

**관련 가이드:**

- [Sync 작업 만들기](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [폴더 내용 비교하기](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [rclone용 Google Drive client ID 직접 만들기 — 단계별 안내 (2026)](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)
- [Google Drive를 pCloud로 마이그레이션 — RcloneView로 파일 전송](https://rcloneview.com/support/blog/migrate-google-drive-to-pcloud-rcloneview)
- [Dry Run 미리보기 — RcloneView에서 적용 전에 클라우드 동기화 테스트](https://rcloneview.com/support/blog/dry-run-preview-cloud-sync-rcloneview)

<CloudSupportGrid />
