---
slug: google-workspace-to-personal-google-drive-leaving-company-rcloneview
title: "Workspace에서 개인 Google Drive로: 계정이 닫히기 전에 파일을 복사하는 방법 — 단계별 안내"
authors:
  - tayson
description: "RcloneView로 Workspace 파일을 개인 Google Drive로 옮기세요. 계정이 닫히기 전에 가져가도 되는 파일을 내 Drive와 외장 디스크에 한 번에 복사합니다."
keywords:
  - "Workspace에서 개인 Google Drive로: 계정이 닫히기 전에 파일 복사"
  - Google Workspace에서 개인 Google Drive로
  - Google Drive 회사 계정을 개인 Gmail로 이전
  - 퇴사 Google Drive 파일
  - Google Workspace 파일을 개인 계정으로 복사
  - 조직 외부로 소유권 이전 불가 Google Drive
  - 두 Google Drive 계정 간 파일 이동
  - Google Drive 두 대상에 복사
  - RcloneView Google Workspace
tags:
  - RcloneView
  - google-drive
  - workspace
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Workspace에서 개인 Google Drive로: 계정이 닫히기 전에 파일을 복사하는 방법 — 단계별 안내

:::tip[빠른 답변]

- Google에서는 회사 파일의 소유권을 개인 계정으로 넘길 수 없으므로 사본을 만들어야 합니다. 두 Google 계정을 RcloneView에 추가한 다음, 가져가도 되는 폴더를 개인 Drive로 **Copy** 하세요. 사본을 하나 더 원하면 같은 실행에서 외장 디스크에도 복사할 수 있습니다.
- 여섯 단계이며 터미널은 필요 없습니다. 회사의 허락, 아직 로그인되는 회사 계정, 그리고 타사 앱을 차단하지 않은 Workspace 관리자가 필요합니다.
- 리모트, 여러 대상으로의 복사, Dry run, Folder Compare는 무료입니다. 마지막 근무일까지 일정에 따라 복사를 반복하려면 Job Scheduling (PLUS)이 필요합니다.

:::

퇴사 의사를 밝혔고, 회사 Drive 어딘가에는 내 것인 자료가 있습니다. 급여 명세서, 자격증, 추천서, 관리자가 가져가도 좋다고 한 포트폴리오 같은 것들입니다. IT 부서가 계정을 닫으면 들어갈 길도 함께 닫힙니다.

<!-- truncate -->

## 소유자를 그냥 바꿀 수 없는 이유

