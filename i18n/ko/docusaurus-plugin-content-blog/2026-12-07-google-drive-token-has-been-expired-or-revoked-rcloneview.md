---
slug: google-drive-token-has-been-expired-or-revoked-rcloneview
title: "Google Drive \"Token has been expired or revoked\" — 토큰이 7일 만에 만료되는 이유와 해결법"
authors:
  - morgan
description: "rclone과 RcloneView에서 Google Drive \"Token has been expired or revoked\" 오류를 해결하세요. Testing 상태의 OAuth 앱이 7일 만에 만료되는 이유와, 앱을 게시하고 다시 로그인하는 방법을 설명합니다."
keywords:
  - 'Google Drive "Token has been expired or revoked" - 토큰이 7일 만에 만료되는 이유와 해결법'
  - '"Token has been expired or revoked" rclone'
  - rclone Google Drive 토큰 7일마다 만료
  - rclone invalid_grant Google Drive
  - Google OAuth 앱 Testing 게시 상태
  - rclone용 Google Cloud OAuth 앱 게시
  - rclone config reconnect Google Drive
  - rclone 자체 client ID 토큰 만료
  - RcloneView Google Drive 리모트 다시 로그인
  - rclone Google Drive refresh token 취소됨
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - rclone
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google Drive "Token has been expired or revoked" — 토큰이 7일 만에 만료되는 이유와 해결법

:::tip[빠른 답변]

- 자신의 Google Drive client ID를 만들고 OAuth 앱을 **Testing** 상태로 두었다면, Google은 7일 후에 로그인을 만료시킵니다. Google Cloud 콘솔에서 앱을 게시한 다음 리모트에 다시 로그인하세요.
- 다섯 단계: 리모트 확인, 게시 상태 확인, 게시(또는 매주 다시 로그인 감수), 그리고 **Edit Remote**에서 다시 로그인. 터미널은 필요 없습니다.
- 다시 로그인, client ID 안내, 자체 SMTP 서버를 통한 이메일 알림은 무료입니다. 예약 작업(PLUS)과 RcloneView Email Relay(PLUS)는 14일 무료 체험에 포함됩니다.

:::

권장대로 rclone용 Google Drive client ID를 직접 만들었고 모든 것이 잘 작동했습니다. 그런데 일주일 뒤 야간 복사가 실패하고, `rclone lsd`가 오류를 내며, 로그에는 `Token has been expired or revoked`가 찍혀 있습니다. 아무것도 바꾸지 않았는데 토큰이 왜 죽었을까요? 그리고 매주 월요일마다 반복되는 것을 어떻게 막을 수 있을까요?

<!-- truncate -->

## "Token has been expired or revoked"의 의미

rclone은 OAuth로 Google Drive에 로그인합니다. Google은 수명이 짧은 access token과 수명이 긴 refresh token을 발급하고, rclone은 조용히 refresh token을 새 access token으로 교환합니다. 이 오류는 그 refresh token이 더 이상 유효하지 않을 때 Google이 돌려주는 응답입니다. rclone 혼자서는 고칠 수 없으며, 리모트가 브라우저에서 다시 로그인해야 합니다.

