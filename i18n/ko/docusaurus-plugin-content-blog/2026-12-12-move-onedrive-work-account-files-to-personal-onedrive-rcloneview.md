---
slug: move-onedrive-work-account-files-to-personal-onedrive-rcloneview
title: "퇴사를 앞두고 있나요? 회사 OneDrive 파일을 개인 OneDrive로 복사하기(다운로드 없이) — 단계별 안내"
authors:
  - robin
description: "퇴사를 앞두고 있나요? RcloneView로 회사 OneDrive 파일을 개인 OneDrive로 복사하세요. 두 리모트를 나란히 열고 Dry run으로 확인한 뒤 Copy 작업 하나로 끝납니다. 동기화 클라이언트가 필요 없습니다."
keywords:
  - '퇴사를 앞두고 있나요? 회사 OneDrive 파일을 개인 OneDrive로 복사하기(다운로드 없이)'
  - OneDrive for Business를 개인 OneDrive로 복사
  - 회사 OneDrive에서 개인 OneDrive로 파일 이동
  - OneDrive 회사 계정을 개인 계정으로 전송
  - 다운로드 없이 OneDrive 비즈니스에서 개인으로
  - 퇴사 시 OneDrive 파일 보관
  - 두 OneDrive 계정 간 복사
  - rclone copy OneDrive 비즈니스에서 개인으로
  - RcloneView OneDrive 두 계정
tags:
  - RcloneView
  - onedrive
  - microsoft-365
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 퇴사를 앞두고 있나요? 회사 OneDrive 파일을 개인 OneDrive로 복사하기(다운로드 없이) — 단계별 안내

:::tip[빠른 답변]

- 회사 OneDrive와 개인 OneDrive를 RcloneView에 두 개의 리모트로 추가하고, **Dry run**으로 미리 본 다음, 회사 폴더에서 개인 계정의 폴더로 **Copy**를 한 번 실행합니다.
- 다섯 단계이며, 설정에 약 15분과 전송 시간이 걸립니다. 두 Microsoft 계정 로그인이 모두 필요하고, 회사 계정이 아직 활성 상태여야 합니다. 터미널이 필요 없고, 하드 디스크에 아무것도 저장되지 않습니다.
- 두 리모트, Copy 작업, Dry run, 필터, Folder Compare는 무료입니다. 마지막 근무일까지 매일 밤 다시 실행하려면 Job Scheduling(PLUS)을 사용합니다.

:::

퇴사 통보 기간이 시작되었고, 회사 OneDrive에는 몇 년 치 개인 자료가 들어 있습니다. 이력서, 교육 수료증, 개인 메모 등 300 GB쯤 될 수도 있습니다. Microsoft가 안내하는 방법은 두 계정을 모두 PC에 동기화한 뒤 폴더에서 폴더로 복사하는 것인데, 그만큼의 디스크 여유 공간과 많은 인내가 필요합니다. 여기서는 창 하나에서 클라우드 간 복사를 하는 방법을 소개합니다.

<!-- truncate -->

## 시작하기 전에

