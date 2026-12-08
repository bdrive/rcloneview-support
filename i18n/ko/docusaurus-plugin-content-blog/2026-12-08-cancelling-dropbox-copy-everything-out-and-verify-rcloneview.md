---
slug: cancelling-dropbox-copy-everything-out-and-verify-rcloneview
title: "Dropbox 해지 예정이라면? 먼저 모두 복사하고 빠진 파일이 없는지 확인하세요"
authors:
  - robin
description: "Dropbox를 해지하기 전에 RcloneView로 모든 폴더를 Google Drive나 OneDrive에 복사하고, 무료 Folder Compare로 빠진 파일이 없음을 확인한 다음 계정을 닫으세요."
keywords:
  - "Dropbox 해지 전 모두 복사하고 빠진 파일 확인"
  - "Dropbox 해지 전 모든 파일 복사"
  - "해지 전 Dropbox를 Google Drive로 옮기기"
  - "소규모 사업장 Dropbox에서 OneDrive로"
  - "Dropbox 마이그레이션 누락 파일 확인"
  - "Dropbox와 Google Drive 폴더 비교"
  - "rclone copy Dropbox GUI"
  - "파일 손실 없이 Dropbox 떠나기"
  - "Dropbox 내보내기 체크리스트"
tags:
  - RcloneView
  - dropbox
  - google-drive
  - onedrive
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Dropbox 해지 예정이라면? 먼저 모두 복사하고 빠진 파일이 없는지 확인하세요

:::tip[빠른 답변]

- Copy 작업 하나로 Dropbox 전체를 Google Drive나 OneDrive에 복사한 다음, 두 폴더에 Folder Compare를 실행합니다. 요약에 **Left Only 0**과 **Different 0**이 표시되면 모든 파일이 도착한 것입니다.
- 터미널 없이 6단계: 두 클라우드 연결, Copy 작업 만들기, 미리 보기, 실행, 비교, 빠진 파일 채우기.
- 리모트, Copy 작업, Dry Run, Folder Compare, Job History는 무료입니다. 비교에서 폴더를 제외하려면 Compare & Filter(PLUS)가, 전환일까지 매일 밤 다시 실행하려면 Job Scheduling(PLUS)이 필요합니다.

:::

작은 사무실을 운영하고 있고, Dropbox 갱신일이 다가오며, 팀은 이미 Google Workspace나 Microsoft 365로 일하고 있습니다. IT 담당자는 없고, 진짜 걱정은 복사 자체가 아니라 석 달 뒤에 고객 폴더 하나가 넘어오지 않았다는 사실을 알게 되는 것입니다.

<!-- truncate -->

## 시작하기 전에

- Windows, macOS 또는 Linux 컴퓨터 한 대에 **RcloneView 1.7 이상**. 파일은 Dropbox → 이 컴퓨터 → 새 클라우드로 이동하므로, 복사하는 동안 컴퓨터가 절전 모드에 들어가지 않고 온라인 상태여야 합니다.
- 파일을 소유한 계정의 **Dropbox 로그인 정보**와 대상(Google Drive 또는 OneDrive)의 로그인 정보.
- 새 클라우드의 **대상 폴더**. 예를 들어 Google Drive 최상위의 `Dropbox-Archive`. 사본을 별도 폴더에 두면 5단계의 확인이 깔끔해집니다.
- **시간.** 갱신일보다 최소 일주일 전에 시작하세요. 큰 계정은 몇 시간에서 며칠이 걸릴 수 있고, 다시 실행하고 확인할 여유가 필요합니다.

## 1단계 — Dropbox와 새 클라우드 연결하기

1. **Remote** 탭에서 **+ New Remote**를 클릭합니다.
2. **Provider** 탭에서 **Dropbox**를 선택합니다. `OfficeDropbox` 같은 리모트 이름을 입력합니다. 개인 계정이나 일반 계정에는 옵션이 필요 없습니다.
3. **Save** 단계로 가서 **Save**를 클릭합니다. 브라우저 창이 열리면 Dropbox에 로그인하고 접근을 허용합니다.
4. 대상도 똑같이 추가합니다: **Google Drive**(이름 `OfficeGDrive`) 또는 **Microsoft OneDrive**.

