---
slug: graduating-move-school-google-drive-to-personal-account-rcloneview
title: "졸업을 앞두고 있나요? 학교 Google Drive가 삭제되기 전에 개인 계정으로 옮기기 — 단계별 가이드"
authors:
  - morgan
description: "졸업을 앞두고 있나요? 학교가 계정을 삭제하기 전에 RcloneView로 학교 Google Drive를 개인 Google 계정에 복사하세요. 리모트 두 개, Dry run, Copy 작업 하나면 됩니다."
keywords:
  - 졸업 전에 학교 Google Drive를 삭제되기 전에 개인 계정으로 옮기기
  - 학교 Google Drive를 개인 계정으로 옮기기
  - 대학교 Google Drive를 개인 Gmail로 복사
  - 졸업 전 학교 Google Drive 파일 저장
  - 학교 계정에서 개인 계정으로 Google Drive 전송
  - 졸업 후 삭제되는 학생 Google Drive 계정
  - 다운로드 없이 두 계정 간 Google Drive 복사
  - rclone으로 학교 Google Drive를 개인 Drive에 복사
  - RcloneView Google Drive 두 계정
tags:
  - RcloneView
  - google-drive
  - education
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 졸업을 앞두고 있나요? 학교 Google Drive가 삭제되기 전에 개인 계정으로 옮기기 — 단계별 가이드

:::tip[빠른 답변]

- RcloneView에서 학교 Google Drive와 개인 Google Drive를 리모트 두 개로 연결하고, **Dry run**으로 전송을 미리 본 다음, 개인 Drive의 폴더로 **Copy**를 한 번 실행합니다.
- 여섯 단계이며 설정에 약 15분이 걸리고, 그 뒤 복사는 알아서 진행됩니다. 두 Google 계정의 로그인 정보, 아직 활성 상태인 학교 계정, 개인 계정의 충분한 여유 공간이 필요합니다. 터미널도, 노트북으로의 다운로드도 필요 없습니다.
- 리모트, Copy 작업, Dry run, Folder Compare는 무료입니다. 계정이 닫힐 때까지 매주 복사를 다시 실행하려면 Job Scheduling(PLUS)을 사용합니다.

:::

학교 계정이 곧 닫히는데, 그 Google Drive에는 4년 치 에세이와 캡스톤 프로젝트, 포트폴리오가 들어 있습니다. 대부분의 학교는 졸업 후 정해진 일정에 따라 학생 계정을 닫고, 파일도 함께 사라집니다. 작업물은 여러분의 것이지만 계정은 그렇지 않습니다.

<!-- truncate -->

## 나에게 맞는 방법