| 방법 | Google의 설명 | 이 작업에 맞나요? |
|---|---|---|
| Drive 공유 대화상자의 **소유권 이전** | 직장 또는 학교 계정에서는 조직 내 사용자에게만 소유권을 이전할 수 있습니다([Google Drive 고객센터](https://support.google.com/drive/answer/2494892)) | 아니요, Gmail 주소는 조직 외부입니다 |
| 관리자가 파일을 옮김 | 관리자는 퇴사자의 파일을 조직 내 다른 사용자에게 다시 할당할 수 있지만 외부 계정에는 할당할 수 없습니다([Google Workspace 고객센터](https://support.google.com/a/answer/1247799)) | 아니요, 하지만 팀이 파일을 유지하는 방법입니다 |
| Google Takeout | 데이터를 보관 파일로 내보냅니다([Google 계정 고객센터](https://support.google.com/accounts/answer/3024190)) | 예, 보관 파일을 풀어 다시 업로드해도 괜찮다면 |
| 계정에서 계정으로 복사 | 개인 계정이 소유하는 새 파일이 생깁니다 | 예, 아래 단계대로 |

모두 2026년 12월 기준입니다.

## 시작하기 전에

- **허락을 받으세요.** 회사 정책을 따르고, 애매한 폴더는 인사팀에 서면으로 문의하세요. 고객 데이터, 소스 코드, 내부 문서는 보통 회사에 남겨야 합니다.
- **가져가도 되는 폴더를 적어 두세요.** 예: `Personal/Payslips`, `Portfolio-approved`.
- **저장 공간을 확인하세요.** Google 계정에는 최대 15GB가 포함되며 Gmail, Drive, 포토가 함께 사용합니다([Google One 고객센터](https://support.google.com/googleone/answer/9312312), 2026년 12월 기준).
- **RcloneView 1.7 이상을 준비하세요.** Windows, macOS 또는 Linux에서, 이 작업에 사용해도 되는 컴퓨터에 설치하세요.

사본을 확인하거나 IT 부서에 도움을 요청할 시간이 있도록 며칠 일찍 끝내세요. 파일은 내 컴퓨터의 인터넷 연결을 거칩니다. RcloneView가 한 계정에서 읽어 다른 계정으로 업로드합니다.

## 1단계 — 회사 계정을 읽기 전용으로 연결

1. **Remote** 탭에서 **New Remote**를 클릭하고 **Google Drive**를 선택합니다.
2. `WorkDrive`처럼 **Remote name**을 입력합니다.
3. **Show advanced options**를 클릭하고 rclone의 `scope` 옵션을 `drive.readonly`로 설정합니다. rclone은 이를 파일 메타데이터와 콘텐츠에 대한 읽기 전용 접근으로 설명하므로([rclone 문서](https://rclone.org/drive/)), RcloneView에서 무엇을 하든 회사 파일이 변경되거나 삭제되지 않습니다.
4. **Add Remote**를 클릭하고 브라우저에서 회사 계정으로 로그인한 뒤 접근을 허용합니다.

이제 Explorer 패널에 회사 Drive가 보여야 합니다.

**Google이 로그인을 거부한다면** 관리자가 타사 앱을 제한했을 가능성이 큽니다. Workspace 관리자는 앱의 Drive 데이터 접근을 차단할 수 있고, 표시되는 메시지도 바꿀 수 있습니다([Google Workspace 고객센터](https://support.google.com/a/answer/7281227)). IT 부서에 앱 승인을 요청하거나 파일을 달라고 하세요.

대화상자에 이 리모트가 rclone의 공유 클라이언트 ID를 사용한다는 안내가 나올 수도 있습니다. 적은 양을 복사할 때는 `client_id`를 비워 두어도 됩니다. 많은 양이라면 [나만의 클라이언트 ID를 만드세요](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

## 2단계 — 개인 계정 연결

1. **New Remote**를 다시 클릭하고 **Google Drive**를 선택한 뒤 이름을 `MyDrive`로 지정합니다.
2. 고급 옵션은 그대로 두세요. 이 리모트는 파일을 쓸 수 있어야 합니다.
3. **Add Remote**를 클릭하고 브라우저에서 개인 Gmail 주소를 선택합니다. 브라우저가 바로 회사 계정으로 넘어가면 접근을 허용하기 전에 Google 페이지에서 계정을 전환하세요.

이제 리모트가 두 개 있어야 합니다. 로그인 과정은 [Auto Login 가이드](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)에서 자세히 볼 수 있습니다.

## 3단계 — 두 계정을 나란히 열고 크기 확인

1. 왼쪽 패널에서 `WorkDrive`를, 오른쪽 패널에서 `MyDrive`를 엽니다.
2. 왼쪽 패널에서 목록에 적어 둔 폴더를 하나씩 마우스 오른쪽 버튼으로 클릭하고 **Get Size**를 선택합니다.
3. 합계를 오른쪽 패널의 경로 표시줄에 나오는 여유 공간과 비교합니다.
4. 오른쪽 패널에서 마우스 오른쪽 버튼을 클릭하고 **New Folder**를 선택한 뒤 이름을 지정합니다. 예: `From-Work-2026`.

화면은 다음과 같은 모습입니다. 여기서는 왼쪽이 Google Drive, 오른쪽이 MEGA입니다.

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="왼쪽 패널에 Google Drive 폴더, 오른쪽 패널에 MEGA 폴더가 있고 각 경로 표시줄에 여유 공간이 표시된 Windows용 RcloneView" class="img-large img-center" />

Google Docs, Sheets, Slides는 rclone이 크기를 미리 읽을 수 없으므로([rclone 문서](https://rclone.org/drive/)) 공간을 넉넉히 남겨 두세요.

## 4단계 — 하나의 복사에 대상 두 개 설정

1. **Home** 탭에서 **Copy**를 클릭합니다.
2. **Configure Storage**에서 **Source** 옆의 폴더 아이콘을 클릭하고 목록에 있는 폴더를 선택합니다. 예: `WorkDrive:Personal`.
3. **Destination**을 `MyDrive:From-Work-2026/Personal`로 설정합니다.
4. 선택 사항: **Add Destination**을 클릭하고 외장 디스크의 폴더를 선택합니다. 그러면 한 번의 실행으로 두 곳이 모두 채워집니다.
5. **Next**를 클릭합니다.

아래는 **Sync** 대화상자의 **Configure Storage** 단계이며, 대상 아래에 **Add Destination**이 있습니다. 이 작업에는 **Copy**를 선택하세요. 주황색 경고는 Sync에 관한 것으로, Sync는 대상을 소스와 똑같이 맞추므로 대상의 파일을 삭제할 수 있습니다.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Source가 Google Drive, Destination이 MEGA인 RcloneView Sync 대화상자의 Configure Storage 단계. Add Destination 버튼과 동기화가 대상의 데이터를 삭제할 수 있다는 경고가 보임" class="img-large img-center" />

## 5단계 — 필터를 확인한 뒤 Dry run 실행

1. **Advanced Settings**에서 기본값을 유지하고 **Next**를 클릭합니다.
2. **Filtering Settings**에서 사전 정의된 **Google Docs** 필터를 확인합니다. 체크되어 있으면 해당 파일이 제외되므로, 포함하려면 체크를 해제하세요.
3. 회사 소유의 하위 폴더를 제외하려면 `Clients/` 같은 사용자 지정 규칙을 추가합니다. 이 규칙은 그 이름을 가진 모든 폴더를 제외합니다.
4. **Dry run**을 클릭한 다음 **See details**를 클릭하고, 회사에 남겨야 할 항목이 목록에 있는지 확인합니다.

이제 다음과 같은 요약이 보여야 합니다. 전송될 용량과 함께 삭제할 파일은 0개로 표시됩니다.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="7 MB가 전송되고 파일 0개와 디렉터리 0개가 삭제되며 10개 중 10개 파일이 전송된다고 표시된 RcloneView Dry run 결과. See details, Cancel, Run이 보임" class="img-large img-center" />

Google Docs, Sheets, Slides는 전송 중에 내보내기되며 기본 형식은 `docx`, `xlsx`, `pptx`입니다([rclone 문서](https://rclone.org/drive/)). 편집 가능한 파일을 얻지만 원본의 댓글 스레드나 버전 기록은 포함되지 않습니다.

## 6단계 — 실행

1. Dry run 결과에서 **Run**을 클릭합니다. 방금 미리 본 작업이 그대로 실행됩니다.
2. 항목에 **Completed at** 시간이 표시될 때까지 **Transfer** 탭을 지켜봅니다.
3. 목록의 다음 폴더에 대해 4단계와 5단계를 반복하거나, 대화상자에서 **Save to Jobs**를 클릭해 두 번째 실행을 위해 설정을 저장합니다.

이제 개인 Drive에 폴더가 보여야 합니다.

## 제대로 되었는지 확인

1. 왼쪽에 회사 폴더를, 오른쪽에 그 사본을 열고 **Home** 탭에서 **Compare**를 클릭합니다.
2. **Show left-only files**를 켭니다. 여기에 표시되는 항목은 아직 복사되지 않은 것이므로 선택하고 **Copy right**를 클릭합니다.
3. 내보낸 Google 파일은 형식이 바뀌었기 때문에 차이로 표시될 수 있습니다. 두세 개를 열어 제대로 읽히는지 확인하세요.
4. 외장 디스크에 대해서도 똑같이 확인합니다.

<RvCta title="내 파일은 내가 챙겨 가세요" subtitle="회사와 개인 Google Drive를 한 창에서 열고, 목록을 미리 본 뒤, 내 Drive와 외장 디스크에 한 번에 복사하세요." bullets={["두 Google 계정을 나란히", "한 번의 복사로 여러 대상에", "퇴사할 때까지 반복: Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 더 나아가기

퇴사까지 몇 주가 남았고 허락받은 파일이 계속 바뀐다면, 복사를 작업으로 저장하고 Job Scheduling (PLUS — 14일 무료 체험에 포함)으로 실행하세요. 작업의 일정 단계에서 **Simple**과 **Every week**를 선택합니다. 그 시각에 RcloneView가 실행 중이어야 합니다([일정 가이드](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)).

복사를 반복하면 개인 Drive의 이전 버전이 교체됩니다. 이전 버전을 보관하려면 **Advanced Settings**에서 **Keep old versions** (PLUS)를 켜세요. 교체된 파일은 날짜가 붙은 백업 폴더로 이동합니다.

마지막 근무일에 **Remote Manager**를 열고 `WorkDrive`에서 **Delete**를 클릭합니다. 연결만 제거되고 파일은 삭제되지 않습니다.

## 실패할 때

| 증상 | 원인 | 해결 방법 |
|---|---|---|
| Google이 회사 계정의 로그인을 차단함 | 관리자가 타사 앱을 제한함 | IT 부서에 승인을 요청하거나 파일을 넘겨 달라고 하세요 |
| 사본에 Docs와 Sheets가 없음 | 사전 정의된 **Google Docs** 필터가 체크되어 있었음 | 체크를 해제하고 다시 실행하세요 |
| 개인 Drive가 가득 차 업로드가 멈춤 | 무료 용량을 다 사용함 | 큰 폴더는 외장 디스크로 보내거나 [Google 저장 용량이 가득 찼을 때](https://rcloneview.com/support/blog/google-storage-full-move-drive-files-to-another-cloud-rcloneview)를 참고하세요 |
| "Google Drive daily upload limit reached" | Google은 사용자당 24시간에 750GB까지 업로드를 허용합니다([Google Workspace 고객센터](https://support.google.com/a/answer/172541), 2026년 12월 기준) | 하루 뒤에 작업을 다시 실행하세요. 이미 복사된 파일은 건너뜁니다 |

## FAQ

**회사에서 제가 이 작업을 한 것을 볼 수 있나요?** 그렇다고 생각하세요. Google 관리 콘솔에는 조직 데이터에 접근한 타사 앱이 표시됩니다([Google Workspace 고객센터](https://support.google.com/a/answer/7281227)).

**공유 드라이브는 어떻게 하나요?** 그 안의 파일은 조직 소유이므로 이 가이드에서는 다루지 않습니다.

## 무료 기능과 PLUS가 필요한 기능

- Google Drive 리모트, 2분할 Explorer, **Get Size**: 무료.
- 여러 대상으로 복사, 필터, Dry run: 무료.
- Folder Compare와 Job History: 무료.
- Job Scheduling: PLUS.
- Keep old versions: PLUS.

PLUS 기능은 14일 무료 체험에 포함됩니다. [가격 안내](https://rcloneview.com/src/pricing.html)를 참고하세요.

## 다음 단계

개인 Drive를 다른 곳에도 계속 백업하려면 [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)를 참고해 반복 실행할 수 있는 작업을 만드세요.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [Google Drive 고객센터: 다른 사용자를 파일 소유자로 지정하기](https://support.google.com/drive/answer/2494892) · [Google Workspace 고객센터: 관리자로서 Drive 파일을 새 소유자에게 이전하기](https://support.google.com/a/answer/1247799) · [Google Workspace 고객센터: 데이터에 접근하는 앱 제어하기](https://support.google.com/a/answer/7281227) · [rclone: Google Drive](https://rclone.org/drive/)

---

**관련 가이드:**

- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Google 저장 용량이 가득 찼나요? Drive 파일을 다른 클라우드로 옮기기](https://rcloneview.com/support/blog/google-storage-full-move-drive-files-to-another-cloud-rcloneview)
- [퇴사를 앞두고 있나요? 회사 OneDrive 파일 복사하기](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview)

<CloudSupportGrid />
