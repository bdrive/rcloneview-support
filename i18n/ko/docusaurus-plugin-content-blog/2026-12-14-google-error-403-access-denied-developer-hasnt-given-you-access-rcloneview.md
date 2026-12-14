---
slug: google-error-403-access-denied-developer-hasnt-given-you-access-rcloneview
title: "Google \"Error 403: access_denied\"(앱 미인증 / 개발자 액세스 없음) 직접 만든 client ID 사용 시 — Google Drive 해결 방법"
authors:
  - tayson
description: "RcloneView가 직접 만든 client ID로 Google Drive에 로그인할 때 나오는 Google \"Error 403: access_denied\"를 해결하세요: 계정을 테스트 사용자로 추가하거나 앱을 게시합니다."
keywords:
  - 'Google "Error 403: access_denied" 앱 미인증 개발자 액세스 없음 직접 만든 client ID'
  - The developer hasn't given you access to this app rclone
  - Error 403 access_denied rclone Google Drive
  - rclone Google Drive 테스트 사용자 OAuth 동의 화면
  - Google Drive 자체 client ID access denied 해결
  - app is currently being tested and hasn't been verified by Google
  - RcloneView Google Drive client_id 로그인 오류
  - rclone용 Google OAuth 앱 게시
  - Google Cloud 콘솔 Audience 테스트 사용자
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google "Error 403: access_denied"(앱 미인증 / 개발자 액세스 없음) 직접 만든 client ID 사용 시 — Google Drive 해결 방법

:::tip[빠른 답변]

- 선택한 Google 계정이 직접 만든 OAuth 앱의 **Test users** 목록에 없고, 그 앱이 아직 **Testing** 상태이기 때문에 Google이 로그인을 막습니다.
- 해결: Google Cloud 콘솔에서 **Audience**를 열고 **+ Add users**를 클릭해 Drive를 소유한 Gmail 또는 Workspace 주소를 정확히 추가한 다음, RcloneView에서 리모트에 다시 로그인합니다. 4단계, 터미널 불필요.
- 리모트 편집과 로그인은 무료입니다. Drive 백업을 정해진 시간에 실행하려면 Job Scheduling(PLUS)이 필요합니다.

:::

클라우드 백업을 처음 시작했고, rclone의 공용 client ID를 그만 쓰라는 조언에 따라 Google Cloud 콘솔에서 직접 client ID를 만들었습니다. 그런데 RcloneView가 브라우저를 열고 Google 계정을 고르자, Google은 동의 화면 대신 빨간 페이지를 보여 줍니다. 다행히 Drive와 리모트는 아무 문제가 없습니다. Google은 아직 채우지 않은 목록 하나를 확인하고 있을 뿐입니다.

<!-- truncate -->

## "Error 403: access_denied"의 의미

전체 메시지는 다음과 같습니다.

```
Error 403: access_denied
The developer hasn't given you access to this app. It's currently being tested and it hasn't been verified by Google. If you think you should have access, contact the developer.
```

