---
slug: google-access-blocked-app-request-is-invalid-redirect-uri-rcloneview
title: "\"Access blocked: This app's request is invalid\" (Error 400: redirect_uri_mismatch) 본인 소유의 client ID 사용 시 — Google Drive 해결 방법"
authors:
  - steve
description: "RcloneView가 본인 소유의 client ID로 Google Drive에 로그인할 때 나오는 \"Access blocked: This app's request is invalid\" (Error 400: redirect_uri_mismatch) 오류를 해결합니다."
keywords:
  - '"Access blocked: This app''s request is invalid" (Error 400: redirect_uri_mismatch) 본인 소유의 client ID'
  - rclone redirect_uri_mismatch Google Drive
  - Error 400 redirect_uri_mismatch rclone
  - rclone http://127.0.0.1:53682/ 리디렉션 URI
  - Google Drive 본인 client ID 데스크톱 앱
  - Access blocked This app's request is invalid rclone
  - RcloneView Google Drive client_id client_secret
  - Google Cloud 콘솔 OAuth 클라이언트 유형 rclone
  - RcloneView Google Drive 로그인 오류 해결
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# "Access blocked: This app's request is invalid" (Error 400: redirect_uri_mismatch) 본인 소유의 client ID 사용 시 — Google Drive 해결 방법

:::tip[빠른 답변]

- Google이 로그인을 거부하는 이유는 직접 만든 OAuth 클라이언트가 rclone이 결과를 돌려받는 주소 `http://127.0.0.1:53682/`를 허용하지 않기 때문입니다. 보통 클라이언트를 **Desktop app**이 아닌 "Web application"으로 만든 경우입니다.
- 해결: 새 **Desktop app** 클라이언트를 만들거나(또는 Web 클라이언트의 승인된 리디렉션 URI에 `http://127.0.0.1:53682/`를 추가하고), 새 **client_id**와 **client_secret**을 RcloneView에 붙여 넣은 뒤 다시 로그인하세요. 약 6단계이며 터미널은 필요 없습니다.
- 리모트 추가와 편집은 무료입니다. 그 위에 예약 백업을 하려면 Job Scheduling(PLUS)을 사용합니다.

:::

올바른 일을 하셨습니다. RcloneView가 Google Drive 리모트가 rclone의 공유 client ID를 사용한다고 경고해서, Google Cloud 콘솔에서 본인 소유의 client ID를 만들었습니다. ID와 시크릿을 붙여 넣고 **Save**를 클릭했는데, Google 동의 화면 대신 브라우저에 "Access blocked: This app's request is invalid"와 "Error 400: redirect_uri_mismatch"가 표시됩니다. Drive나 RcloneView에는 아무 문제가 없으며, Google 쪽 설정 하나만 바꾸면 됩니다.

<!-- truncate -->

## "Access blocked: This app's request is invalid"의 의미

