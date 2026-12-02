---
slug: create-google-drive-client-id-for-rclone-step-by-step-rcloneview
title: "rclone용 Google Drive 클라이언트 ID 직접 만들기 — 단계별 가이드 (2026)"
authors:
  - tayson
description: "rclone용 Google Drive 클라이언트 ID를 단계별로 직접 만듭니다. Google Cloud 설정, 테스트 사용자, Testing 상태의 7일 제한, RcloneView에 입력하는 방법까지 다룹니다."
keywords:
  - rclone용 Google Drive 클라이언트 ID 만들기
  - rclone Google Drive 클라이언트 ID
  - rclone client_id client_secret
  - rclone 공유 클라이언트 ID 폐지
  - Google Drive OAuth 클라이언트 데스크톱 앱
  - Google OAuth Testing 7일 토큰 만료
  - rclone access_denied 테스트 사용자
  - rclone redirect_uri_mismatch Google Drive
  - rclone Google Drive 403 userRateLimitExceeded
  - RcloneView Google Drive 클라이언트 ID
tags:
  - RcloneView
  - google-drive
  - rclone
  - guide
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# rclone용 Google Drive 클라이언트 ID 직접 만들기 — 단계별 가이드 (2026)

:::tip[빠른 답변]

- Google Cloud 콘솔에서 **Desktop app** OAuth 클라이언트를 만들고, 그 `client_id`와 `client_secret`을 Google Drive 리모트에 붙여 넣은 뒤 Google에 다시 로그인합니다.
- 모두 8단계입니다. Google Cloud 콘솔에서 5단계, RcloneView에서 3단계이며 터미널은 필요 없습니다. Google 계정과 RcloneView 1.7 이상을 준비하세요.
- RcloneView에서 하는 부분(공유 클라이언트 ID 안내, New Remote, Edit Remote)은 무료입니다. Google의 일일 업로드 한도보다 큰 복사 작업에는 이후 작업 예약(PLUS)이 도움이 됩니다.

:::

터미널에서 rclone을 쓰고 있는데 Google Drive 리모트의 `client_id`가 아직 비어 있다면, 그 리모트는 rclone의 공유 클라이언트 ID를 사용합니다. 많은 사용자가 이 ID의 요청 한도를 나눠 쓰기 때문에 목록 조회가 느리거나 403 오류로 실패할 수 있고, rclone은 이제 모든 사용자에게 자신의 클라이언트 ID를 만들라고 안내합니다. 아래에서는 Google Cloud 콘솔 작업을 먼저 하고, 이어서 같은 리모트를 `rclone config` 프롬프트 없이 RcloneView에서 설정합니다.

<!-- truncate -->

## 시작하기 전에