- **먼저 회사의 데이터 정책을 확인하세요.** 본인 것만 복사하세요. Microsoft의 안내 페이지에 따르면 기밀 정보나 지적 재산이 담긴 문서는 고용주의 소유이며, 정책이나 법률이 허용하지 않는 한 복사해서는 안 됩니다([Microsoft Support](https://support.microsoft.com/office/7dbda93c-71e6-483f-8914-ad445554cd31), 2026년 12월 기준). 확실하지 않다면 IT 또는 인사팀에 문의하세요.
- **마지막 근무일 전에 하세요.** 회사 계정이 비활성화되면 RcloneView가 더 이상 로그인할 수 없습니다.
- **RcloneView 1.7 이상**을 Windows, macOS 또는 Linux에서, 전송하는 동안 켜 둘 수 있는 컴퓨터에 설치하세요.
- 복사할 분량만큼 OneDrive 여유 공간이 있는 **개인 Microsoft 계정**이 필요합니다.
- **복사가 어떻게 이동하는지 알아 두세요.** 이것은 Microsoft 계정 간의 서버 측 복사가 아닙니다. RcloneView가 회사 계정에서 각 파일을 읽어 컴퓨터의 인터넷 연결을 통해 개인 계정에 업로드합니다. 파일이 디스크에 저장되지는 않지만, 연결에서는 데이터가 두 번(다운로드와 업로드) 오갑니다.

## 1단계 — 회사 OneDrive를 리모트로 추가

1. **Remote** 탭에서 **+ New Remote**를 클릭하고 **Microsoft OneDrive**를 선택합니다.
2. `WorkOneDrive`와 같은 **Remote name**을 입력합니다(공백이 없으면 작업 이름에서 깔끔하게 보입니다).
3. **Add Remote**를 클릭합니다. 브라우저에 Microsoft 로그인 페이지가 열립니다.
4. 회사 계정으로 로그인하고 권한을 수락합니다.

이제 리모트가 Explorer 창에 열리고 회사 파일이 보여야 합니다. Microsoft가 대신 "Need admin approval"을 표시하면 테넌트가 사용자 동의를 차단하고 있는 것입니다. ["Need admin approval" 해결 방법](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)을 참고하세요. OAuth 과정은 [Auto Login 가이드](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)에 자세히 나와 있습니다.

## 2단계 — 개인 OneDrive를 두 번째 리모트로 추가

1. 다시 **+ New Remote**를 클릭하고 **Microsoft OneDrive**를 선택합니다.
2. 이름을 `PersonalOneDrive`로 지정하고 **Add Remote**를 클릭합니다.
3. Microsoft 로그인 페이지에서 개인 계정을 선택합니다. 브라우저가 바로 회사 계정으로 로그인해 버리면 다른 계정 사용을 선택하거나, 로그인 링크를 복사해 시크릿 브라우저 창에 붙여 넣으세요.

이제 리모트가 두 개 있어야 합니다. 회사 리모트를 왼쪽 창에, 개인 리모트를 오른쪽 창에 엽니다. 아래 화면은 다른 클라우드로 보여 주는 같은 두 창 보기입니다:

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="다크 모드의 Windows용 RcloneView에서 두 Explorer 창을 나란히 연 화면, 왼쪽은 Google Drive 루트 폴더 목록, 오른쪽은 MEGA 루트 폴더 목록" class="img-large img-center" />

오른쪽 창의 경로 표시줄(breadcrumb)에는 개인 OneDrive의 여유 공간("`{size} free`")이 표시됩니다. 왼쪽 창에서 복사할 폴더를 마우스 오른쪽 버튼으로 클릭하고 **Get Size**를 선택해 비교하세요.

## 3단계 — 개인 OneDrive에 대상 폴더 만들기

1. 오른쪽 창에서 마우스 오른쪽 버튼을 클릭하고 **New Folder**를 선택합니다.
2. 파일의 출처를 알 수 있게 이름을 지정합니다. 예: `From-Contoso-Work`.

이제 개인 OneDrive에 빈 폴더가 보여야 합니다. 복사본을 별도 폴더에 두면 개인 파일이 덮어쓰이는 일이 없습니다.

파일이 몇 개뿐이라면 여기서 끝내도 됩니다. 왼쪽 창에서 이 폴더로 끌어다 놓으세요. 서로 다른 리모트 사이의 끌어다 놓기는 복사이므로 회사 원본은 그대로 남습니다([File Management 가이드](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage)). 폴더 전체라면 Copy 작업(4단계)을 사용하세요. 먼저 미리 보기를 보여 주고 기록을 남깁니다.

## 4단계 — Copy를 설정하고 Dry run으로 미리 보기

1. **Home** 탭에서 **Copy**를 클릭합니다.
2. **Configure Storage**에서 회사 폴더를 소스로(예: `WorkOneDrive:Documents/Personal`), `PersonalOneDrive:From-Contoso-Work`를 대상으로 선택합니다.
3. **Next**를 클릭해 **Advanced Settings**로 이동하고 기본값을 유지합니다.
4. **Next**를 클릭해 **Filtering Settings**로 이동합니다. 사용자 지정 필터에서 고용주 소유의 항목을 제외합니다. 예를 들어 `Clients/`(모든 `Clients` 폴더) 같은 폴더 규칙이나 `.pst` 같은 파일 형식입니다.
5. **Dry run**을 클릭합니다.

**Configure Storage** 단계는 다음과 같습니다. 스크린샷은 **Sync** 대화상자에서 Google Drive와 MEGA로 찍은 것이며, **Copy** 대화상자에도 같은 단계가 있고 그 자리에 두 OneDrive 리모트가 들어갑니다.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Windows용 RcloneView의 Configure Storage 단계, Source는 Google Drive, Destination은 MEGA이며 그 아래에 동기화 방향과 경고 문구가 있는 화면" class="img-large img-center" />

이제 미리 보기가 보여야 합니다. 복사될 파일 목록과 삭제될 파일 수가 표시되며, Copy에서는 삭제 수가 0이어야 합니다. 계속하기 전에 목록에 기밀 자료가 없는지 훑어보세요. 이 작업에는 **Sync**가 아니라 **Copy**를 사용하세요. Sync는 대상을 소스와 똑같이 만들고, 소스에 없는 파일을 대상에서 삭제합니다.

## 5단계 — 복사 실행

1. Dry run 미리 보기에서 **Run**을 클릭합니다. 미리 본 작업이 그대로 실행됩니다.
2. 하단의 **Transfer** 탭에서 진행률, 속도, 파일 수를 확인합니다.
3. 나중에 같은 복사를 다시 실행하려면(예: 마지막 정리 후) **Save to Jobs**로 설정을 작업으로 저장하고 **Job Manager**에서 다시 실행합니다. 다시 실행하면 이미 있고 변경되지 않은 파일은 건너뜁니다.

이제 **Transfer** 탭에서 전송이 끝나고 **Completed at**에 완료 시각이 표시되어야 합니다.

<RvCta title="두 OneDrive 계정 간 복사" subtitle="RcloneView에서 회사 OneDrive와 개인 OneDrive를 나란히 열고, 먼저 Dry run 미리 보기를 본 뒤 폴더 전체를 복사하세요. 동기화 클라이언트도 로컬 디스크 공간도 필요 없습니다." bullets={["한 창에 OneDrive 리모트 두 개", "Dry run으로 모든 파일을 먼저 확인", "Job Scheduling(PLUS)으로 매일 밤 다시 실행"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 제대로 되었는지 확인

1. **Home** 탭에서 **Compare**를 클릭하고 회사 소스 폴더와 `PersonalOneDrive:From-Contoso-Work`를 비교합니다.
2. **Show left-only files**와 **Show different files**를 켭니다. 결과가 비어 있으면 모두 도착한 것입니다. 목록에 나온 파일은 **Copy right**로 복사할 수 있습니다.
3. **Job Manager**에서 작업 옆의 **History** 아이콘을 클릭합니다. 실행 결과가 **Completed**로 표시되고 총 크기와 파일 수가 나옵니다.

Microsoft는 복사본을 새 파일로 취급하므로 "Date created", "Modified By" 같은 정보는 유지되지 않으며, 회사 계정에서 공유했던 항목은 개인 계정에서 다시 공유해야 합니다([Microsoft Support](https://support.microsoft.com/office/7dbda93c-71e6-483f-8914-ad445554cd31)).

## 더 나아가기

아직 몇 주 더 근무한다면 저장한 작업을 Job Scheduling(PLUS — 14일 무료 체험에 포함)으로 예약해 마지막 근무일까지 매일 밤 새 개인 파일을 가져오게 하세요. 작업 대화상자의 4단계에서 **Simple** 모드를 설정합니다. 예: **Every day**. [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)을 참고하세요. Settings → **Interfaces & Notifications**에서 **Own SMTP Server**(무료)로 이메일 알림을 켜거나, SMTP 서버가 없다면 RcloneView Email Relay(PLUS)를 사용해 실패한 밤이 있으면 알 수 있게 하세요.

## 실패할 때

| 증상 | 원인 | 해결 |
|---|---|---|
| 회사 리모트를 추가할 때 브라우저에 "Need admin approval"이 표시됨 | 테넌트가 사용자의 앱 동의를 허용하지 않음 | 관리자의 승인이 필요합니다. [관리자 승인 해결 방법](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview) 참고 |
| 브라우저가 잘못된 계정으로 로그인함 | 브라우저가 이미 회사 계정으로 로그인되어 있음 | Microsoft 페이지에서 다른 계정을 선택하거나 시크릿 창을 사용한 뒤 리모트를 다시 추가 |
| 일부 파일이 실패하고 Job History에 경로 길이 오류와 함께 **Errored**가 표시됨 | 개인 OneDrive의 전체 경로가 OneDrive 허용 길이보다 김 | 더 짧은 대상 폴더 이름을 사용. [OneDrive 경로가 너무 긴 오류](https://rcloneview.com/support/blog/fix-onedrive-path-too-long-errors-rcloneview) 참고 |
| 실행이 느려지거나 429 오류가 보고됨 | Microsoft가 과도한 트래픽을 제한함 | **Advanced Settings**에서 **Number of file transfers**를 낮춤. [OneDrive 429 제한 오류](https://rcloneview.com/support/blog/fix-onedrive-throttling-429-errors-rcloneview) 참고 |
| 마지막 근무일 이후 회사 리모트가 열리지 않음 | 회사 계정이 비활성화됨 | 사용자 쪽에서 고칠 방법이 없습니다. 떠나기 전에 복사하세요 |

## FAQ

**복사 대신 이동해서 회사에 아무것도 남기지 않을 수 있나요?** 먼저 복사하고 Folder Compare로 확인하세요. 회사 계정에서 파일을 삭제하는 것은 고용주가 결정할 일이므로, 삭제하기 전에 IT에 문의하세요.

**파일을 Google Drive나 USB 드라이브로 복사할 수도 있나요?** 네. 4단계에서 해당 리모트를 추가하거나(또는 로컬 폴더를 골라) 대상으로 지정하면 되고, 나머지 단계는 같습니다.

## 무료 기능과 PLUS가 필요한 기능

- OneDrive 리모트 두 개, Explorer, 끌어다 놓기: 무료.
- Dry run, 필터, Job History를 포함한 Copy 작업: 무료.
- Folder Compare: 무료.
- 자체 SMTP 서버를 사용하는 이메일 알림: 무료. RcloneView Email Relay: PLUS.
- Job Scheduling: PLUS.

PLUS 기능은 14일 무료 체험에 포함되어 있습니다. [요금 안내](https://rcloneview.com/src/pricing.html)를 확인하세요.

## 다음 단계

복사를 작업으로 저장하고, 작업 대화상자의 나머지 기능은 [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)에서 알아보세요.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [Microsoft Support: 개인 OneDrive로 파일 복사, 전송 또는 가져오기](https://support.microsoft.com/office/7dbda93c-71e6-483f-8914-ad445554cd31)

---

**관련 가이드:**

- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [OneDrive 경로가 너무 긴 오류 해결](https://rcloneview.com/support/blog/fix-onedrive-path-too-long-errors-rcloneview)
- [이메일 SMTP 작업 알림](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