여기서 "개발자"는 바로 여러분입니다. client ID를 만들 때 동의 화면에 작은 OAuth 앱도 함께 만들었고, 그 게시 상태는 **Testing**으로 시작합니다. 2026년 12월 기준 Google 도움말 [Manage App Audience](https://support.google.com/cloud/answer/15549945)에 따르면 Testing 상태의 External 앱은 등록된 테스트 사용자(최대 100명)만 사용할 수 있습니다. 그 밖의 계정은 이 403으로 거부됩니다.

rclone 포럼에서 개인 Google One 계정으로 로그인한 사용자에게 바로 이 일이 일어났습니다. 답변자는 개인 계정은 항상 External이며, Testing 앱을 쓰려면 계정을 테스트 사용자로 추가해야 한다고 설명했습니다([포럼 스레드](https://forum.rclone.org/t/after-completing-the-setup-wizard-and-launching-the-rclone-on-windows-10-the-message-error-403-access-denied-appears/24814)).

이 오류는 RcloneView에서 **Save** 또는 **Add Remote**를 클릭한 뒤 Google 로그인 단계에서 나타납니다. RcloneView 자체에는 인증된 Google 앱이 없습니다. 로그인에는 항상 리모트에 입력한 client ID가 쓰이고, 그 필드가 비어 있으면 rclone의 공용 client ID가 쓰입니다.

## 원인과 해결

| 원인 | 확인 방법 | 해결 |
|---|---|---|
| 계정을 테스트 사용자로 추가하지 않음 | **Audience**에 **Publishing status** **Testing**이 표시되고 **Test users**에 주소가 없음 | 추가합니다(2단계) |
| 브라우저에서 다른 Google 계정을 선택함 | 계정 선택 화면에 여러 계정이 있었고, 클릭한 계정이 Drive 소유자가 아님 | 다시 로그인하고 테스트 사용자를 선택합니다(3단계) |
| 테스트 사용자를 다른 프로젝트에 추가함 | 콘솔 상단에서 선택된 프로젝트가 **Clients** 목록에 내 client ID가 있는 프로젝트가 아님 | 프로젝트를 바꾼 뒤 그곳에 사용자를 추가합니다(1–2단계) |
| client ID가 다른 사람의 프로젝트에 속함 | 친구나 튜토리얼에서 ID를 복사함 | 직접 클라이언트를 만듭니다(1단계의 가이드 참고) |

## 단계별 해결 방법

### 1단계 — client ID가 속한 프로젝트 찾기

1. RcloneView에서 **Remote** 탭을 열고 **Remote Manager**를 클릭한 다음, Google Drive 리모트의 **Edit**를 클릭합니다.
2. **Show advanced options**를 클릭하고 **client_id** 값을 복사합니다(`.apps.googleusercontent.com`으로 끝납니다).
3. [Google Cloud 콘솔](https://console.cloud.google.com/)에 로그인해 상단에서 프로젝트를 선택하고 왼쪽 패널에서 **Clients**를 엽니다.

이제 같은 ID의 클라이언트가 보여야 합니다. 일치하는 것이 없으면 일치할 때까지 프로젝트를 바꿔 보세요. 클라이언트를 만든 적이 없다면 먼저 [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)를 따라 하세요. 콘솔의 모든 화면을 차례로 안내합니다.

### 2단계 — 경로 A: Drive 소유자를 테스트 사용자로 추가

1. 같은 프로젝트에서 왼쪽 패널의 **Audience**를 클릭합니다.
2. **Test users** 아래에서 **+ Add users**를 클릭합니다.
3. Drive를 소유한 Google 계정의 이메일 주소를 Gmail에 표시된 그대로 입력하고 **Save**를 클릭합니다.

이제 **Test users** 아래에 주소가 표시되고, **Publishing status**는 여전히 **Testing**입니다. 저희 [client ID 가이드](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)의 4단계에서 이 화면을 볼 수 있습니다.

### 3단계 — RcloneView에서 리모트에 다시 로그인

1. RcloneView로 돌아가 Google Drive 리모트의 **Edit Remote**를 다시 열고 **Save**를 클릭합니다. 브라우저에 Google 로그인 페이지가 열립니다.
2. 방금 추가한 계정을 선택합니다. 브라우저에 여러 Google 계정이 로그인되어 있다면 클릭하기 전에 주소를 확인하세요.
3. 이제 Google은 403 대신 "unverified app" 경고를 보여 줍니다. 직접 만든 Testing 앱에서는 정상입니다. **Advanced**를 클릭한 다음 **Go to rclone (unsafe)**(Google은 직접 정한 앱 이름을 표시합니다)를 클릭하고 액세스를 허용합니다.
4. rclone의 성공 페이지가 나타나면 탭을 닫습니다.

편집 대신 새 리모트를 추가하나요? **Remote** 탭에서 **New Remote**를 사용해 **Google Drive**를 선택하고, **Remote name**을 입력한 뒤 **Show advanced options**를 열어 **client_id**와 **client_secret**을 붙여 넣고 **Add Remote**를 클릭합니다. **client_id**가 비어 있는 동안 양식에는 rclone의 공용 client ID가 느리거나 403을 반환할 수 있다는 경고가 표시됩니다.

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="다크 모드의 RcloneView Add Google Drive 양식. 리모트 이름 Team Drive, rclone 공용 client ID 안내와 How to create your own client ID 링크" class="img-large img-center" />

### 4단계 — 경로 B: 대신 앱 게시하기(선택 사항)

혼자 쓴다면 경로 A로 충분합니다. 매주 다시 로그인하는 것이 번거롭다면 게시할 가치가 있습니다. 2026년 12월 기준 Google의 [Manage App Audience](https://support.google.com/cloud/answer/15549945) 페이지에 따르면 테스트 사용자의 승인은 동의 후 7일이 지나면 만료되기 때문입니다.

1. **Branding**을 열고 **Publish app** 버튼이 요구하는 항목을 채웁니다: 애플리케이션 홈페이지, 개인정보처리방침 링크, 승인된 도메인.
2. **Audience**를 열고 **Publish app**을 클릭합니다.
3. 3단계처럼 리모트에 다시 로그인합니다.

이제 **Audience**에 프로덕션 게시 상태가 표시됩니다. 로그인할 때 Google은 여전히 "unverified app" 경고를 보여 주지만, 직접 만든 앱이므로 수락하면 됩니다. 자세한 내용은 rclone 가이드 [Making your own client_id](https://rclone.org/drive/#making-your-own-client-id)를 참고하세요.

## 해결되었는지 확인

1. 리모트가 탐색기 창에서 열리고 Drive의 최상위 폴더가 표시됩니다.
2. **Edit Remote**를 한 번 더 엽니다. **client_id**가 채워져 있으므로 공용 client ID 안내가 사라졌습니다.
3. 작은 폴더 하나를 컴퓨터로 복사하고 창 하단의 **Transfer** 탭에서 지켜봅니다. **Completed at** 열에 시간이 표시되며 끝나야 합니다.

<RvCta title="내 Google client ID를 프롬프트 없이 붙여 넣기" subtitle="RcloneView는 아직 공용 client ID를 쓰는 Google Drive 리모트를 알려 주고, rclone config 프롬프트 대신 양식에서 client_id와 client_secret을 입력하게 해 줍니다." bullets={["client_id가 비어 있는 리모트에 안내 표시", "Edit Remote에서 Google 로그인을 다시 열기", "Windows, macOS, Linux에서 무료"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 다음에 다시 겪지 않으려면

- **모든 계정을 미리 추가하세요.** 배우자의 Drive나 두 번째 Gmail의 Drive도 같은 client ID를 쓸 예정이라면, 첫 로그인 전에 각 주소를 **Test users**에 넣으세요. [rclone 포럼](https://forum.rclone.org/t/clientid-automation-winter-is-coming-deadline-closing-in/54145)에 인용된 rclone 공지에 따르면 client ID와 secret은 하나만 만들면 되고, 모든 Google Drive 리모트에 추가할 수 있습니다.
- **7일 만료에 대비하세요.** Testing 상태에서는 일주일이 지나면 로그인이 만료되고 리모트가 갱신을 멈춥니다. 후속 글 [Google Drive "Token has been expired or revoked"](https://rcloneview.com/support/blog/google-drive-token-has-been-expired-or-revoked-rcloneview)에서 두 가지 해결책을 설명합니다.
- **백업 실패를 알림으로 받으세요.** Job Scheduling(PLUS — 14일 무료 체험에 포함)으로 Drive 복사를 매일 밤 실행하게 되면, 만료된 로그인 때문에 작업이 조용히 실패합니다. 내 SMTP 서버를 통한 Email Notifications는 무료이며, RcloneView Email Relay(PLUS)는 SMTP 설정 없이 알림을 보냅니다.
- **먼저 미리 보세요.** 대용량 첫 복사 전에 **Dry Run**(무료)을 실행하고 파일 목록을 확인하세요.

## 자주 묻는 질문

**앱을 Google에서 인증받아야 하나요?** 혼자 쓴다면 필요 없습니다. [이 오류에 관한 rclone 포럼 스레드](https://forum.rclone.org/t/after-completing-the-setup-wizard-and-launching-the-rclone-on-windows-10-the-message-error-403-access-denied-appears/24814)에서 답변자는 내 계정이 테스트 사용자이면 Testing 앱이 작동하며, 긴 앱 인증 절차는 앱을 프로덕션으로 전환할 때 필요하다고 설명합니다. 저희 [client ID 가이드](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)에 따르면 개인 용도(사용자 100명 미만)라면 대개 인증이 필요 없고, 로그인할 때 "unverified app" 경고를 수락하면 됩니다.

**Google Workspace를 씁니다. 테스트 사용자를 건너뛸 수 있나요?** 로그인하는 모든 사람이 조직에 속해 있다면 동의 화면을 구성할 때 대상을 **Internal**로 설정할 수 있습니다. Internal 앱에는 테스트 사용자가 필요 없고 Testing 상태도 없습니다.

**경고 페이지에 "rclone"이라고 나오나요?** 동의 화면에 입력한 **App name**이 표시됩니다. 앱 이름을 `rclone`으로 정했다면 링크는 **Go to rclone (unsafe)**로 표시됩니다.

## 그래도 해결되지 않으면

로깅을 켜세요: **Settings** > **Embedded Rclone** > **Enable rclone Logging**을 켜고 **Log level**을 DEBUG로 설정한 뒤 **Restart Embedded Rclone**을 클릭하고, 다시 로그인한 다음 **Open log folder**를 클릭합니다. 파일에서 client secret과 토큰을 지운 뒤 [RcloneView 포럼](https://forum.rcloneview.com)에 올려 주세요.

## 무료 기능과 PLUS가 필요한 기능

- New Remote, Edit Remote, **Show advanced options**, 공용 client ID 안내: 무료
- 수동 Copy 작업, Dry Run, Job History: 무료
- 내 SMTP 서버를 통한 Email Notifications: 무료
- Job Scheduling: PLUS
- RcloneView Email Relay: PLUS

PLUS 기능은 14일 무료 체험에 포함되어 있습니다. [가격](https://rcloneview.com/src/pricing.html)을 확인하세요.

## 다음 단계

로그인이 해결되었다면 Drive의 첫 실제 백업을 설정하세요: [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)에서 원본부터 일정까지 작업의 4단계를 보여 줍니다.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [Google Cloud: Manage App Audience](https://support.google.com/cloud/answer/15549945) · [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) · [rclone 포럼: Error 403 access_denied 스레드](https://forum.rclone.org/t/after-completing-the-setup-wizard-and-launching-the-rclone-on-windows-10-the-message-error-403-access-denied-appears/24814)

---

**관련 가이드:**

- [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Google Drive "Token has been expired or revoked" — 토큰이 7일 후 만료되는 이유와 해결 방법](https://rcloneview.com/support/blog/google-drive-token-has-been-expired-or-revoked-rcloneview)
- [rclone으로 Google Drive가 느리거나 403이 나나요? 원인은 아마 client ID입니다](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview)
- [750 GB 후 Google Drive "User rate limit exceeded": 일일 업로드 한도 설명](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)

<CloudSupportGrid />
