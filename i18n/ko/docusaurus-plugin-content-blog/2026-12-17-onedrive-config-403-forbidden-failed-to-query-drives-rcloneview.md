---
slug: onedrive-config-403-forbidden-failed-to-query-drives-rcloneview
title: "계정을 추가할 때 OneDrive \"403 Forbidden\" / \"Failed to query available drives\" — 빠진 드라이브 ID 해결하기"
authors:
  - jay
description: "RcloneView나 rclone에서 개인 OneDrive 계정을 추가할 때 나오는 \"403 Forbidden\" / \"Failed to query available drives\" 해결: drive_id와 drive_type을 추가하세요."
keywords:
  - '계정을 추가할 때 OneDrive "403 Forbidden" / "Failed to query available drives"'
  - rclone onedrive Failed to query available drives 403
  - rclone config onedrive 403 Forbidden 개인 계정
  - OneDrive me/drives accessDenied rclone
  - rclone onedrive drive_id drive_type personal
  - Graph Explorer로 OneDrive 드라이브 ID 찾기
  - OneDrive Database Is Read Only serviceReadOnly rclone
  - RcloneView OneDrive 리모트 추가 오류
  - RcloneView 내장 rclone 업데이트
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - rclone
  - microsoft-365
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 계정을 추가할 때 OneDrive "403 Forbidden" / "Failed to query available drives" — 빠진 드라이브 ID 해결하기

:::tip[빠른 답변]

- 로그인은 성공했고, 그다음 단계가 실패한 것입니다. rclone이 Microsoft에 드라이브 목록을 요청하는데, 일부 개인 계정에서 Microsoft가 403을 반환해 리모트에 `drive_id`가 저장되지 않습니다.
- 해결: Microsoft Graph Explorer에서 드라이브 ID를 한 번 조회하고, 리모트에 두 줄(`drive_id`, `drive_type = personal`)을 추가합니다. 약 10분이면 되고 rclone 프롬프트는 필요 없습니다. 내장 rclone 업데이트는 두 번째로 시도해 볼 방법입니다.
- 리모트 추가·편집, 탐색, 수동 Copy 작업은 무료입니다. 이후 백업을 예약하는 것은 Job Scheduling(PLUS)입니다.

:::

개인 파일은 OneDrive에, 나머지는 회사 계정에 두고 있고, 둘을 한 창에 띄워 다운로드 없이 파일을 옮기고 싶습니다. 개인 OneDrive를 추가하면 Microsoft 로그인 페이지는 완료되었다고 하는데, 리모트 설정이 `Failed to query available drives: HTTP error 403 (403 Forbidden)`에서 멈춥니다. 파일도 비밀번호도 문제없습니다. API 호출 하나가 거부되고 있을 뿐이며, 우회할 수 있습니다.

<!-- truncate -->

## "Failed to query available drives"의 의미

OneDrive 리모트를 추가하면 rclone은 두 단계를 실행합니다. 먼저 브라우저에서 Microsoft OAuth 로그인을 열고 받은 토큰을 저장합니다. 그다음 Microsoft Graph를 호출해 계정이 접근할 수 있는 드라이브 목록(`/me/drives`)을 가져와 올바른 `drive_id`와 `drive_type`을 리모트에 저장합니다. 403은 이 두 번째 호출에서 나옵니다.