Google에도 이를 위한 자체 도구가 있습니다. 학교가 이 기능을 켜 두었다면 **Transfer your content**가 내가 소유한 Drive 파일(과 Gmail)을 개인 Google 계정으로 복사합니다. Google은 최대 일주일이 걸릴 수 있다고 안내합니다([Google 계정 고객센터](https://support.google.com/accounts/answer/6386856), 2026년 12월 기준). 학교가 이 기능을 켜 두지 않았다면 사용할 수 없습니다.

이 도구가 꺼져 있을 때, 폴더를 골라서 옮기고 싶을 때, 또는 USB 드라이브에도 사본을 두고 싶을 때 RcloneView를 사용하세요.

## 시작하기 전에

- 학교 IT 페이지에서 **마감일을 확인**하고 최소 2주 전에 시작하세요. 큰 Drive는 시간이 걸리고, Google은 계정당 하루 업로드 양을 제한합니다.
- **학교 규정을 확인하세요.** 연구 데이터나 연구실 소유 파일은 가져갈 수 없을 수도 있습니다. 확실하지 않으면 문의하세요.
- **공간을 확인하세요.** 개인 Google 계정에는 최대 15 GB가 포함되며 Gmail, Google Drive, Google Photos가 함께 사용합니다([Google One 고객센터](https://support.google.com/googleone/answer/9312312), 2026년 12월 기준). 학교 Drive가 더 크다면 필요한 것만 복사하거나 나머지는 외장 드라이브에 복사하세요(4단계에서 방법을 설명합니다).
- Windows, macOS 또는 Linux의 **RcloneView 1.7 이상**, 그리고 복사가 진행되는 동안 켜 둘 수 있는 컴퓨터.
- **데이터가 이동하는 방식.** RcloneView는 학교 Drive에서 각 파일을 읽어 내 연결을 통해 개인 Drive에 업로드합니다. 디스크에는 아무것도 저장되지 않습니다.

## 1단계 — 학교 Google Drive 연결

1. **Remote** 탭에서 **New Remote**를 클릭하고 **Google Drive**를 선택합니다.
2. **Remote name**을 입력합니다. 예: `SchoolDrive`.
3. **Add Remote**를 클릭합니다. 브라우저에서 Google 로그인 페이지가 열립니다.
4. 학교 계정으로 로그인하고(학교 자체 로그인 페이지를 거치는 경우가 많습니다) 접근을 허용합니다.

이제 Explorer 창에 학교 **My Drive**가 열려 있어야 합니다. Google이 앱이 차단되었다는 페이지를 보여 준다면, 학교의 Google Workspace 관리자가 Drive 데이터에 접근할 수 있는 서드파티 앱을 제한하고 있는 것입니다([Google Workspace 관리자 고객센터](https://support.google.com/a/answer/7281227)). 이 제한은 학교만 풀 수 있으니 IT 부서에 문의하거나, Google의 전송 도구나 다운로드로 대신하세요.

대화상자에 rclone의 공유 클라이언트 ID가 느리거나 403을 반환할 수 있다는 경고가 나오면 그대로 진행해도 됩니다. 나중에 복사 중 403 오류가 나면 [자체 Google Drive 클라이언트 ID 사용하기](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)를 참고하세요.

## 2단계 — 개인 Google Drive 연결

1. **New Remote**를 다시 클릭하고 **Google Drive**를 선택한 뒤 이름을 `PersonalDrive`로 지정합니다.
2. **Add Remote**를 클릭합니다. Google 계정 선택 화면에서 개인 Gmail 계정을 고릅니다. 브라우저가 곧바로 학교 계정으로 넘어가면 다른 계정 사용을 선택하거나, 로그인 링크를 시크릿 창에 붙여 넣으세요.

이제 리모트가 두 개 있어야 합니다. 왼쪽 창에 `SchoolDrive`를, 오른쪽 창에 `PersonalDrive`를 엽니다. 아래 화면에서는 왼쪽에 Google Drive, 오른쪽에 MEGA alias 리모트가 있습니다:

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="다크 모드의 Windows용 RcloneView에서 Explorer 창 두 개: 왼쪽은 Google Drive 루트 폴더 목록, 오른쪽은 MEGA 루트 폴더 목록" class="img-large img-center" />

오른쪽 창의 경로 표시줄에 개인 계정의 여유 공간(`{free} free`)이 표시됩니다. 왼쪽 창에서 복사할 폴더를 마우스 오른쪽 버튼으로 클릭하고 **Get Size**를 선택하세요. 공간이 부족하면 일부를 빼세요.

## 3단계 — 개인 Drive에 받을 폴더 만들기

1. 오른쪽 창에서 마우스 오른쪽 버튼을 클릭하고 **New Folder**를 선택합니다.
2. 출처를 알 수 있게 이름을 붙입니다. 예: `School-Drive-2026`.

이제 빈 폴더가 보여야 합니다. 별도 폴더를 쓰면 학교 파일을 따로 보관할 수 있고 6단계의 확인도 간단해집니다.

## 4단계 — Copy 설정과 Dry run

1. **Home** 탭에서 **Copy**를 클릭합니다.
2. **Configure Storage**에서 원본으로 `SchoolDrive:`(또는 그 안의 폴더 하나)를, 대상으로 `PersonalDrive:School-Drive-2026`을 선택합니다. 작업 이름은 `school-to-personal`처럼 지정합니다.
3. 선택 사항: **Add Destination**을 클릭하고 외장 드라이브의 폴더를 추가합니다. 한 번의 실행으로 같은 파일이 두 곳에 들어갑니다(1:N, 무료).
4. **Next**를 두 번 클릭해 **Filtering Settings**로 이동합니다. 미리 정의된 필터에서 **Google Docs**가 체크되어 있으면 해제하세요. 그렇지 않으면 Docs, Sheets, Slides가 건너뛰어집니다.
5. **Dry run**을 클릭합니다.

**Configure Storage** 단계는 다음과 같습니다. 스크린샷은 Google Drive를 원본, MEGA를 대상으로 한 **Sync** 대화상자이며, **Copy** 대화상자에도 같은 단계가 있습니다.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Windows용 RcloneView의 Configure Storage 단계: Source는 Google Drive, Destination은 MEGA이며 아래에 방향 옵션과 경고 문구" class="img-large img-center" />

이제 복사될 모든 파일과 삭제될 파일 0개가 나열된 미리 보기가 보여야 합니다. **Sync**가 아니라 **Copy**를 선택하세요. Sync는 대상을 원본과 똑같이 맞추므로 대상의 파일을 삭제할 수 있습니다.

실행 전에 알아 둘 점: Google Docs, Sheets, Slides는 일반 복사로는 Google 파일 형태 그대로 계정 간에 옮길 수 없습니다. rclone은 기본적으로 이를 `docx`, `xlsx`, `pptx`로 내보냅니다([rclone Google Drive 문서](https://rclone.org/drive/)). Office 파일로 도착하며 개인 Drive의 Google Docs에서 계속 열고 편집할 수 있지만, 댓글과 버전 기록은 함께 옮겨지지 않습니다.

## 5단계 — 복사 실행

1. Dry run 미리 보기에서 **Run**을 클릭합니다. 미리 본 작업이 그대로 실행됩니다.
2. 아래쪽 **Transfer** 탭에서 진행 상황을 확인합니다.
3. 나중에 **Job Manager**에서 같은 복사를 다시 실행하려면 **Save to Jobs**를 클릭합니다. 두 번째 실행부터는 새 파일이나 변경된 파일만 복사합니다.

이제 **Transfer** 탭에서 작업이 **Completed at** 시각과 함께 끝난 것이 보여야 합니다.

<RvCta title="졸업 후에도 학교 작업물을 지키세요" subtitle="Dry run으로 먼저 미리 본 뒤, 학교 Google Drive를 개인 Google 계정으로 바로 복사합니다. 직접 다운로드하고 다시 올릴 필요가 없습니다." bullets={["한 창에서 두 Google 계정", "Dry run으로 모든 파일을 먼저 확인", "Job Scheduling(PLUS)으로 매주 다시 실행"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 6단계 — 제대로 됐는지 확인

1. 왼쪽 창에서 학교 원본 폴더를, 오른쪽 창에서 `PersonalDrive:School-Drive-2026`을 선택합니다.
2. **Home** 탭에서 **Compare**를 클릭합니다.
3. 요약이 나타나면 **Show left-only files**를 켭니다. 목록에 있는 항목은 도착하지 않은 것이므로 선택하고 **Copy right**를 클릭합니다.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Windows용 RcloneView의 Comparison Completed 요약: Left Only 10, Right Only 0, Different 0, Identical 27" class="img-large img-center" />

이와 같은 결과(왼쪽에만 있는 파일 10개)는 그 파일들을 아직 복사해야 한다는 뜻입니다. 내보낸 파일은 원본과 다르기 때문에 Docs, Sheets, Slides가 표시될 수 있으니, 개인 Drive에서 하나를 열어 도착했는지 확인하세요. **Job Manager**의 **Job History**에서도 실행이 총 크기와 파일 수와 함께 **Completed**로 표시됩니다.

## 다른 사람이 공유한 파일

**Shared with me**에 있는 파일은 다른 사람의 소유이므로 위의 복사에서 제외됩니다. 가져가도 되는 파일을 보관하려면 세 번째 Google Drive 리모트를 추가하세요. **New Remote**에서 **Show advanced options**를 클릭하고 `shared_with_me`를 **true**로 설정한 뒤 학교 계정으로 로그인하고 필요한 파일을 복사합니다. [Google Drive Shared with Me 관리하기](https://rcloneview.com/support/blog/manage-google-drive-shared-with-me-rcloneview)에서 과정을 안내합니다.

## 더 나아가기

4월에 복사하지만 졸업은 6월인가요? 저장한 작업을 Job Scheduling(PLUS — 14일 무료 체험에 포함)으로 예약해 새 과제를 매주 가져오세요. 작업 대화상자 4단계에서 **Simple** 모드, **Every week**를 고릅니다. [작업 예약과 자동 실행](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)을 참고하세요. 자체 SMTP 서버를 쓰는 이메일 알림은 무료이며, RcloneView Email Relay(PLUS)는 SMTP 서버 없이 알림을 보냅니다.

## 실패할 때

| 증상 | 원인 | 해결 |
|---|---|---|
| 학교 계정으로 로그인하면 Google이 앱이 차단되었다고 표시 | 학교가 Drive에 대한 서드파티 접근을 제한 | IT에 허용을 요청하거나, 켜져 있다면 Google의 **Transfer your content** 사용 |
| 두 번째 리모트가 다시 학교 Drive를 엶 | 브라우저가 학교 로그인을 재사용 | Google 페이지에서 다른 계정을 선택하거나 시크릿 창에서 로그인 |
| 저장용량 할당량 오류로 업로드 실패 | 개인 계정의 저장 공간이 가득 참 | 폴더를 덜 복사하거나, **Add Destination**으로 큰 폴더를 외장 드라이브에 보내기 |
| "Google Drive daily upload limit reached" | 계정 하나에 대한 Google의 일일 업로드 한도 | 다음 날 작업을 다시 실행. 이미 복사된 파일은 건너뜀([일일 한도 설명](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)) |
| 복사 중 403 오류가 많이 발생 | rclone 공유 클라이언트 ID의 속도 제한 | [자체 클라이언트 ID 만들기](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview) 후 다시 실행 |

## FAQ

**학교 Google Photos의 사진은 어떻게 하나요?** RcloneView는 기존 Google Photos 라이브러리를 읽을 수 없습니다. Google은 서드파티 앱이 자신이 업로드한 사진만 볼 수 있게 하며, Google Photos 리모트에는 자체 OAuth 클라이언트 ID가 필요합니다. 라이브러리는 대신 Google Takeout으로 내보내세요. [이 Takeout 가이드](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)에서 단계를 설명합니다.

**공유 설정도 함께 옮겨지나요?** 아니요. 사본은 개인 계정이 소유한 새 파일이므로 필요한 곳에 다시 공유하세요.

## 무료 기능과 PLUS가 필요한 기능

- Google Drive 리모트, Explorer, **Get Size**: 무료.
- Dry run, 필터, 1:N 대상을 포함한 Copy 작업: 무료.
- Folder Compare와 Job History: 무료.
- 자체 SMTP 서버를 쓰는 이메일 알림: 무료. RcloneView Email Relay: PLUS.
- Job Scheduling: PLUS.

PLUS 기능은 14일 무료 체험에 포함되어 있습니다. [가격](https://rcloneview.com/src/pricing.html)을 확인하세요.

## 다음 단계

저장한 작업을 다시 실행하는 방법을 포함해 작업 대화상자의 나머지 부분은 [Sync 작업 만들기](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)에서 알아보세요.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [Google 계정 고객센터: 학교 계정의 콘텐츠를 다른 계정으로 복사하기](https://support.google.com/accounts/answer/6386856) · [Google One 고객센터: Google 저장용량의 작동 방식](https://support.google.com/googleone/answer/9312312) · [Google Workspace 관리자 고객센터: Google Workspace 데이터에 접근하는 앱 관리](https://support.google.com/a/answer/7281227) · [rclone: Google Drive](https://rclone.org/drive/)

---

**관련 가이드:**

- [Sync 작업 만들기](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [폴더 내용 비교하기](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Google Drive Shared with Me 관리하기](https://rcloneview.com/support/blog/manage-google-drive-shared-with-me-rcloneview)
- [Google Drive 일일 업로드 한도 도달](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)
- [rclone용 Google Drive 클라이언트 ID 만들기](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)

<CloudSupportGrid />