이제 **Remote Manager**에 두 리모트가 보이고, 각각 Explorer 창에서 열립니다. Dropbox for Business를 사용한다면 [Auto Login 가이드](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)에 나온 대로 **Options** 탭의 **Advanced Options**에서 `dropbox_business`를 `true`로 설정하세요.

## 2단계 — Dropbox에서 보관 폴더로 Copy 작업 하나 만들기

**Sync**가 아니라 **Copy**를 사용하세요. Copy는 대상에 파일을 추가하고 업데이트하기만 합니다. 전환 기간에는 이것이 중요합니다. 누군가 전환 전날 밤 Dropbox를 정리하면 Sync는 그 삭제를 보관 폴더에 그대로 반영합니다.

1. 왼쪽 창에서 `OfficeDropbox`를, 오른쪽 창에서 `OfficeGDrive:Dropbox-Archive`를 엽니다.
2. **Home** 탭에서 **Copy**를 클릭합니다. 작업 대화상자가 두 폴더가 채워진 상태로 **Configure Storage**에서 열립니다.
3. 소스(Dropbox 루트 또는 옮기려는 팀 폴더)와 대상을 확인합니다.
4. 영문자, 숫자, `-`, `_`만 사용해 **Job Name**을 입력합니다. 예: `dropbox-exit`.
5. **Next**를 클릭합니다. 첫 실행에서는 **Advanced Settings**의 기본값을 그대로 둡니다. **Next**로 **Filtering Settings**를 지나 **Save to Jobs**를 클릭합니다.

이제 **Job Manager**에 `dropbox-exit`가 보입니다. [동기화 작업 만들기 가이드](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)에서 이 페이지들의 모든 항목을 설명합니다.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Windows용 RcloneView 작업 대화상자의 Configure Storage 단계. 소스는 Google Drive, 대상은 alias 리모트이며 방향 설정과 경고가 표시됨" class="img-large img-center" />

*데모 리모트 화면입니다. 여러분의 Copy 작업도 같은 Configure Storage 페이지를 사용하며, 왼쪽에 Dropbox, 오른쪽에 보관 폴더가 들어갑니다.*

## 3단계 — Dry run으로 미리 본 다음 실행하기

1. **Job Manager**에서 `dropbox-exit`를 선택하고 **Dry run**을 클릭합니다.
2. 미리 보기를 읽습니다: 복사될 파일 목록입니다. Copy 작업은 삭제할 항목을 표시하지 않습니다. 전체 파일 목록을 보려면 **See details**를 클릭합니다.
3. 문제가 없으면 미리 보기에서 **Run**을 클릭합니다. 미리 본 작업이 그대로 실행됩니다.

이제 **Transfer** 탭에서 진행률, 파일 수, 크기와 함께 작업이 보입니다. Google Drive로 복사하는 중에 **Google Drive daily upload limit reached**로 작업이 멈추면, Google의 일일 업로드 한도(약 750 GB)에 도달한 것입니다. 다음 날 작업을 다시 실행하세요. 이미 복사된 파일은 건너뜁니다.

## 4단계 — Job History에서 결과 읽기

1. **Job Manager**에서 작업 옆의 **History** 아이콘을 클릭합니다.
2. 최근 실행을 확인합니다: **Status**가 **Completed**이고 **Files**와 **Total Size**가 채워져 있어야 합니다.
3. 실행 세부 정보를 엽니다. **Changed Items**에 파일마다 동작이 표시됩니다. **Failed**로 표시된 행이 있는지 확인합니다.

**Completed** 상태는 작업이 끝났다는 뜻이지, 필요한 모든 폴더가 보관 폴더에 있다는 뜻은 아닙니다. 다음 단계에서 그것을 확인합니다.

## 5단계 — Dropbox와 보관 폴더 비교하기

Folder Compare는 무료이며, 작업 자체의 보고를 믿는 대신 결과를 바깥에서 확인합니다.