2026년 8월 rclone 포럼에서 여러 사용자가 OneDrive **personal** 리모트를 만들 때 [이 오류를 보고했고](https://forum.rclone.org/t/onedrive-config-403-forbidden/54161), OneDrive for Business 리모트는 계속 작동했습니다. 다른 사용자는 본문이 `"message":"Database Is Read Only"`, `"code":"serviceReadOnly"`인 [같은 403을 보고했으며](https://forum.rclone.org/t/onedrive-wizard-fails-to-fetch-me-drives-for-some-accounts/54170), Graph Explorer에서 `/me/drives`는 실패하지만 `/me/drive`(자신의 드라이브)는 작동한다는 것을 확인했습니다. rclone 메인테이너는 Microsoft 쪽에서 무언가 바뀐 것 같다고 썼습니다. 해당 스레드에서 rclone의 OneDrive 설정 변경이 병합되었습니다.

같은 스레드의 한 사용자는 실패한 설정이 유효한 토큰을 가진 리모트를 남겼고, `drive_id`와 `drive_type = personal`을 직접 추가하자 작동했다고 보고했습니다. 아래의 해결 방법이 바로 그것입니다.

전체 메시지는 보통 다음과 같습니다.

```
Failed to query available drives: HTTP error 403 (403 Forbidden) returned body: "{"error":{"code":"accessDenied","message":"Access denied", ...}}"
```

## 원인과 해결

| 원인 | 확인 방법 | 해결 |
|---|---|---|
| Microsoft가 개인 계정의 드라이브 목록(`/me/drives`)을 거부 | 브라우저 로그인 성공 직후 오류가 나타나고, onedrive.com에서는 계정이 정상적으로 열림 | 리모트에 `drive_id`와 `drive_type` 추가(2–4단계) |
| 같은 거부가 `Database Is Read Only` / `serviceReadOnly`로 보고됨 | 403 본문에 `serviceReadOnly`가 포함됨 | 같은 해결: `/me/drive`의 드라이브 ID가 작동함 |
| 설정이 아무것도 저장하기 전에 멈춤 | Remote Manager에 입력한 리모트 이름의 카드가 없음 | 내장 rclone을 업데이트하고 리모트를 다시 추가(5단계) |
| 자신의 클라이언트 ID가 도움이 될 거라 기대함 | **Show advanced options**에서 `client_id`를 입력했는데도 403 발생 | 한 포럼 사용자가 자신의 클라이언트 ID로도 같은 403을 보고했습니다. 드라이브 ID 해결 방법을 사용하세요 |

## 단계별 해결

### 1단계 — 리모트를 추가하고 실패 지점 확인

1. RcloneView에서 **Remote** 탭을 열고 **+ New Remote**를 클릭한 다음 **Microsoft OneDrive**를 선택합니다([Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) 참고).
2. **Remote name**을 입력합니다. 예: `Personal OneDrive`. 고급 필드는 비워 둡니다.

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-01.png" alt="리모트 이름 필드, Launch CLI Terminal, Show advanced options, Cancel 및 Add Remote 버튼이 있는 Add Microsoft OneDrive 양식" class="img-large img-center" />

3. **Add Remote**를 클릭하고 브라우저에서 Microsoft 계정으로 로그인합니다.

이제 브라우저에 로그인 완료가 표시된 뒤 403 메시지가 보일 것입니다. 브라우저 자체에 오류가 표시된다면 이 글은 해당되지 않습니다. FAQ를 참고하세요.

### 2단계 — 리모트가 저장되었는지 확인

1. **Remote** 탭을 열고 **Remote Manager**를 클릭합니다.
2. 입력한 이름의 카드를 찾습니다.
3. 선택 사항으로, 창 하단의 **Terminal** 탭에서 확인합니다.

```
rclone listremotes
rclone config show "Personal OneDrive"
```

이제 `type = onedrive`와 `token` 줄은 있지만 `drive_id`가 없는 리모트가 보일 것입니다. 리모트가 없다면 5단계로 가세요.

### 3단계 — Graph Explorer에서 드라이브 ID 조회

1. Microsoft [Graph Explorer](https://developer.microsoft.com/en-us/graph/graph-explorer)를 열고 같은 개인 Microsoft 계정으로 로그인합니다.
2. 요청을 `GET`으로, URL을 다음으로 설정합니다.

```
https://graph.microsoft.com/v1.0/me/drive
```

3. **Run query**를 클릭합니다. Graph Explorer가 파일 읽기 권한을 요청하면 동의하고 다시 실행합니다.
4. 응답에서 `id` 값을 복사하고 `driveType` 값을 메모합니다. 2026년 12월 기준, Microsoft의 [Get Drive](https://learn.microsoft.com/en-us/graph/api/drive-get?view=graph-rest-1.0) 레퍼런스는 `/me/drive`를 로그인한 사용자의 OneDrive를 반환하는 호출로 문서화하고 있습니다.

이제 `"id": "a1b2c3d4e5f6a7b8"`, `"driveType": "personal"` 같은 값을 얻었을 것입니다.

### 4단계 — 리모트에 drive_id와 drive_type 추가

`drive_id`와 `drive_type`은 rclone OneDrive 옵션입니다([rclone 문서](https://rclone.org/onedrive/): `drive_type`은 `personal`, `business` 또는 `documentLibrary`). 포럼 사용자들은 이를 `rclone.conf`에 직접 추가했습니다.

1. **Remote Manager**에서 툴팁이 "Back up or restore remotes"인 메뉴를 열고 **Where are my remotes saved?**를 선택합니다. `rclone.conf` 경로가 표시되고 복사할 수 있습니다.
2. 편집하는 동안 파일에 아무것도 기록되지 않도록 RcloneView를 종료합니다.
3. 텍스트 편집기(일반 텍스트 모드의 TextEdit, 메모장 또는 코드 편집기)로 `rclone.conf`를 열고 리모트 섹션을 찾습니다. 그 아래에 두 줄을 추가합니다.

```
[Personal OneDrive]
type = onedrive
token = {...leave as it is...}
drive_id = a1b2c3d4e5f6a7b8
drive_type = personal
```

4. 파일을 저장하고 RcloneView를 다시 시작합니다.

이제 리모트가 Explorer 창에서 OneDrive 폴더와 함께 열리고, 경로 표시줄(breadcrumb)에 드라이브의 여유 공간이 표시됩니다.

### 5단계 — 경로 B: 내장 rclone을 업데이트하고 리모트를 다시 추가

리모트가 저장되지 않았거나 파일을 편집하고 싶지 않을 때 사용합니다.

1. 창 하단 푸터에서 rclone 버전을 확인합니다.
2. **Settings** 탭에서 **Rclone Connections**를 클릭하고 **Embedded Rclone** 옆의 **Self Update**를 클릭합니다([RcloneView에서 Rclone Connections 관리](https://rcloneview.com/support/howto/rcloneview-basic/connection-manager) 참고). **Update Embedded Rclone** 대화 상자에 **Latest stable version**과 **Latest beta version**이 표시됩니다. **Install Stable \{version\}**을 클릭합니다.
3. 1단계를 반복합니다.

이제 설정이 정상적으로 끝나거나, 같은 403이 다시 나타납니다. 새 rclone이 계정에 따라 결과를 바꿀 수도, 바꾸지 못할 수도 있으므로 보장된 해결책이 아니라 시도해 볼 한 가지 방법으로 생각하세요. 여전히 403이 나오면 3단계와 4단계를 사용하세요. Linux에서는 RcloneView가 번들 rclone을 업데이트할 수 없고, 사용자가 소유한 rclone 바이너리만 업데이트할 수 있습니다.

## 해결되었는지 확인

1. OneDrive 리모트의 폴더 몇 개를 탐색합니다. 파일이 많은 폴더도 포함하세요.
2. 두 번째 창에서 회사 리모트를 엽니다. **Home** 탭에서 **Copy**를 클릭하고, 회사 계정의 테스트 폴더를 소스로, 개인 OneDrive의 폴더를 대상으로 선택한 뒤 **Dry run**을 실행합니다. 미리보기에 복사될 항목이 표시되면 **Run**을 클릭합니다.
3. **Transfer** 탭을 지켜봅니다. 작업이 끝나면 **Completed at** 열에 종료 시각이 표시됩니다.

<RvCta title="리모트를 한 번 고치고, 계정 간에 복사하세요" subtitle="RcloneView는 개인 OneDrive와 회사 OneDrive를 나란히 두고 PC에 먼저 다운로드하지 않고 둘 사이에 복사합니다." bullets={["rclone CLI와 같은 rclone.conf", "모든 복사 전 Dry run 미리보기", "Job Scheduling(PLUS)으로 매일 밤 실행"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 다음에 다시 겪지 않으려면

- **작동하는 리모트의 사본을 보관하세요.** Remote Import & Export(PLUS — 14일 무료 체험판에 포함, 이 기능에는 자체 7일 체험판도 있음)의 **Export remotes to a file…**로 내보냅니다. 파일을 공유할 계획일 때만 **Leave out passwords and tokens**를 켜세요. 나중에 다른 PC에 리모트를 추가할 때는 설정을 다시 실행하는 대신 파일을 가져오면 됩니다.
- **복사 전에 미리보기.** Dry run은 무료입니다. 작업의 소스나 대상을 바꿀 때마다 사용하세요.
- **예약하기.** Job Scheduling(PLUS)은 작업 대화 상자의 **Scheduling** 단계에서 복사를 매일 실행합니다. [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)을 참고하세요.

## 여전히 해결되지 않나요?

로그 수집: **Settings** > **Embedded Rclone** > **Enable rclone Logging**을 켜고 **Log level**을 `DEBUG`로 설정한 뒤 **Restart Embedded Rclone**을 클릭하고, 리모트를 다시 추가한 다음 **Open log folder**로 파일을 찾습니다. [RcloneView 포럼](https://forum.rcloneview.com)에 올리기 전에 토큰과 ID를 지우세요.

## FAQ

**OneDrive for Business에서도 생기는 문제인가요?** 포럼 테스터들은 개인 리모트가 실패하는 동안 Business 리모트는 만들 수 있었습니다. Business 계정에는 고유한 오류가 있습니다. 관련 가이드의 "Need admin approval" 글을 참고하세요.

**rclone.conf를 편집하면 파일에 영향이 있나요?** 아니요. 이 파일은 연결 정보만 저장합니다. OneDrive 콘텐츠는 건드리지 않습니다.

**브라우저에 오류가 표시되고 로그인 완료가 나오지 않습니다.** 그렇다면 드라이브 조회가 아니라 토큰 단계가 실패한 것입니다. 계정을 확인한 다음 [invalid_grant 가이드](https://rcloneview.com/support/blog/onedrive-invalid-grant-aadsts-token-revoked-fix-rcloneview)를 보세요.

## 무료 기능과 PLUS가 필요한 기능

- New Remote, Remote Manager, **Where are my remotes saved?**, Terminal: 무료.
- 수동으로 실행하는 Copy 및 Sync 작업, Dry run, Job History: 무료.
- Job Scheduling: PLUS.
- Remote Import & Export: PLUS(FREE에서 7일 체험판).
- PLUS 기능은 14일 무료 체험판에 포함됩니다. [가격](https://rcloneview.com/src/pricing.html)을 참고하세요.

## 다음 단계

두 계정을 모두 연결했다면 둘 사이에 파일을 옮기세요. [퇴사하나요? 회사 OneDrive 파일을 개인 OneDrive로 복사하기](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview)에서 작업 과정을 안내합니다.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [rclone 포럼: OneDrive config 403 Forbidden](https://forum.rclone.org/t/onedrive-config-403-forbidden/54161) · [rclone 포럼: OneDrive wizard fails to fetch me/drives](https://forum.rclone.org/t/onedrive-wizard-fails-to-fetch-me-drives-for-some-accounts/54170) · [rclone OneDrive 문서](https://rclone.org/onedrive/) · [Microsoft Graph: Get Drive](https://learn.microsoft.com/en-us/graph/api/drive-get?view=graph-rest-1.0)

---

**관련 가이드:**

- [RcloneView에서 리모트 스토리지 추가 및 관리](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [퇴사하나요? 회사 OneDrive 파일을 개인 OneDrive로 복사하기](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview)
- [OneDrive for Business 연결 시 "Need admin approval" — 관리자 동의 또는 자체 앱으로 해결](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)
- [rclone 리모트를 새 PC로 옮기기: 리모트 가져오기 / 내보내기](https://rcloneview.com/support/blog/move-rclone-remotes-to-a-new-pc-import-export-rcloneview)

<CloudSupportGrid />