7일 주기에는 잘 문서화된 원인이 하나 있습니다. Google의 OAuth 문서에 따르면 "외부 사용자 유형으로 OAuth 동의 화면이 구성되고 게시 상태가 'Testing'인" 프로젝트는 "7일 후 만료되는 refresh token을 발급받습니다"([Google Identity: refresh token expiration](https://developers.google.com/identity/protocols/oauth2#expiration), 2026년 12월 기준). rclone의 Drive 문서도 분명하게 말합니다. Testing 상태에서는 "모든 권한 부여가 일주일 후 만료됩니다"([rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id)).

RcloneView에서는 Job History에서 상태가 **Errored**로 끝나는 작업과 **Log** 탭의 Google 메시지로 나타납니다. 같은 리모트는 탐색기에서도 더 이상 로드되지 않습니다.

## 원인과 해결

| 원인 | 확인 방법 | 해결 |
|---|---|---|
| 자체 client ID의 OAuth 앱이 **External**이고 아직 **Testing** 상태 | Google Cloud 콘솔 → **Audience**에서 **Publishing status**가 Testing으로 표시되고, 마지막 로그인 후 약 일주일 뒤 실패함 | 앱을 게시(3단계)한 다음 다시 로그인(5단계) |
| Google 계정에서 앱의 액세스 권한을 제거함 | 앱이 Google 계정의 액세스 권한이 있는 타사 앱 목록에 더 이상 없음 | 다시 로그인(5단계) |
| 리모트를 6개월 동안 사용하지 않음 | Job History에 몇 달간 성공한 실행이 없음 | 다시 로그인(5단계) |
| 한 client ID에서 한 Google 계정으로 100회 넘게 로그인함 | 같은 계정으로 여러 PC나 리모트에서 로그인했음. Google은 경고 없이 가장 오래된 토큰을 폐기함 | 실패한 컴퓨터에서 다시 로그인하고, 새 리모트를 만드는 대신 하나의 리모트를 재사용 |
| Google Workspace 관리자가 액세스를 제한함 | 브라우저 로그인이 `admin_policy_enforced`로 멈춤 | 관리자에게 앱 허용을 요청. 사용자 쪽에서는 이를 우회할 수 없음 |

6개월 규칙과 100개 토큰 규칙은 같은 [Google 페이지](https://developers.google.com/identity/protocols/oauth2#expiration)에서 나온 것이며, 관리자 사례는 rclone 포럼 스레드 [GDrive: Token has been expired or revoked](https://forum.rclone.org/t/gdrive-token-has-been-expired-or-revoked/26080)에 보고되어 있습니다.

## 단계별 해결

### 1단계 — 리모트가 사용하는 client ID 확인

1. **Remote** 탭에서 **Remote Manager**를 클릭합니다.
2. Google Drive 리모트 카드의 **Edit**를 클릭합니다(또는 해당 리모트를 표시하는 탐색기 창의 **gear icon**을 클릭). [Edit Remote Settings](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager#edit-remote-settings)를 참고하세요.
3. **Show advanced options**를 클릭하고 **client_id**를 확인합니다.

이제 두 가지 중 하나가 보입니다. rclone의 공용 client ID가 느리거나 403을 반환할 수 있다는 안내와 **How to create your own client ID** 링크가 보이면 `client_id`가 비어 있는 것입니다. 이 경우 7일 Testing 규칙은 원인이 아닙니다. 표의 다른 행을 확인한 다음 5단계로 가세요. `client_id`에 `.apps.googleusercontent.com`으로 끝나는 값이 있으면 2단계로 진행합니다.

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="Windows 다크 모드의 RcloneView Add Google Drive 대화 상자. rclone 공용 client ID에 대한 안내, How to create your own client ID 링크, 리모트 이름 Team Drive가 보임" class="img-large img-center" />

같은 안내가 **Add Google Drive**(위)와 **Edit Remote**에서 `client_id`가 비어 있을 때마다 나타납니다.

### 2단계 — Google Cloud에서 게시 상태 확인

1. [Google Cloud 콘솔](https://console.cloud.google.com/)을 열고 client ID가 있는 프로젝트를 선택합니다.
2. 왼쪽 패널에서 **Audience**를 클릭합니다.

이제 **Publishing status**가 보입니다. **Test users**에 자신의 계정이 있고 **Testing**으로 표시되면 7일 만료가 확인된 것입니다. 사용자 유형이 **Internal**(Google Workspace)이면 게시 상태가 없으며 이 원인은 해당하지 않습니다.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-audience-add-test-users.png" alt="Publishing status가 Testing이고 Publish app 버튼이 회색으로 비활성화되어 있으며, 테스트 사용자 한 명이 있는 Add users 패널이 보이는 Google Cloud Audience 페이지" class="img-large img-center" />

### 3단계 — 경로 A: 앱 게시

1. **Audience** 페이지에서 **Publish app**을 클릭하고 확인합니다.
2. **Publish app**이 회색으로 비활성화되어 있으면("To publish your app, you must complete your configuration on the Branding page") **Branding**을 열고 애플리케이션 홈페이지, 개인정보처리방침 링크, 승인된 도메인을 입력하고 저장한 뒤 **Audience**로 돌아갑니다.

이제 **Publishing status**가 In production으로 보입니다. 사용자 100명 미만의 개인 용도라면 Google 앱 인증은 보통 필요하지 않으며, 로그인할 때 "unverified app" 경고가 표시되는데 이를 수락하면 됩니다([rclone의 Drive 문서](https://rclone.org/drive/#making-your-own-client-id)). 지금 가진 토큰은 Testing 상태에서 발급되었으므로, 5단계에서 다시 로그인해 7일 제한이 없는 토큰을 받으세요.

### 4단계 — 경로 B: Testing 유지 후 매주 로그인

Branding 페이지를 채울 수 없다면 앱을 **Testing**으로 두고 약 일주일에 한 번 5단계를 반복하세요. rclone 포럼에서 Branding 검사 때문에 게시가 막혔을 때, 한 사용자는 **Test users**에 자신의 계정을 넣은 채 Testing을 유지하라고 조언했습니다([포럼 스레드](https://forum.rclone.org/t/token-creation-replacement-failing-google-drive/54279)).

이제 일정이 정해졌습니다: 경로 A는 한 번, 경로 B는 매주.

### 5단계 — 리모트에 다시 로그인

1. Google Drive 리모트의 **Edit Remote**를 다시 엽니다(1단계).
2. **Save**를 클릭합니다. 브라우저에서 Google 로그인 페이지가 열립니다.
3. Drive를 소유한 Google 계정으로 로그인합니다. **External**을 선택했다면 이 계정이 **Test users**에 있어야 합니다.
4. Google이 "unverified app" 경고를 표시하면 **Advanced**를 클릭한 다음 **Go to rclone (unsafe)**를 클릭합니다(Google은 여기에 직접 만든 앱 이름을 표시합니다).
5. 브라우저에 rclone의 성공 페이지가 표시되면 탭을 닫고 RcloneView로 돌아갑니다.

이제 탐색기에서 리모트의 폴더가 다시 로드됩니다. 그래도 리모트가 실패하면 같은 client ID와 secret으로 새 Google Drive 리모트를 추가한 다음 **Remote Manager**에서 이전 리모트를 삭제하세요. [자체 client ID 가이드](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)에 설명되어 있습니다.

명령줄이 더 편한가요? **Terminal** 탭은 rclone을 직접 실행하므로, `rclone config reconnect gdrive:`(리모트 이름으로 바꿔서)도 같은 재로그인을 수행합니다([rclone config reconnect](https://rclone.org/commands/rclone_config_reconnect/)).

## 해결되었는지 확인

1. 탐색기 창에서 리모트를 열고 폴더 두세 개를 탐색합니다.
2. 실패했던 작업을 실행합니다. Job History에서 새 실행이 **Completed**로 표시되어야 합니다.
3. 3단계에서 게시했다면 진짜 검증은 다음 주입니다. 다시 로그인하지 않아도 7일이 지나서 작업이 계속 실행되어야 합니다.

<RvCta title="Google Drive를 양식에서 다시 로그인하세요" subtitle="RcloneView는 자체 client ID가 없는 Google Drive 리모트를 표시하고, rclone config 프롬프트 없이 Edit Remote에서 Google 로그인을 다시 실행합니다." bullets={["client_id가 비어 있는 리모트에 안내 표시", "Job History에서 실패한 실행을 Errored로 표시", "이메일 알림이 있는 예약 실행 (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 다음번을 위한 예방

- **앱을 게시하세요**(3단계). 매주 만료되는 원인 자체를 없앱니다.
- **당일에 알림 받기.** 자체 SMTP 서버를 사용하는 이메일 알림은 무료이며 작업이 끝나면 이메일을 보내므로, 실패한 실행을 일주일 뒤가 아니라 받은편지함에서 바로 알 수 있습니다. SMTP 서버가 없나요? RcloneView Email Relay(PLUS — 14일 무료 체험에 포함)가 SMTP 없이 이메일을 보냅니다.
- **예약으로 실행하세요.** Job Scheduling(PLUS)은 매일 밤 백업을 실행하며, 예약 실행의 이메일에는 이 기능이 필요합니다. Remote Control(PLUS)은 대신 Slack, Discord 또는 Telegram에 작업 상태를 게시할 수 있습니다.

공용 client ID를 쓰고 있나요? rclone 개발자는 2026년 11월 26일, Google이 rclone의 내장 client ID를 유지하되 2027년 4월 1일부터 강하게 속도 제한을 걸 것이라고 알렸습니다([rclone 포럼](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)). 자체 client ID를 만들어 게시하면 두 문제를 모두 해결할 수 있습니다.

## 그래도 해결되지 않나요?

로그를 수집해 도움을 요청하세요.

1. Settings → **Embedded Rclone**을 열고 **Enable rclone Logging**을 켭니다.
2. **Log level**을 DEBUG로 설정합니다.
3. **Restart Embedded Rclone**을 클릭합니다.
4. 실패한 작업을 다시 실행합니다.
5. **Open log folder**를 클릭해 파일을 찾고, rcloneview@bdrive.com으로 보내거나 (비밀 정보를 제거한 뒤) [RcloneView 포럼](https://forum.rcloneview.com)에 올리세요.

## FAQ

**토큰이 Crypt 리모트 아래에서 만료되었다면 암호화된 데이터가 사라지나요?** 아니요. Crypt 리모트는 Google Drive 리모트를 감쌉니다. Drive 리모트가 다시 로그인하면 Crypt 보기도 같은 비밀번호로 작동합니다.

**Google 고급 보호(Advanced Protection) 계정에서도 이 해결법이 통하나요?** 아닐 수 있습니다. rclone 포럼의 한 사용자는 고급 보호가 Testing과 프로덕션 모두에서 인증되지 않은 client ID를 `Error 400: policy_enforced`로 차단했다고 보고했습니다([보고](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005)).

## 무료 기능과 PLUS가 필요한 기능

- Edit Remote, 다시 로그인, 공용 client ID 안내: 무료.
- Job History, Log 탭, Terminal 탭: 무료.
- 자체 SMTP 서버를 사용하는 이메일 알림: 무료. RcloneView Email Relay: PLUS.
- Job Scheduling과 Remote Control(Slack, Discord, Telegram): PLUS.

PLUS 기능은 14일 무료 체험에 포함됩니다. [가격](https://rcloneview.com/src/pricing.html)을 참고하세요.

## 다음 단계

아직 자체 client ID를 만들지 않았거나 게시된 앱으로 다시 만들고 싶다면 [자체 Google Drive Client ID 사용하기](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)를 단계별로 따라 하세요.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [Google Identity: Using OAuth 2.0 to Access Google APIs](https://developers.google.com/identity/protocols/oauth2#expiration) · [rclone: Google Drive](https://rclone.org/drive/#making-your-own-client-id) · [rclone 포럼: Google Drive and Google Photos users — action required](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**관련 가이드:**

- [자체 Google Drive Client ID 사용하기](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [RcloneView에서 원격 스토리지 추가 및 관리](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [rclone용 Google Drive client ID 만들기 — 단계별 안내](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)
- [이메일 SMTP 작업 알림 — 동기화 상태를 놓치지 마세요](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
