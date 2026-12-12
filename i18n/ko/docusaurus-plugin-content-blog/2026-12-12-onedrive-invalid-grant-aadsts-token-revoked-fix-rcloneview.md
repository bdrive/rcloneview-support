---
slug: onedrive-invalid-grant-aadsts-token-revoked-fix-rcloneview
title: "OneDrive \"invalid_grant\"(AADSTS50173 / 토큰 해지) — 다시 연결하고 재발 막기"
authors:
  - alex
description: "rclone과 RcloneView에서 OneDrive \"invalid_grant\" AADSTS50173 오류 해결: Microsoft가 토큰을 해지하는 이유, 리모트에 다시 로그인하는 방법, 재발을 막는 방법."
keywords:
  - 'OneDrive "invalid_grant"(AADSTS50173 / 토큰 해지) - 다시 연결하고 재발 막기'
  - AADSTS50173 rclone OneDrive
  - 'rclone OneDrive "invalid_grant: maybe token expired"'
  - OneDrive the provided grant has expired due to it being revoked
  - rclone config reconnect OneDrive
  - OneDrive 비밀번호 변경 후 리프레시 토큰 해지 rclone
  - OneDrive 토큰 90일 후 만료 rclone
  - OneDrive for Business 토큰이 계속 해지됨
  - RcloneView에서 OneDrive 리모트 다시 연결
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - microsoft-365
  - rclone
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# OneDrive "invalid_grant"(AADSTS50173 / 토큰 해지) — 다시 연결하고 재발 막기

:::tip[빠른 답변]

- Microsoft가 리모트의 리프레시 토큰을 해지했습니다. 대부분 비밀번호를 변경했거나 관리자가 세션을 해지했기 때문입니다. OneDrive 리모트에 다시 로그인하세요. rclone은 해지된 토큰을 스스로 갱신할 수 없습니다.
- 네 단계입니다: 오류 확인, 원인 파악, **Edit Remote**에서 다시 로그인, 작업 한 번 더 실행. 터미널이 필요 없습니다.
- 다시 로그인하기, Job History, 자체 SMTP 서버를 통한 이메일 알림은 무료입니다. 예약 실행(PLUS)과 RcloneView Email Relay(PLUS)는 14일 무료 체험에 포함되어 있습니다.

:::

OneDrive for Business 야간 백업이 몇 달 동안 잘 돌았습니다. 그런데 어느 날 아침 작업이 실패해 있고, 리모트가 열리지 않으며, 로그에는 `invalid_grant`와 `AADSTS50173`이 찍혀 있습니다. 고쳐 놓으면 2주 뒤에 또 일어납니다. Microsoft가 무엇을 알려 주는지, 그리고 해결을 어떻게 유지하는지 알아보겠습니다.

<!-- truncate -->

## "invalid_grant"(AADSTS50173)의 의미

rclone은 OAuth로 OneDrive에 로그인합니다. Microsoft는 수명이 짧은 액세스 토큰과 수명이 더 긴 리프레시 토큰을 발급하고, rclone은 백그라운드에서 리프레시 토큰을 새 액세스 토큰으로 교환합니다. `invalid_grant`는 그 리프레시 토큰이 더 이상 받아들여지지 않을 때 Microsoft가 돌려주는 응답입니다. 전체 메시지는 다음과 같습니다:

```
AADSTS50173: The provided grant has expired due to it being revoked, a fresh auth token is needed. The user might have changed or reset their password.
```

