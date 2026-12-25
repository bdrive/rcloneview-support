---
slug: rcloneview-wizard-first-cloud-backup-in-minutes
title: "초보자를 위한 rclone: Wizard로 몇 분 만에 끝내는 첫 클라우드 백업 — RcloneView 단계별 안내"
authors:
  - jay
description: "초보자를 위한 rclone: RcloneView Wizard로 Google Drive나 OneDrive를 연결하고, 복사 내용을 미리 본 뒤, 터미널 없이 첫 클라우드 백업을 실행하세요."
keywords:
  - "초보자를 위한 rclone: Wizard로 몇 분 만에 끝내는 첫 클라우드 백업"
  - 초보자를 위한 rclone
  - 첫 클라우드 백업
  - 초보자용 rclone GUI
  - 명령줄 없이 rclone 사용
  - 문서 폴더 Google Drive 백업
  - PC를 OneDrive에 백업
  - rclone 설정 마법사
  - RcloneView Wizard
  - rclone dry run 미리보기
tags:
  - RcloneView
  - backup
  - rclone
  - guide
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 초보자를 위한 rclone: Wizard로 몇 분 만에 끝내는 첫 클라우드 백업 — RcloneView 단계별 안내

:::tip[빠른 답변]

- **Home** 탭에서 **Wizard**를 열고 **Backup**을 고른 뒤, 브라우저에서 Google Drive나 OneDrive에 로그인하고, 폴더와 대상을 선택하고, 미리보기를 읽고 실행합니다.
- 터미널 없이 여섯 단계입니다. 클라우드 계정 비밀번호와 백업할 폴더 하나만 준비하세요. rclone은 RcloneView에 포함되어 있어 따로 설치할 것이 없습니다.
- Wizard, 미리보기, 반복 실행은 무료입니다. 일정에 맞춰 백업을 실행하는 것은 Job Scheduling(PLUS)입니다.

:::