1. 왼쪽에 `OfficeDropbox`, 오른쪽에 `OfficeGDrive:Dropbox-Archive`를 복사한 것과 같은 수준에서 엽니다.
2. **Home** 탭에서 **Compare**를 클릭합니다.
3. **Comparison Completed** 요약이 나올 때까지 기다립니다. **Left Only**, **Right Only**, **Different**, **Identical** 파일 수가 표시됩니다.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="RcloneView Comparison Completed 요약: Left Only 10, Right Only 0, Different 0, Identical 27" class="img-large img-center" />

이렇게 읽으세요:

- **Left Only** = 아직 Dropbox에만 있는 파일. 이 숫자가 0이 되어야 합니다.
- **Different** = 양쪽에 있지만 크기가 다른 파일.
- **Right Only** = 보관 폴더에만 있는 파일. 직접 파일을 추가했다면 정상입니다.

비교는 이름과 크기를 확인합니다. rclone의 [개요 표](https://rclone.org/overview/)(2026년 12월 기준)에 따르면 Dropbox와 Google Drive(또는 OneDrive)는 서로 다른 해시 형식을 저장하므로, 둘 사이의 해시 비교는 맞춰 볼 대상이 없습니다.

위 예시에서는 오른쪽에 아직 10개 파일이 없습니다.

## 6단계 — 빠진 파일을 채우고 다시 비교하기

1. Compare 화면에서 **Show left-only files**와 **Show different files**를 클릭해 이미 일치하는 항목을 모두 숨깁니다.
2. 파일을 선택하고(Ctrl+Click 또는 Shift+Click) **Copy →**를 클릭해 보관 폴더로 복사합니다. 복사된 파일은 같음으로 표시됩니다.
3. **Compare**를 다시 실행합니다.

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="Music 파일 세 개와 summer_010부터 summer_012까지의 파일이 초록색 화살표로 Left Only 표시되고 나머지는 동일한 RcloneView Compare 화면" class="img-large img-center" />

이제 **Left Only 0**과 **Different 0**이 보입니다. 빠진 파일이 많다면 하나씩 고르는 것보다 `dropbox-exit` 작업을 다시 실행하는 편이 빠릅니다. 이 화면의 모든 버튼은 [폴더 내용 비교](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)를 참고하세요.

<RvCta title="희망이 아니라 증거를 갖고 Dropbox를 떠나세요" subtitle="RcloneView는 작업 하나로 Dropbox를 Google Drive나 OneDrive에 복사한 뒤 양쪽을 비교하므로, 해지하기 전에 0을 직접 확인할 수 있습니다." bullets={["Dry Run 미리 보기가 있는 Copy 작업, 무료", "Folder Compare로 빠진 파일 수 확인, 무료", "비교에서 폴더 제외 (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 제대로 됐는지 확인하기

해지하기 전에 화면에서 세 가지를 확인하세요:

1. **Job History**: `dropbox-exit`의 마지막 실행이 **Completed**이고 **Changed Items**에 **Failed** 행이 없습니다.
2. **Compare 요약**: 옮긴 폴더에 대해 **Left Only 0**과 **Different 0**.
3. **표본 확인**: Explorer 창에서 보관 폴더의 파일 몇 개, 특히 최근 파일과 큰 파일을 열어 봅니다.

팀이 Dropbox에 저장을 멈춘 뒤, 전환 당일에 작업과 비교를 마지막으로 한 번 더 실행하세요. 이후 실행은 새 파일과 변경된 파일만 복사하므로 마지막 실행은 짧습니다.

## 더 나아가기

일부 폴더는 일부러 남겨 둡니다: 오래된 개인 폴더, 임시 작업 공간 등. 이런 폴더는 매번 **Left Only**로 표시됩니다. Compare & Filter(PLUS — 14일 무료 체험에 포함)를 사용하면 이런 폴더를 제외해 요약에 옮기려던 항목만 집계되게 할 수 있습니다:

1. Compare 화면에서 **Filter** 아이콘을 클릭합니다.
2. `Old-Scratch/` 같은 폴더 규칙을 입력하고 **Add**를 클릭합니다. **Others** 범주에 나타납니다.
3. 체크하고 **OK**를 클릭한 뒤 비교를 다시 실행합니다.

전환에 몇 주가 걸린다면 Job Scheduling(PLUS)으로 `dropbox-exit`를 매일 밤 다시 실행해 전환일까지 보관 폴더를 최신 상태로 유지할 수 있습니다: 작업을 편집해 **Scheduling** 단계로 가서 **Simple**과 **Every day**를 선택하고, **Simulate**를 클릭해 시간을 확인합니다. 예약된 작업이 시작되려면 RcloneView가 실행 중이어야 합니다.

## 실패할 때

| 증상 | 원인 | 해결 |
|---|---|---|
| 로그에 `too_many_requests` 알림이 나오고 작업이 느림 | Dropbox가 한꺼번에 너무 많은 요청이나 쓰기 작업을 거부하고, rclone은 계속하기 전에 15초 또는 때때로 300초를 기다림 ([rclone Dropbox 문서](https://rclone.org/dropbox/)) | **Advanced Settings**에서 **Number of file transfers**를 낮추고 다시 실행합니다. [Dropbox 속도 제한 오류 해결](https://rcloneview.com/support/blog/fix-dropbox-rate-limit-api-errors-rcloneview) 참고 |
| Dropbox Paper 문서가 **Different**로 표시되거나 `.html` / `.md`로 도착함 | Paper 문서는 rclone이 다른 형식으로 내보냄(`--dropbox-export-formats`, 기본값 `html,md`) | 정상입니다. 내보낸 파일을 열어 내용이 있는지 확인합니다 |
| 다른 사람이 공유한 파일이 없음 | 하나씩 공유받은 파일은 내 폴더에 없으며, rclone은 읽기 전용 `shared_files` 모드에서만 접근함 | 소유자에게 파일을 요청하거나, 복사 전에 공유 폴더를 내 Dropbox에 추가합니다 |
| **Google Drive daily upload limit reached** | 대상 쪽 Google의 일일 업로드 한도 | 다음 날 작업을 다시 실행합니다. 복사된 파일은 건너뜁니다 |
| 작업이 **Errored** | 일부 파일 실패(네트워크, 복사 중 이름 변경) | **Changed Items**를 열고, 작업을 다시 실행한 뒤 다시 비교합니다 |

## FAQ

**Dropbox 데스크톱 앱을 설치해야 하나요?** 아니요. RcloneView는 브라우저로 Dropbox에 로그인해 클라우드에서 직접 파일을 읽으므로, 먼저 하드 드라이브에 동기화할 필요가 없습니다.

**외장 드라이브에도 사본을 둘 수 있나요?** 네. **Configure Storage** 페이지의 **Add Destination**으로 Copy 작업에 두 번째 대상을 추가할 수 있습니다(무료). 각 대상을 Dropbox와 따로 비교하세요.

## 무료 기능과 PLUS가 필요한 기능

- Dropbox, Google Drive, OneDrive 리모트: 무료.
- Copy 작업, Dry Run, Job History: 무료.
- Folder Compare와 비교 화면에서 빠진 파일 복사: 무료.
- Compare & Filter(비교에서 폴더 제외): PLUS.
- Job Scheduling(전환일까지 매일 밤 재실행): PLUS.

PLUS 기능은 14일 무료 체험에 포함되어 있습니다. [가격](https://rcloneview.com/src/pricing.html)을 확인하세요.

## 다음 단계

비교 결과가 0이 되면 팀에 새 폴더를 안내하고, 한동안 보관 폴더를 읽기 전용으로 두세요. 독립된 두 번째 사본도 원한다면 [클라우드 파일 무결성 확인](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)에서 같은 방식으로 비교하는 방법을 설명합니다.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [rclone: Dropbox 백엔드](https://rclone.org/dropbox/) · [rclone: 클라우드 스토리지 시스템 개요](https://rclone.org/overview/)

---

**관련 가이드:**

- [폴더 내용 비교](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [동기화 작업 만들기](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Dropbox 속도 제한 및 API 오류 해결](https://rcloneview.com/support/blog/fix-dropbox-rate-limit-api-errors-rcloneview)
- [클라우드 파일 무결성 확인](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)
- [Dropbox Business를 Google Workspace로 마이그레이션](https://rcloneview.com/support/blog/migrate-dropbox-business-to-google-workspace-rcloneview)

<CloudSupportGrid />