- Google Cloud 프로젝트를 만들 Google 계정(연결할 Drive의 소유 계정이 아니어도 됩니다), 그리고 Drive를 연결할 각 계정의 이메일 주소.
- Windows, macOS 또는 Linux용 RcloneView 1.7 이상. 1단계에서 안내가 보이지 않으면 [다운로드 페이지](https://rcloneview.com/src/download.html)에서 업데이트하세요.
- 다른 컴퓨터에 있는 리모트: Remote Manager의 **Import remotes from a file…**(PLUS — 14일 무료 체험에 포함되며, Remote Import & Export에는 별도의 7일 체험도 있습니다)이 복사해 온 `rclone.conf`를 읽어 들입니다.

지금 해야 하는 이유: 2026년 12월 기준 rclone [문서](https://rclone.org/drive/#making-your-own-client-id)는 공유 클라이언트 ID가 단계적으로 폐지되고 있다고("is being retired") 밝히고 있습니다. 또 2026년 11월 26일 rclone 제작자는 Google이 이 ID를 폐지하는 대신 2027년 4월 1일부터 요청을 강하게 제한하기로 했다고 [포럼에 공지](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)했습니다.

영상으로 보고 싶다면 아래 3분짜리 영상이 같은 단계를 보여 줍니다.

<div style={{position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', marginBottom: '1.5rem'}}>
  <iframe src="https://www.youtube-nocookie.com/embed/Oi2yuvnki4s" title="Google Drive Client ID for rclone: Step-by-Step Setup in RcloneView" style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0}} allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen loading="lazy"></iframe>
</div>

## 1단계 — 공유 클라이언트 ID를 쓰는 리모트 찾기

1. **Remote** 탭을 열고 **Remote Manager**를 클릭한 다음, Google Drive 리모트 카드에서 **Edit**을 클릭합니다.
2. 리모트에 `client_id`가 없어 rclone의 공유 클라이언트 ID를 사용한다는 안내와 **How to create your own client ID** 링크가 있는지 확인합니다. 새 리모트를 추가할 때는 **Add Google Drive** 대화 상자에 같은 안내가 표시됩니다.
3. Google Drive 리모트마다 반복합니다. 터미널에서는 `rclone config show gdrive:` 결과에 `client_id` 줄이 없으면 같은 뜻입니다.

이제 수정할 리모트 목록이 생겼습니다. 클라이언트 ID 하나를 모든 리모트에 쓸 수 있지만, 리모트마다 다시 로그인해야 합니다([rclone 공지](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005)).

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="리모트가 rclone의 공유 클라이언트 ID를 사용한다는 안내, How to create your own client ID 링크, 리모트 이름 Team Drive가 보이는 RcloneView의 Add Google Drive 대화 상자" class="img-large img-center" />

## 2단계 — 프로젝트를 만들고 Google Drive API 사용 설정하기

2~6단계는 가이드 [Google Drive 자체 클라이언트 ID 사용하기](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)를 따릅니다.

1. [Google Cloud 콘솔](https://console.cloud.google.com/)에서 프로젝트 선택기를 열고 프로젝트를 만듭니다. **Project name**에 `rcloneview-client-id` 같은 이름을 입력하고 **Create**를 클릭합니다.
2. 새 프로젝트가 선택된 상태에서 **Google Drive API**를 검색해 열고 **Enable**을 클릭합니다.

이제 프로젝트에서 API가 사용 설정된 것을 확인할 수 있습니다.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-enable-google-drive-api.png" alt="Enable 버튼이 있는 Google Drive API 제품 세부정보 페이지" class="img-large img-center" />

## 3단계 — OAuth 동의 화면 구성하기

1. **APIs & Services** › **Credentials**로 이동합니다(**Create credentials**가 아닙니다). **Configure consent screen**을 클릭한 다음 **Get started**를 클릭합니다.
2. **App Information**에서 **App name**에 `rclone` 같은 이름을 입력하고, **User support email**을 고른 뒤 **Next**를 클릭합니다.
3. **Audience**에서 **External**을 선택하고 **Next**를 클릭합니다. 조직 내부에서만 쓰는 Google Workspace 계정이라면 **Internal**을 선택하고 5단계를 건너뛸 수 있습니다.
4. **Contact Information**에 이메일을 입력하고 **Next**를 클릭합니다. **Finish**에서 **I agree to the Google API Services User Data Policy**를 체크하고 **Continue**, **Create**를 차례로 클릭합니다.

이제 콘솔 왼쪽 위에 앱 이름이 표시됩니다.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-consent-audience-external.png" alt="Internal과 External 옵션 중 External이 선택된 Project configuration 마법사의 Audience 단계" class="img-large img-center" />

## 4단계 — Google Drive 범위 세 개 추가하기

1. **Data Access**를 클릭한 다음 **Add or remove scopes**를 클릭합니다.
2. **Manually add scopes**에 아래 범위 세 개를 붙여 넣고 **Add to table**, **Update**를 차례로 클릭합니다.
3. **Data Access** 페이지 아래쪽의 **Save**를 클릭합니다. 이 버튼을 누르지 않으면 범위가 저장되지 않습니다.

```
https://www.googleapis.com/auth/docs
https://www.googleapis.com/auth/drive
https://www.googleapis.com/auth/drive.metadata.readonly
```

이제 **Your sensitive scopes**와 **Your restricted scopes** 아래에 범위가 표시됩니다.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-data-access-manually-add-scopes.png" alt="Manually add scopes에 Google Drive 범위 세 개를 붙여 넣은 Update selected scopes 패널" class="img-large img-center" />

## 5단계 — 자신을 테스트 사용자로 추가하고 게시 상태 고르기

1. **Audience**를 클릭합니다. **Test users** 아래에서 **+ Add users**를 클릭합니다.
2. Drive를 연결할 모든 계정의 이메일을 입력하고 **Save**를 클릭합니다.

이제 **Publishing status**가 **Testing**으로 표시되고, 입력한 주소가 목록에 나타납니다.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-audience-add-test-users.png" alt="Publishing status가 Testing이고 Publish app 버튼이 회색으로 비활성화된 Audience 페이지, 테스트 사용자 한 명과 Save 버튼이 있는 Add users 패널" class="img-large img-center" />

2026년 12월 기준 Google의 [Manage App Audience](https://support.google.com/cloud/answer/15549945) 페이지는 두 게시 상태를 다음과 같이 설명합니다.

| | Testing | In production |
|---|---|---|
| 로그인할 수 있는 사용자 | 등록한 테스트 사용자만(최대 100명) | 모든 Google 계정 |
| 로그인 유지 기간 | 동의 후 7일, 갱신 토큰 포함 | 7일 만료 없음 |
| 로그인 시 경고 | 있음 | Google이 앱을 검증하기 전까지 있음 |
| 필요한 것 | 테스트 사용자 | **Branding** 페이지를 완성한 뒤 **Publish app** |

**Publish app**은 **Branding**에 애플리케이션 홈페이지, 개인정보처리방침 링크, 승인된 도메인을 입력하기 전까지 회색으로 비활성화되어 있습니다. 바로 쓸 수 있는 **Testing**으로 시작하고, 매주 다시 로그인하는 것이 번거로워지면 그때 게시하세요.

## 6단계 — Desktop app 클라이언트를 만들고 시크릿 저장하기

1. **Clients**를 클릭하고 클라이언트를 만듭니다. **Create OAuth client ID**에서 **Application type**을 **Desktop app**으로 설정하고, 기본 **Name**은 그대로 둔 채 **Create**를 클릭합니다.
2. **OAuth client created**에서 **Client ID**와 **Client secret**을 복사하거나 **Download JSON**을 클릭합니다. 그런 다음 **OK**를 클릭합니다.

이제 두 값을 브라우저 밖에 저장해 두었습니다.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-oauth-client-created.png" alt="Client ID, 가려진 Client secret, 시크릿을 다시 볼 수 없다는 경고, Download JSON과 OK 버튼이 있는 OAuth client created 대화 상자" class="img-large img-center" />

**OK**를 누르기 전에 복사하세요. 2026년 12월 기준 Google의 [Manage OAuth Clients](https://support.google.com/cloud/answer/15549257) 페이지는 시크릿을 "다시 보거나 접근할 수 없다"("will not be visible or accessible again")고 설명합니다. 잃어버렸다면 클라이언트에 새 시크릿을 추가하거나 새 클라이언트를 만드세요. 같은 페이지에 따르면 Google은 6개월 동안 사용하지 않은 클라이언트를 삭제합니다.

## 7단계 — RcloneView에 클라이언트 ID 입력하기

기존 리모트의 경우([리모트 설정 편집](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager#edit-remote-settings)):

1. **Remote Manager**의 리모트 카드에서 **Edit**을 클릭합니다.
2. **Show advanced options**를 클릭합니다.
3. **client_id**와 **client_secret**에 값을 붙여 넣고 **Save**를 클릭합니다.

새 리모트의 경우: **+ New Remote** › **Google Drive**를 선택하고 **Remote name**을 입력한 뒤, **Show advanced options**를 클릭해 두 값을 붙여 넣고 **Add Remote**를 클릭합니다.

이제 **client_id**에 값이 들어가는 즉시 안내가 사라집니다.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-client-id-entered.png" alt="client_id와 client_secret이 입력되어 공유 클라이언트 ID 안내가 사라진 Edit Google Drive 대화 상자" class="img-large img-center" />

## 8단계 — Google에 다시 로그인하기

공유 클라이언트 ID로 받은 토큰은 새 클라이언트 ID로 넘어가지 않습니다.

1. **Save**(또는 **Add Remote**)를 클릭하면 브라우저에 Google 로그인 페이지가 열립니다.
2. 5단계에서 추가한 테스트 사용자 계정을 선택합니다.
3. Google이 앱을 검증하지 않았다는 경고가 표시됩니다. 3단계에서 직접 만든 앱에 대한 경고입니다([Unverified apps](https://support.google.com/cloud/answer/7454865), 2026년 12월 기준). **Advanced**를 클릭한 다음 **Go to rclone (unsafe)**(여기에 입력한 **App name**이 표시됩니다)를 클릭하고 액세스를 허용합니다.
4. rclone의 성공 페이지가 나타나면 탭을 닫습니다.

이제 RcloneView에서 리모트가 다시 동작합니다. 터미널에서는 `rclone config reconnect gdrive:`가 같은 역할을 합니다([rclone 문서](https://rclone.org/commands/rclone_config_reconnect/)). 그래도 실패하면 같은 값으로 새 Google Drive 리모트를 추가(7단계)하고 기존 리모트를 삭제하세요. 한 브라우저에서 로그인 페이지가 실패할 때 다른 브라우저에서는 성공했다는 [포럼 사용자 보고](https://forum.rclone.org/t/token-creation-replacement-failing-google-drive/54279)도 있습니다.

## 제대로 됐는지 확인하기

1. 리모트에서 **Edit**을 다시 엽니다. 안내가 사라졌습니다.
2. Explorer 창에서 리모트를 엽니다. Drive 폴더 목록이 표시됩니다.
3. 터미널의 rclone이 다른 설정 파일을 쓰나요? Remote Manager의 **Where are my remotes saved?**가 RcloneView가 쓰는 `rclone.conf` 경로를 보여 줍니다. `--config`를 그 경로로 지정하면 `rclone config show gdrive:`에 `client_id`가 표시됩니다.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-no-notice.png" alt="저장 후 다시 열어 공유 클라이언트 ID 안내가 없는 Edit Google Drive 대화 상자" class="img-large img-center" />

<RvCta title="클라이언트 ID를 양식에 입력하세요" subtitle="RcloneView는 아직 rclone의 공유 클라이언트 ID를 쓰는 Google Drive 리모트를 알려 주고, rclone config 프롬프트 없이 client_id와 client_secret을 입력받습니다." bullets={["client_id가 없는 리모트에 안내 표시", "표준 rclone.conf 파일에 저장", "Windows, macOS, Linux에서 무료"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 더 나아가기

처음 하는 대용량 복사는 Google의 하루 750 GB 업로드 한도에서 멈출 수 있습니다. 이 한도는 사용자 단위로 계산되므로 자신의 클라이언트 ID를 써도 늘어나지 않습니다(2026년 12월 기준 Google의 [usage limits](https://developers.google.com/workspace/drive/api/guides/limits) 페이지는 이 한도를 Google Workspace 사용자 기준으로 설명합니다). RcloneView는 "Google Drive daily upload limit reached"와 함께 작업을 멈추고, 나중에 다시 실행하면 이미 복사한 파일은 건너뜁니다. 작업 예약(PLUS)으로 이 작업을 매일 다시 실행할 수 있습니다. **Simple** 예약에서 **Every day**를 선택하세요.

미디어를 재생하려면 **Media streaming** 종류로 리모트를 마운트합니다(마운트는 무료입니다). 이 창도 아직 공유 클라이언트 ID를 쓰는 리모트를 알려 줍니다. **Auto mount**(PLUS)는 시작할 때 다시 마운트합니다.

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-01.png" alt="Windows의 RcloneView Mount 창. Google Drive /Music에 Media streaming 종류가 선택되어 있고 마운트 위치는 M:이며, 리모트가 rclone의 공유 클라이언트 ID를 사용한다는 배너가 표시됨" class="img-large img-center" />

*클라이언트 ID를 설정하기 전 Windows 화면입니다. 마운트에 드라이브 문자 M:이 붙습니다. macOS와 Linux에서는 마운트 위치가 드라이브 문자가 아니라 폴더입니다.*

## 문제가 생길 때

출처: 2026년 12월 기준 Google 문서와 링크한 포럼 보고.

| 증상 | 원인 | 해결 |
|---|---|---|
| 브라우저에 `redirect_uri_mismatch` | 클라이언트가 **Desktop app** 클라이언트가 아니어서 rclone의 로컬 리디렉션 주소가 허용되지 않음([Google](https://developers.google.com/identity/protocols/oauth2/native-app)) | **Desktop app** 클라이언트를 만듭니다(6단계) |
| `Error 403: access_denied`, "can only be accessed by developer-approved testers"([사용자 보고](https://forum.rclone.org/t/google-api-client-will-not-authorize/33664)) | 앱이 **Testing** 상태인데 테스트 사용자가 아닌 계정으로 로그인함 | **Test users**에 그 계정을 추가합니다(5단계) |
| 일주일 동안 잘 되다가 `invalid_grant` | **Testing** 상태의 로그인은 7일 후 만료됨 | 다시 로그인하거나(`rclone config reconnect`, 또는 8단계처럼 리모트를 다시 추가) 앱을 게시합니다(5단계). [OAuth 토큰 만료 오류 해결하기](https://rcloneview.com/support/blog/fix-oauth-token-expired-cloud-sync-rcloneview)도 참고하세요 |
| `admin_policy_enforced`, 또는 "app is not approved by Advanced Protection"([사용자 보고](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005)) | Workspace 관리자 정책, 또는 Google 이외의 앱 대부분을 차단할 수 있는 고급 보호 프로그램(Advanced Protection)([Google](https://support.google.com/cloud/answer/15549945)) | 관리자에게 앱 허용을 요청하거나 다른 계정을 사용합니다 |
| `403 User Rate Limit Exceeded`, 또는 "Google Drive daily upload limit reached" | 서로 다른 두 한도: 사용자별 요청 한도([Google](https://developers.google.com/workspace/drive/api/guides/handle-errors)), 또는 하루 750 GB 업로드 한도 | **Number of file transfers**를 낮춥니다. 업로드 한도라면 24시간 뒤 다시 실행합니다. [Google Drive 403 오류 해결하기](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview)도 참고하세요 |

## 무료 기능과 PLUS 기능

- New Remote, Edit Remote, 공유 클라이언트 ID 안내: 무료.
- **Where are my remotes saved?**: 무료.
- **Media streaming**을 포함한 마운트: 무료.
- 작업 예약과 Auto mount: PLUS.
- Import remotes from a file: PLUS, 7일 체험 제공.

PLUS 기능은 14일 무료 체험에 포함되어 있습니다. [가격](https://rcloneview.com/src/pricing.html)을 확인하세요.

## 다음 단계

이 리모트로 할 복사나 동기화 작업을 설정하세요. [동기화 작업(Job) 만들기](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)에서 Dry Run을 포함한 작업 대화 상자를 단계별로 안내합니다.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료입니다.

**출처:** [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) · [Google: Manage App Audience](https://support.google.com/cloud/answer/15549945) · [Google: Manage OAuth Clients](https://support.google.com/cloud/answer/15549257) · [Google Drive API: Usage limits](https://developers.google.com/workspace/drive/api/guides/limits)

---

**관련 가이드:**

- [Google Drive 자체 클라이언트 ID 사용하기](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [RcloneView에서 리모트 스토리지 추가 및 관리하기](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Google Drive 403 오류와 속도 제한 해결하기: RcloneView 실전 가이드](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview)
- [RcloneView로 Windows & macOS에서 Google Drive를 로컬 드라이브로 마운트하기](https://rcloneview.com/support/blog/mount-google-drive-local-drive-rcloneview)
- [RcloneView로 Rclone Config 백업, 마이그레이션, 관리하는 방법](https://rcloneview.com/support/blog/backup-migrate-rclone-config-rcloneview)

<CloudSupportGrid />