문서가 컴퓨터 한 대에만 있고, rclone이 수십 가지 클라우드로 복사해 준다는 글을 읽었습니다. 그리고 설명서를 열었습니다. 한 Linux 사용자는 2026년 6월 [rclone 포럼에 쓴 글](https://forum.rclone.org/t/make-rclone-more-user-friendly-with-a-little-effort/53911)에서 두 번 실패한 뒤에야 rclone을 작동시켰다고 했습니다. 이 가이드는 실제 폴더 하나를 먼저 백업하고, 여러 옵션은 나중으로 미룹니다.

<!-- truncate -->

## 새로운 점

Wizard는 빈 앱에서 완료된 작업까지 안내하는 설정 도구입니다. Windows, macOS, Linux용 RcloneView 1.5 이상에 있으며, 앱을 처음 시작하면 저절로 열립니다. 대화형 데모는 1.6에서 추가되었습니다. 1.7 이상에서는 저장된 작업을 Dry run 미리보기에서 바로 시작할 수도 있습니다.

선택할 수 있는 작업은 여섯 가지입니다: **Mount**, **Secure Your Cloud (Crypt)**, **Backup**, **Sync**, **Compare**, **Browse**. 이 가이드는 단방향 복사인 **Backup**을 사용합니다. 원본은 제자리에 그대로 있고, 대상에서는 아무것도 삭제되지 않습니다.

## 시작하기 전에

- [다운로드 페이지](https://rcloneview.com/src/download.html)에서 받은 RcloneView 1.7 이상.
- 여유 공간이 충분한 Google Drive 또는 OneDrive 계정.
- 백업할 폴더 하나. 작게 시작하세요. 예: `Documents/Taxes`.
- 사본을 둘 다른 장소. 문서 폴더가 이미 OneDrive와 동기화되고 있다면 이 백업은 Google Drive로 보내세요.

Wizard의 첫 화면에는 "takes about 3 minutes"라고 나옵니다. 이는 설정에 걸리는 시간이며, 업로드 시간은 폴더와 인터넷 연결에 따라 다릅니다.

## 1단계 — Wizard를 열고 Backup 선택

1. RcloneView를 시작합니다. Wizard가 열려 있지 않으면 **Home** 탭에서 **Wizard**를 클릭합니다.
2. "What would you like to do?" 아래에서 **Backup**을 클릭합니다.
3. **Next**를 클릭합니다.

<img src="/support/images/en/captures/windows/wizard-win-dark-01.png" alt="Wizard의 Welcome to RcloneView 화면. Mount, Secure Your Cloud (Crypt), Backup, Sync, Compare, Browse 여섯 작업과 Demo 칩, All demos 버튼이 있음" class="img-large img-center" />

이제 **Select Cloud Provider**가 보여야 합니다. Backup 카드의 **Demo** 칩을 누르면 브라우저에서 [이 작업의 안내 데모](https://rcloneview.com/demo/backup-demo)가 열립니다.

## 2단계 — 백업을 보관할 클라우드 선택

1. **Google Drive** 또는 **Microsoft OneDrive**를 클릭하거나 **Search Provider**에 이름을 입력합니다.
2. **Next**를 클릭합니다.
3. 연결에 `my-google-drive` 같은 짧은 이름을 붙입니다. RcloneView 곳곳에서 이 클라우드가 이 이름으로 표시됩니다. rclone에서는 이런 연결을 "리모트"라고 부릅니다.

<img src="/support/images/en/captures/windows/wizard-win-dark-02.png" alt="Wizard의 Select Cloud Provider 단계. 검색창, 카테고리 탭, Google Drive, Microsoft OneDrive, Dropbox 등의 제공업체 카드와 Skip remote setup 링크가 있음" class="img-large img-center" />

클라우드를 이미 연결해 두었다면 대신 **Skip remote setup**을 클릭하고 4단계로 갑니다.

## 3단계 — 로그인하고 Wizard의 확인 받기

1. 계속 진행합니다. 브라우저에서 Google 또는 Microsoft 로그인 페이지가 열립니다.
2. 백업을 보관할 계정으로 로그인하고 접근을 허용합니다.
3. RcloneView로 돌아옵니다. Wizard가 연결을 테스트합니다.

이제 연결, 인증, 최상위 폴더 목록 확인이 모두 통과한 것이 보여야 합니다. 비밀번호는 RcloneView가 아니라 제공업체의 페이지에 입력합니다. 자세히: [자동 로그인(OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login).

## 4단계 — 소스와 대상 선택

1. **소스:** 로컬 디스크를 고른 다음 백업할 폴더를 엽니다. 예: `Documents/Taxes`.
2. **Next**를 클릭합니다.
3. **대상:** 방금 연결한 클라우드를 고릅니다.
4. 사본을 담을 폴더를 열거나 거기서 새로 만듭니다. 예: `Backup/Taxes`.
5. **Next**를 클릭합니다.

이제 내 컴퓨터가 소스, 클라우드가 대상이어야 합니다. 두 번 확인하세요. 둘이 바뀌면 복사가 반대 방향으로 실행됩니다.

소스마다 별도의 대상 폴더를 쓰세요. rclone은 폴더 자체가 아니라 [소스 폴더의 내용](https://rclone.org/commands/rclone_copy/)을 복사하므로, 두 백업을 같은 곳으로 보내면 서로 섞입니다.

다음 화면에는 파일 크기, 기간, 폴더 깊이 필터가 있습니다. 기본값을 그대로 두고 **Next**를 클릭합니다.

## 5단계 — 미리보기 읽기

이제 Wizard가 실제 dry run을 수행합니다. 복사할 항목을 나열할 뿐, 아직 컴퓨터에서 나간 것은 없습니다. 세 가지를 확인하세요:

- **복사할 파일.** 예상한 개수와 대략 맞나요?
- **삭제할 파일.** Backup이라면 0이어야 합니다.
- **이름.** 아는 파일들인가요, 아니면 엉뚱한 폴더인가요?

이상한 점이 있으면 **Back**으로 돌아가 폴더를 고칩니다. 실행 중인 미리보기를 취소할 수도 있습니다.

## 6단계 — 백업 실행

1. **Execute**를 클릭합니다.
2. 메인 창 아래쪽의 **Transfer** 탭에서 진행 상황을 확인합니다.

이제 파일이 도착할 때마다 개수가 올라가는 것이 보여야 합니다. Wizard가 입력한 내용을 **Job Manager**에 작업으로 저장했으므로, 이 폴더에 대해서는 같은 화면을 다시 거치지 않아도 됩니다.

## 제대로 되었는지 확인하기

1. 탐색기 창에서 **+** 버튼으로 새 탭을 열고 클라우드를 선택합니다.
2. `Backup/Taxes`로 이동합니다. 다른 창에서는 소스 폴더를 엽니다.
3. 하단 정보를 비교합니다. 파일 수와 전체 크기가 같아야 합니다. 하단 정보는 한 단계의 폴더만 다루므로, 하위 폴더는 양쪽 창에서 오른쪽 클릭 > **Get Size**로 확인하세요.
4. 클라우드 폴더에서 파일 하나를 오른쪽 클릭해 **Download**를 선택하고 열어 봅니다.

대상에 이미 다른 파일이 있었다면 파일 수가 더 많습니다. Backup은 그 파일들을 건드리지 않습니다.

<RvCta title="오늘 첫 백업을 끝내세요" subtitle="RcloneView Wizard가 클라우드를 연결하고, 복사될 항목을 보여 주고, 다시 실행할 수 있는 작업으로 백업을 저장합니다." bullets={["Google Drive와 OneDrive 브라우저 로그인", "복사하기 전에 미리보기", "Windows, macOS, Linux에서 무료"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 더 해 보기

### 다음 주에 다시 실행하기

1. **Home** 탭에서 **Job Manager**를 클릭하고 작업을 선택합니다.
2. **Dry run**을 클릭하고 요약을 읽습니다.
3. 미리보기에서 **Run**을 클릭하면 바로 그 작업이 시작됩니다.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Sync 대화상자의 Dry run 요약. 7 MB will be transferred, 0 files, 0 dirs will be deleted, 10/10 files will be transferred라고 표시되고 See details, Cancel, Run이 있음" class="img-large img-center" />

스크린샷은 다른 클라우드로 Sync 대화상자에서 본 같은 요약입니다. 바뀌지 않은 파일은 건너뛰므로, 다시 실행하면 새 파일이나 수정된 파일만 복사됩니다. 자세한 내용은 [작업 실행 및 관리](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)를 참고하세요.

### 자동으로 실행하기

Job Scheduling(PLUS — 14일 무료 체험에 포함)이 작업을 대신 실행합니다:

1. **Job Manager**에서 작업을 선택하고 **Edit Job**을 클릭합니다.
2. **Step 4: Scheduling**으로 가서 **Simple** 모드로 매일 또는 매주 실행하도록 설정합니다.
3. **Simulate**를 클릭해 다음 실행 시각을 확인한 뒤 **Save**를 클릭합니다.

이제 **Upcoming Schedule** 아래에 다음 실행이 보여야 합니다. 그 시각에 RcloneView가 실행 중이어야 합니다: [작업 예약 및 자동 실행](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)을 참고하세요.

**Edit Job**의 **Advanced Settings**에는 **Keep old versions**(PLUS)도 있습니다. 파일을 수정하면 다음 백업이 클라우드의 이전 사본을 교체합니다. 이 옵션을 켜면 이전 사본이 먼저 날짜가 붙은 폴더로 옮겨집니다.

## 실패할 때

| 증상 | 원인 | 해결 |
|---|---|---|
| 로그인은 끝났는데 연결 확인이 실패함 | 다른 계정으로 로그인했거나 접근을 허용하지 않음 | **Back**으로 돌아가 올바른 계정으로 다시 로그인 |
| Wizard가 연결 이름을 받아들이지 않음 | 같은 이름의 리모트가 이미 있음 | 새 이름을 입력하거나 **Skip remote setup**으로 기존 리모트를 사용 |
| Mac에서 Documents, Desktop 또는 Downloads가 비어 보임 | macOS가 RcloneView에 해당 폴더 접근을 허용하지 않음 | [Mac에서 로컬 폴더가 보이지 않을 때](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac)를 따른 뒤 RcloneView를 다시 시작 |
| Google Drive가 느리거나 403 오류로 실패함 | 많은 사람이 함께 쓰는 rclone의 공유 클라이언트 ID를 리모트가 사용함 | 나중에 **Edit Remote**에서 내 ID를 추가: [내 Google Drive 클라이언트 ID 사용하기](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) |
| 미리보기에 예상보다 훨씬 많은 파일이 나옴 | 소스가 한 단계 위 폴더임 | **Back**으로 돌아가 정확한 폴더를 열기 |

Google Drive를 계속 쓸 계획이라면 클라이언트 ID 항목이 중요합니다. rclone 개발자는 [2026년 11월 게시글](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)에서 Google이 2027년 4월 1일부터 공유 클라이언트 ID의 속도를 크게 제한한다고 알렸습니다.

## 자주 묻는 질문

**rclone에도 자체 GUI가 있지 않나요?** 있습니다. [`rclone gui`](https://rclone.org/gui/) 명령은 브라우저에 웹 페이지를 열며, 쓰는 동안 터미널 창을 열어 두어야 합니다. RcloneView는 rclone을 기반으로 만든 독립 데스크톱 앱으로, 이 Wizard와 저장된 작업을 자체 창에서 제공합니다.

**Backup과 Sync 중 무엇을 골라야 하나요?** Backup입니다. Sync는 대상을 소스와 똑같이 만들며, 여기에는 대상의 파일 삭제도 포함됩니다. [Copy, Sync, Move 비교](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)를 참고하세요.

**Wizard로 시작할 때 열리는 클라우드 드라이브도 만들 수 있나요?** 네. 대신 **Mount**를 선택하세요. 마운트는 무료이며, 그 단계의 **Auto mount**(PLUS) 스위치를 켜면 RcloneView가 시작될 때 드라이브를 다시 연결합니다.

## 무료 기능과 PLUS가 필요한 기능

- 여섯 가지 작업과 데모를 포함한 Wizard: 무료.
- Dry run과 미리보기의 **Run**: 무료.
- 직접 시작하는 저장된 작업과 Job History: 무료.
- Job Scheduling, Keep old versions, Auto mount: PLUS.

PLUS 기능은 14일 무료 체험에 포함됩니다. [요금 안내](https://rcloneview.com/src/pricing.html)를 참고하세요.

## 다음 단계

이제 클라우드에 폴더 하나가 있고, 그것을 반복할 작업도 있습니다. 다음 폴더는 Wizard로 추가하거나 작업 창에서 설정하세요: [동기화 작업 만들기](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [rclone copy](https://rclone.org/commands/rclone_copy/) · [rclone gui](https://rclone.org/gui/) · [rclone 포럼: rclone을 더 사용하기 쉽게](https://forum.rclone.org/t/make-rclone-more-user-friendly-with-a-little-effort/53911) · [rclone 포럼: Google Drive 사용자 조치 필요](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**관련 가이드:**

- [동기화 작업 만들기](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [작업 예약 및 자동 실행](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [Copy, Sync, Move 비교: 파일을 삭제하는 것은? (클라우드 백업 기초)](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)
- [집에서 하는 3-2-1 백업: 데스크톱에서 설정하는 NAS와 클라우드 하나](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [rclone용 Google Drive 클라이언트 ID 직접 만들기 — 단계별 안내(2026)](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)

<CloudSupportGrid />