Microsoft의 오류 참조 문서에 AADSTS50173의 이 문구가 나와 있습니다([Microsoft Entra error codes](https://learn.microsoft.com/en-us/entra/identity-platform/reference-error-codes), 2026년 12월 기준). 리프레시 토큰 문서는 토큰이 해지되는 경우를 설명합니다. 사용자의 비밀번호 변경, 셀프 서비스 비밀번호 재설정, 관리자의 비밀번호 재설정, 관리자나 사용자가 모든 리프레시 토큰을 해지한 경우입니다([Refresh tokens in the Microsoft identity platform](https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens), 2026년 12월 기준). rclone은 이를 우회할 수 없으며, 리모트가 브라우저에서 다시 로그인해야 합니다.

RcloneView에서는 Job History에 상태가 **Errored**인 작업, **Log** 탭의 Microsoft 메시지, Explorer에서 더 이상 폴더를 보여 주지 않는 리모트로 나타납니다. rclone 자체 출력에서는 흔히 `couldn't fetch token: invalid_grant: maybe token expired? - try refreshing with "rclone config reconnect remote:"`로 나타납니다.

## 원인과 해결

| 원인 | 확인 방법 | 해결 |
|---|---|---|
| Microsoft 비밀번호를 변경하거나 재설정함 | 변경 직후부터 실패가 시작됨. 메시지에 "changed or reset their password"가 있음 | 비밀번호를 바꿀 때마다 다시 로그인(3단계) |
| 관리자가 세션을 해지했거나 비밀번호를 재설정함 | IT에 문의. Microsoft Entra 관리 센터에서 사용자에 대한 **Revoke sessions**에 해당 | 다시 로그인(3단계). 일회성인지 IT에 문의 |
| 리모트를 90일 동안 사용하지 않음 | Job History에 약 3개월 동안 성공한 실행이 없음 | 다시 로그인(3단계). 리모트를 최소 한 달에 한 번 사용 |
| 조직에서 MFA를 새로 요구함 | 메시지에 `AADSTS50076`이 있고 다단계 인증을 언급함 | 다시 로그인(3단계)하고 브라우저에서 MFA를 완료 |
| 직접 등록한 앱에 `offline_access`가 없음 | **client_id**를 설정했고, 로그인할 때마다 약 1시간 뒤 리모트가 실패함 | 앱의 API 권한에 `offline_access`를 추가한 뒤 다시 로그인 |

90일 규칙은 [rclone의 OneDrive 문서](https://rclone.org/onedrive/)("If you don't use rclone for 90 days the refresh token will expire")에 나와 있으며, 같은 문서가 `AADSTS50076` MFA 사례도 설명합니다. `offline_access`를 포함한 자체 앱의 권한 목록도 같은 페이지에 있습니다. Microsoft는 그 이유를 설명합니다. 앱이 리프레시 토큰을 받으려면 `offline_access` 스코프를 요청해야 하며, 액세스 토큰만으로는 약 1시간 동안만 유효합니다([Scopes and permissions in the Microsoft identity platform](https://learn.microsoft.com/en-us/entra/identity-platform/scopes-oidc), 2026년 12월 기준). rclone 포럼에서 한 대학 OneDrive 사용자는 거의 매일 토큰이 해지되었고, rclone 개발자는 AADSTS50173 문구를 짚으며 대학에 토큰 정책을 문의해 보라고 제안했습니다([포럼 스레드](https://forum.rclone.org/t/onedrive-token-keeps-getting-revoked/15479)). 다른 사용자는 직접 등록한 앱에서 1시간마다 실패하는 패턴을 보고했습니다([포럼 스레드](https://forum.rclone.org/t/onedrive-token-expires-in-an-hour-and-cannot-sync/52582)).

## 단계별 해결 방법

### 1단계 — 네트워크가 아니라 토큰 문제인지 확인

1. **Job Manager**에서 실패한 작업 옆의 **History** 아이콘을 클릭합니다([Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)).
2. 실행 결과가 **Errored**인지 확인합니다.
3. 하단의 **Log** 탭을 열고 `invalid_grant`와 `AADSTS` 코드를 찾습니다.

이제 코드를 알 수 있습니다: `AADSTS50173`(해지) 또는 `AADSTS50076`(MFA). 둘 다 다시 로그인하면 해결됩니다. 대신 시간 초과나 DNS 오류가 보이면 이 문제가 아니라 네트워크 문제입니다.

### 2단계 — 고치기 전에 원인 파악

1. 첫 실패 직전에 Microsoft 비밀번호를 바꾸었거나 IT가 재설정했는지 떠올려 보세요.
2. 직접 **client_id**를 설정했다면, 로그인할 때마다 약 1시간 뒤에 실패가 시작되는지 확인하세요. 그렇다면 Microsoft Entra에서 앱 등록을 열고 **API permissions**로 가서 `offline_access`(Microsoft Graph, 위임됨)를 추가합니다.
3. 둘 다 해당하지 않는데 계속 발생한다면, 계정의 세션을 해지하는 정책이 있는지 IT에 문의하세요.

이제 다시 로그인하는 것으로 충분한지, 아니면 먼저 앱 등록이나 IT 쪽에서 무언가를 바꿔야 하는지 알 수 있습니다.

### 3단계 — 리모트에 다시 로그인

1. **Remote** 탭에서 **Remote Manager**를 클릭한 다음 OneDrive 리모트 카드의 **Edit**를 클릭합니다. 리모트를 보여 주는 Explorer 창의 **gear icon**을 클릭해도 됩니다([Edit Remote Settings](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager#edit-remote-settings)).
2. 자체 앱을 사용한다면 **Show advanced options**를 클릭하고 **client_id**와 **client_secret**에 값이 그대로 있는지 확인합니다.
3. **Save**를 클릭합니다. 브라우저에 Microsoft 로그인 페이지가 열립니다.
4. 이 OneDrive를 소유한 계정으로 새 비밀번호를 사용해 로그인하고, 요청되면 MFA를 완료합니다.
5. 브라우저에 rclone의 성공 페이지가 표시되면 탭을 닫고 RcloneView로 돌아갑니다.

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-02.png" alt="macOS용 RcloneView의 Add Microsoft OneDrive 대화상자에서 고급 옵션을 연 화면: Leave blank normally 힌트가 있는 client_id 필드, client_secret, token, auth_url, token_url, false로 설정된 client_credentials, region global, Hide advanced options" class="img-large img-center" />

위 화면은 리모트를 추가할 때의 OneDrive 양식이며, **Edit Remote**에도 같은 고급 필드가 있습니다. rclone의 기본 앱을 사용한다면 **client_id**를 비워 두세요.

이제 Explorer에 리모트의 폴더가 다시 보여야 합니다. 리모트가 여전히 실패하면 **Remote Manager**에서 삭제하고 같은 이름으로 다시 추가하세요(**+ New Remote** → **Microsoft OneDrive** → **Add Remote**). 그러면 해당 리모트 이름을 쓰는 저장된 작업이 계속 동작합니다.

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-01.png" alt="macOS용 RcloneView의 Add Microsoft OneDrive 양식, Remote name 필드에 Work OneDrive가 입력되어 있고 Launch CLI Terminal, Show advanced options, Cancel 및 Add Remote 버튼이 있는 화면" class="img-large img-center" />

명령줄이 더 편한가요? **Terminal** 탭에서 rclone을 직접 실행할 수 있으므로 `rclone config reconnect WorkOneDrive:`(리모트 이름으로 바꿔서)도 같은 일을 합니다([rclone config reconnect](https://rclone.org/commands/rclone_config_reconnect/)).

### 4단계 — 실패한 작업 다시 실행

1. **Job Manager**에서 작업을 선택하고 **Run**을 클릭합니다.
2. 끝날 때까지 **Transfer** 탭을 지켜봅니다.

이제 작업 기록에 상태가 **Completed**인 새 실행이 보여야 합니다. 실패 전에 복사된 파일은 건너뛰므로, 다시 실행하면 빠진 것만 옮깁니다.

## 해결되었는지 확인

1. Explorer에서 리모트의 폴더 두세 개를 둘러봅니다.
2. Job History의 최근 실행이 **Completed**인지 확인합니다.
3. 2단계에서 `offline_access`를 추가했다면 1시간 넘게 기다린 뒤 리모트를 다시 둘러보세요. 새로 로그인하지 않아도 계속 열려야 합니다.

<RvCta title="양식에서 OneDrive 다시 연결" subtitle="RcloneView는 Edit Remote에서 Microsoft 로그인을 다시 실행하고 실패한 실행을 Job History에 보여 주므로, rclone config 프롬프트 없이 해지된 토큰을 찾아 고칠 수 있습니다." bullets={["Edit Remote에서 다시 로그인", "Job History에 Errored 실행 표시", "자체 SMTP로 이메일 알림"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 다음에 재발하지 않게 하기

- **비밀번호 변경을 알림으로 삼으세요.** 비밀번호를 변경하거나 재설정할 때마다 토큰이 해지됩니다. 같은 날 리모트에 다시 로그인하세요.
- **리모트를 최소 한 달에 한 번 사용하세요.** 90일 동안 사용하지 않은 리모트는 리프레시 토큰을 잃습니다. Job Scheduling(PLUS — 14일 무료 체험에 포함)은 매일 밤 백업을 실행하므로 토큰도 계속 사용됩니다. 예약된 작업은 RcloneView 메인 창에서 실행되므로 앱을 계속 실행해 두세요(시스템 트레이에 둘 수 있습니다).
- **실행이 실패하면 알림을 받으세요.** Settings → **Interfaces & Notifications** → **Email notifications**에서 **Send email when job completes**를 켜고, **Email Service Type**을 **Own SMTP Server**(무료)로 두고, **Notification recipients**에 주소를 추가합니다. SMTP 서버가 없나요? RcloneView Email Relay(PLUS)가 SMTP 서버 없이 이메일을 보냅니다. 예약 실행에 대한 이메일에는 Job Scheduling이 필요합니다.
- **자체 앱이라면 `offline_access`를 유지하세요.** 이것이 없으면 리프레시 토큰이 없고, 리모트가 1시간마다 실패합니다.

## 그래도 해결되지 않나요?

로그를 수집하고 도움을 요청하세요:

1. Settings → **Embedded Rclone**을 열고 **Enable rclone Logging**을 켭니다.
2. **Log level**을 DEBUG로 설정합니다.
3. **Restart Embedded Rclone**을 클릭합니다.
4. 실패하는 작업을 다시 실행합니다.
5. **Open log folder**를 클릭해 파일을 찾고, 토큰과 비밀번호를 지운 뒤 rcloneview@bdrive.com으로 보내거나 [RcloneView 포럼](https://forum.rcloneview.com)에 올리세요.

## FAQ

**rclone.conf를 두 번째 컴퓨터에 복사하면 이 문제가 생기나요?** 그것만으로는 아닙니다. Microsoft에 따르면 리프레시 토큰은 사용할 때마다 새것으로 바뀌며, 사용된 이전 토큰은 해지되지 않습니다([Microsoft](https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens)). 해지는 위에 나열한 비밀번호 및 관리자 이벤트에서 발생합니다.

**파일이나 작업 설정을 잃게 되나요?** 아니요. 다시 로그인하면 토큰만 바뀝니다. 파일은 OneDrive에 그대로 있고, 작업은 계속 같은 리모트 이름을 가리킵니다.

## 무료 기능과 PLUS가 필요한 기능

- Edit Remote, Remote Manager, 다시 로그인하기: 무료.
- Job History, Log 탭, Terminal 탭: 무료.
- 자체 SMTP 서버를 사용하는 이메일 알림: 무료. RcloneView Email Relay: PLUS.
- Job Scheduling: PLUS.

PLUS 기능은 14일 무료 체험에 포함되어 있습니다. [요금 안내](https://rcloneview.com/src/pricing.html)를 확인하세요.

## 다음 단계

지금 이메일 알림을 설정해 두면, 다음에 토큰이 해지될 때 그날 아침 받은편지함에서 알 수 있습니다: [이메일 SMTP 작업 알림](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview).

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [Microsoft Entra 인증 및 권한 부여 오류 코드](https://learn.microsoft.com/en-us/entra/identity-platform/reference-error-codes) · [Microsoft ID 플랫폼의 리프레시 토큰](https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens) · [Microsoft ID 플랫폼의 스코프와 권한](https://learn.microsoft.com/en-us/entra/identity-platform/scopes-oidc) · [rclone: Microsoft OneDrive](https://rclone.org/onedrive/)

---

**관련 가이드:**

- [RcloneView에서 리모트 스토리지 추가 및 관리](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [이메일 SMTP 작업 알림](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [OneDrive 429 제한 오류 해결](https://rcloneview.com/support/blog/fix-onedrive-throttling-429-errors-rcloneview)

<CloudSupportGrid />