Google Drive 리모트를 저장하면 RcloneView에 내장된 rclone이 로그인을 시작합니다. 브라우저에서 Google 페이지를 열고, 결과를 내 컴퓨터의 작은 리스너로 돌려보내도록 Google에 요청합니다. rclone은 그 주소를 로그에 출력합니다: `Make sure your Redirect URL is set to "http://127.0.0.1:53682/" in your custom config` ([rclone 포럼](https://forum.rclone.org/t/notice-make-sure-your-redirect-url-is-set-to-http-127-0-0-1-53682-in-your-custom-config/34852)).

Google은 그 주소를 입력한 ID의 OAuth 클라이언트와 대조합니다. 2026년 12월 기준, Google의 [데스크톱 앱용 OAuth 가이드](https://developers.google.com/identity/protocols/oauth2/native-app)는 리디렉션 URI가 클라이언트의 승인된 리디렉션 URI 중 하나와 정확히 일치해야 하며, 리디렉션 URI가 해당 클라이언트 유형에 유효하지 않을 때도 `redirect_uri_mismatch`가 나타난다고 설명합니다. `http://127.0.0.1:port` 같은 루프백 주소가 Google이 데스크톱 클라이언트용으로 설명하는 방식입니다.

즉, 이 오류는 직접 만든 클라이언트에 관한 것이지 Drive 파일과는 무관합니다. `client_id`가 비어 있으면 rclone은 rclone의 공유 client ID를 사용하므로, 변경하기 전에는 리모트가 로그인되었던 것입니다. RcloneView는 자체 Google client ID를 제공하지 않습니다.

## 원인과 해결

| 원인 | 확인 방법 | 해결 |
|---|---|---|
| 클라이언트를 애플리케이션 유형 "Web application"으로, 리디렉션 URI 없이 만들었음 | Google Cloud 콘솔 > **Clients**: 클라이언트 유형이 Web application | **Desktop app** 클라이언트를 만들거나(3단계), 리디렉션 URI를 추가(4단계) |
| Web 클라이언트의 리디렉션 URI가 정확하지 않음: `https`, `localhost`, 포트 누락 또는 끝 슬래시 누락 | 등록된 URI가 `http://127.0.0.1:53682/`와 다름 | 정확히 `http://127.0.0.1:53682/`로 변경(4단계) |
| RcloneView의 client ID가 다른 클라이언트나 프로젝트의 것임 | **Show advanced options**의 `client_id`가 편집한 클라이언트와 일치하지 않음 | 같은 클라이언트에서 **Client ID**와 **Client secret**을 다시 복사(5단계) |
| 로그인이 다른 컴퓨터에서 실행됨(서버의 rclone) | 내장 rclone이 아니라 외부 rclone을 사용 중 | 아래 FAQ 참고. 리디렉션에는 rclone이 실행되는 컴퓨터의 브라우저가 필요 |

## 단계별 해결

### 1단계 — 리모트가 사용하는 client ID 찾기

1. **Remote** 탭에서 **Remote Manager**를 클릭한 뒤, Google Drive 리모트 카드의 **Edit**를 클릭합니다.
2. **Show advanced options**를 클릭합니다.
3. **client_id**의 값을 메모합니다. `.apps.googleusercontent.com`으로 끝납니다.

이제 Google Cloud 콘솔에서 찾을 ID가 보입니다.

### 2단계 — Google Cloud 콘솔에서 클라이언트 유형 확인

1. [Google Cloud 콘솔](https://console.cloud.google.com/)에 로그인하고 클라이언트를 만든 프로젝트를 선택합니다.
2. 왼쪽 패널에서 클라이언트를 만들었던 페이지인 **Clients**를 엽니다.
3. 해당 ID의 클라이언트를 찾아 엽니다.

이제 Desktop 클라이언트인지 Web application 클라이언트인지 보입니다. 보통 Web 클라이언트가 원인입니다. [원래 포럼 스레드](https://forum.rclone.org/t/rclone-configuration-access-blocked-this-apps-request-is-invalid/36637)의 사용자도 리디렉션 URI를 `http://127.0.0.1:53682/`로 설정하라는 답변을 받았습니다.

### 3단계 — 방법 A: Desktop app 클라이언트 만들기(권장)

[rclone 가이드](https://rclone.org/drive/#making-your-own-client-id)와 저희 [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) 가이드가 사용하는 방법입니다.

1. **Clients**에서 새 클라이언트를 만듭니다. **Create OAuth client ID** 페이지에서 **Application type**을 **Desktop app**으로 설정합니다. 기본 **Name**은 그대로 두어도 됩니다.
2. **Create**를 클릭합니다.
3. **OAuth client created** 대화상자에서 **Client ID**와 **Client secret**을 복사하거나 **Download JSON**을 클릭한 다음 **OK**를 클릭합니다. 대화상자를 닫으면 시크릿을 다시 볼 수 없습니다.

이제 목록에 새 Desktop 클라이언트가 보입니다. 리모트가 작동하면 나중에 이전 Web 클라이언트를 삭제하세요.

### 4단계 — 방법 B: Web 클라이언트에 리디렉션 URI 추가

기존 Web application 클라이언트를 유지하려면 이 방법을 사용하세요.

1. 클라이언트를 열고 승인된 리디렉션 URI를 찾습니다.
2. `http`, IP 주소, 포트, 끝 슬래시까지 포함해 이 값을 정확히 추가합니다:

```
http://127.0.0.1:53682/
```

3. 클라이언트를 저장합니다.

이제 클라이언트에 URI가 등록된 것이 보입니다. ID와 시크릿은 그대로이므로 6단계로 건너뛰세요.

### 5단계 — 새 ID와 시크릿을 RcloneView에 붙여 넣기

1. 리모트의 **Edit Remote** 대화상자를 다시 열고(1단계) **Show advanced options**를 클릭합니다.
2. **client_id**와 **client_secret**을 3단계의 값으로 바꿉니다. 두 값 모두 같은 클라이언트에서 복사하세요.
3. **Save**를 클릭합니다.

새 리모트를 설정하는 경우라면? **Remote** 탭에서 **New Remote**를 클릭하고 **Google Drive**를 선택한 뒤 **Remote name**을 입력하고, **Add Remote**를 클릭하기 전에 **Show advanced options** 아래의 같은 두 필드를 채우세요. `client_id`가 비어 있는 동안 양식에는 공유 client ID 안내가 표시됩니다:

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="리모트 이름 Team Drive, rclone의 공유 client ID에 관한 안내, How to create your own client ID 링크가 있는 Add Google Drive 양식" class="img-large img-center" />

이제 브라우저에서 Google 로그인 페이지가 열립니다.

### 6단계 — 다시 로그인하기

1. Drive를 소유한 Google 계정으로 로그인합니다. 동의 화면의 대상이 External이고 앱이 Testing 상태라면, 그 계정이 앱의 테스트 사용자 목록에 있어야 합니다.
2. Google이 "확인되지 않은 앱" 경고를 표시하면 **Advanced**를 클릭한 다음 **Go to rclone (unsafe)**를 클릭합니다. Google은 직접 정한 앱 이름을 표시합니다.
3. 접근을 허용합니다.

이제 브라우저에 rclone의 성공 페이지가 보입니다. 탭을 닫고 RcloneView로 돌아가세요.

## 해결되었는지 확인하기

- 리모트가 Explorer 창에서 열리고 Drive 폴더가 나열됩니다.
- **Edit Remote**를 다시 엽니다. `client_id`가 채워져 있으면 공유 client ID 안내가 더 이상 표시되지 않습니다.
- 작은 테스트를 실행합니다. 예를 들어 폴더 하나를 먼저 **Dry run**으로 **Copy**하고 **Job History**에서 결과를 확인합니다.

<RvCta title="본인 소유의 Google client ID로 로그인" subtitle="RcloneView는 Google Drive 리모트가 아직 공유 client ID를 쓰는지 보여 주고, client_id와 client_secret을 rclone config 프롬프트가 아닌 양식으로 받습니다." bullets={["client_id가 비어 있는 리모트에 안내 표시", "고급 옵션의 client_id와 client_secret", "Windows, macOS, Linux에서 무료"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 다음에 예방하기

- **rclone 클라이언트는 Desktop app으로 고르세요.** Google의 데스크톱 앱 가이드는 루프백 주소를 이 클라이언트 유형의 리디렉션 방식으로 설명하므로, 잘못 입력할 리디렉션 URI가 없습니다.
- **Testing 만료에 주의하세요.** rclone 문서에 따르면 앱이 Testing 상태로 있는 동안 Google의 승인은 약 1주일 후 만료됩니다. 지난주에 작동하던 리모트가 이제 갱신에 실패한다면 새 클라이언트가 아니라 새 로그인이 필요합니다. [만료된 OAuth 토큰 해결](https://rcloneview.com/support/blog/fix-cloud-oauth-token-expired-refresh-rcloneview)을 참고하세요.
- **백업이 멈추는 시점을 알아 두세요.** Job Scheduling(PLUS — 14일 무료 체험에 포함) 작업이 매일 밤 이 Drive를 백업한다면, 로그인이 만료되면 작업이 실패합니다. 본인 SMTP 서버를 통한 Email Notifications는 무료이며, RcloneView Email Relay(PLUS)는 SMTP 설정 없이 알림을 보냅니다.

## FAQ

**당분간 공유 client ID로 되돌릴 수 있나요?** 네. **client_id**와 **client_secret**을 지우고 다시 로그인하세요. 2026년 11월 26일 rclone 개발자는 Google이 공유 client ID를 유지하되 2027년 4월 1일부터 강하게 속도 제한할 것이라고 [발표](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)했으므로 임시 방편으로만 생각하세요.

**브라우저에 127.0.0.1:53682에 연결할 수 없다고 나옵니다.** 이것은 다른 문제입니다. 브라우저가 rclone과 다른 컴퓨터에서 실행되고 있습니다. rclone 포럼의 한 사용자는 rclone이 실행되는 컴퓨터에서 브라우저를 실행하거나 [rclone의 원격 설정](https://rclone.org/remote_setup/)을 사용하라는 답변을 받았습니다. RcloneView의 내장 rclone을 사용하면 브라우저는 내 컴퓨터에서 열립니다.

**콘솔의 Google 계정이 Drive를 소유해야 하나요?** 아니요. rclone 가이드에 따르면 어떤 Google 계정으로도 클라이언트를 만들 수 있으며, Drive 소유자는 6단계에서 로그인합니다.

## 그래도 해결되지 않나요?

로그를 수집하세요: **Settings** > **Embedded Rclone** > **Enable rclone Logging**을 켜고, **Log level**을 `DEBUG`로 설정한 뒤 **Restart Embedded Rclone**을 클릭하고, 로그인을 다시 시도한 다음 **Open log folder**로 파일을 찾습니다. client ID와 시크릿을 지운 후 [RcloneView 포럼](https://forum.rcloneview.com)에 올려 주세요.

## 무료 기능과 PLUS가 필요한 기능

- New Remote, Edit Remote, **Show advanced options**, 공유 client ID 안내: 무료.
- 수동으로 실행하는 Copy 작업, Dry Run, Job History: 무료.
- 본인 SMTP를 사용하는 Email Notifications: 무료.
- Job Scheduling: PLUS.
- RcloneView Email Relay: PLUS.

PLUS 기능은 14일 무료 체험에 포함됩니다. [가격](https://rcloneview.com/src/pricing.html)을 참고하세요.

## 다음 단계

아직 동의 화면과 범위 설정을 마치지 않았다면 [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)를 2단계부터 따라 하세요. 모든 화면을 순서대로 다룹니다.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) · [Google: iOS 및 데스크톱 앱용 OAuth 2.0](https://developers.google.com/identity/protocols/oauth2/native-app) · [rclone 포럼: 리디렉션 URL 안내](https://forum.rclone.org/t/notice-make-sure-your-redirect-url-is-set-to-http-127-0-0-1-53682-in-your-custom-config/34852) · [rclone 포럼: Access blocked 스레드](https://forum.rclone.org/t/rclone-configuration-access-blocked-this-apps-request-is-invalid/36637)

---

**관련 가이드:**

- [본인 소유의 Google Drive Client ID 사용하기](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [RcloneView에서 원격 스토리지 추가 및 관리](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Google Drive 403 오류와 속도 제한 해결: RcloneView 실전 가이드](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview)
- [RcloneView로 Google Drive 파일과 클라우드 동기화 관리](https://rcloneview.com/support/blog/manage-google-drive-cloud-sync-backup-rcloneview)
- [클라우드 스토리지의 만료된 OAuth 토큰 해결 — RcloneView로 다시 연결](https://rcloneview.com/support/blog/fix-cloud-oauth-token-expired-refresh-rcloneview)

<CloudSupportGrid />
