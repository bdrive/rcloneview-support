---
slug: need-admin-approval-onedrive-business-rclone-fix-rcloneview
title: "OneDrive for Business 연결 시 \"Need admin approval\" — 관리자 동의 또는 자체 앱으로 해결"
authors:
  - morgan
description: "OneDrive for Business를 rclone 또는 RcloneView에 연결할 때 나오는 \"Need admin approval\"을 해결합니다: 테넌트 관리자 동의, 또는 자체 Entra 앱 등록."
keywords:
  - 'OneDrive for Business 연결 시 "Need admin approval"'
  - rclone OneDrive Need admin approval
  - OneDrive for Business rclone 관리자 동의
  - Microsoft Entra 관리자 동의 부여 rclone
  - rclone OneDrive 자체 클라이언트 ID 테넌트
  - rclone onedrive auth_url token_url 테넌트 ID
  - OneDrive Business 앱 등록 단일 테넌트
  - 관리자 동의 워크플로 Approval required
  - RcloneView OneDrive for Business
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - microsoft-365
  - enterprise
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# OneDrive for Business 연결 시 "Need admin approval" — 관리자 동의 또는 자체 앱으로 해결

:::tip[빠른 답변]

- 이 메시지는 rclone이 아니라 Microsoft 365 테넌트에서 나옵니다. 사용자가 스스로 앱에 동의할 수 없게 되어 있는 것입니다. 테넌트 관리자가 앱에 동의를 부여하거나, 조직 자체 앱을 등록하고 그 ID를 건네주어야 합니다.
- 방법 A는 관리자 작업 한 번과 재시도 한 번입니다. 방법 B는 Microsoft Entra에서 짧은 앱 등록을 한 뒤 RcloneView의 **Show advanced options**에서 필드 네 개를 채우는 것이며, 터미널은 필요 없습니다.
- 리모트 추가, 탐색, 수동 Copy 또는 Sync 작업은 무료입니다. 이후 백업 예약은 작업 예약(PLUS)입니다.

:::

여러분이 IT 관리자이거나, 관리자에게 요청해야 하는 사람이라고 해 봅시다. 동료가 OneDrive for Business 리모트를 추가하자 브라우저에 Microsoft 로그인 화면이 열리는데, 동의 화면 대신 "Need admin approval"이 나타납니다. 같은 계정의 다른 앱은 잘 동작하니 rclone이 고장 난 것처럼 보입니다. 그렇지 않습니다. 테넌트의 동의 정책이 제 역할을 하고 있는 것이며, 해결책은 Microsoft Entra 관리 센터에 있습니다.

<!-- truncate -->

## "Need admin approval"의 의미

OneDrive 리모트에서 **Add Remote**를 클릭하면 rclone이 Microsoft OAuth 로그인을 열고 위임된 Microsoft Graph 권한을 요청합니다. rclone의 [OneDrive 문서](https://rclone.org/onedrive/)에 따르면 기본 요청 범위는 `Files.Read Files.ReadWrite Files.Read.All Files.ReadWrite.All Sites.Read.All offline_access`입니다. `client_id`를 설정하지 않으면 rclone은 모든 rclone 사용자가 공유하는 클라이언트 ID를 사용합니다.

2026년 12월 기준 Microsoft의 [동의 개요](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview)는, 사용자가 검증된 게시자의 앱이나 테넌트에 등록된 앱에만, 그리고 관리자가 낮은 영향으로 분류한 권한에만 동의하도록 하거나 아예 동의하지 못하게 하는 테넌트 설정을 설명합니다. 앱이나 권한이 이 정책을 벗어나면 사용자에게 "Need admin approval"이 표시됩니다. 관리자 동의 워크플로가 켜져 있으면 대신 **Request approval** 버튼이 있는 "Approval required" 페이지가 표시됩니다.

rclone 포럼의 한 사용자는 소속 대학의 관리자들이 Microsoft 측 변경으로 새 설정에는 승인이 필요해졌고, 이전에 승인된 리모트는 계속 동작한다고 했다고 [보고했습니다](https://forum.rclone.org/t/need-admin-approval-when-setting-up-onedrive-business/53092). 많은 관리자가 겪는 상황과 일치합니다. 기존 리모트는 괜찮고 새 리모트는 실패합니다.

RcloneView는 테넌트 정책을 우회할 수 없으며, 자체 Microsoft 앱 등록을 제공하지도 않습니다. 해결은 언제나 관리자의 결정입니다.

## 원인과 해결

| 원인 | 확인 방법 | 해결 |
|---|---|---|
| 테넌트에서 사용자 동의가 꺼져 있음 | 관리자: **Entra ID** > **Enterprise apps** > **Consent and permissions**에서 사용자가 동의할 수 없다고 표시됨 | 방법 A: 관리자가 테넌트 전체 동의를 부여, 또는 방법 B |
| 사용자가 검증된 게시자나 테넌트에 등록된 앱에만 동의할 수 있음 | 같은 페이지에 "verified publishers, for selected permissions" 옵션이 표시됨 | 방법 B: 자체 테넌트에 등록한 앱 |
| 요청한 권한이 낮은 영향으로 분류되어 있지 않음 | 동의 정책이 사용자 동의를 허용하지만 선택한 권한에만 허용 | 방법 A(관리자가 권한에 동의) 또는 관리자 동의를 부여한 방법 B |
| 자체 앱에 `Sites.Read.All`이 없음 | 앱의 **API permissions**에 해당 권한이 없음 | 권한을 추가하거나, **Show advanced options**에서 rclone의 `disable_site_permission`을 `true`로 설정 ([rclone 문서](https://rclone.org/onedrive/)) |

## 단계별 해결

### 1단계 — 오류를 재현하고 페이지 내용을 기록하기

1. RcloneView에서 **Remote** 탭을 열고 **+ New Remote**를 클릭한 뒤 **Microsoft OneDrive**를 선택합니다.
2. **Remote name**을 입력합니다. 예: `Work OneDrive`.
3. **Add Remote**를 클릭합니다. 브라우저에 Microsoft 로그인 페이지가 열립니다.

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-01.png" alt="리모트 이름 Work OneDrive, Show advanced options, Cancel 및 Add Remote 버튼이 있는 Add Microsoft OneDrive 양식" class="img-large img-center" />

4. 회사 계정으로 로그인합니다. 이제 "Need admin approval"이 보이거나, 테넌트가 관리자 동의 워크플로를 사용한다면 "Approval required"가 보입니다. 후자의 경우 사유를 입력하고 **Request approval**을 클릭하면 검토자에게 이메일이 전송됩니다.

관리자에게 페이지 스크린샷을 보내세요. 관리자는 페이지에 표시된 앱 이름이 필요합니다.

### 2단계 — 방법 A: 관리자가 테넌트 전체 동의를 부여

다음 단계는 2026년 12월 기준 Microsoft의 [관리자 동의 부여](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent) 가이드를 따릅니다. 관리자에게는 최소한 Cloud Application Administrator 역할이 필요합니다.

1. Microsoft Entra 관리 센터에 로그인합니다.
2. **Entra ID** > **Enterprise apps** > **All applications**로 이동해 1단계에서 확인한 앱 이름을 검색합니다. 앱은 테넌트에 이미 프로비저닝된 경우에만 표시됩니다. 예를 들어 사용자가 동의한 적이 있는 경우입니다.
3. 앱을 열고 **Security** 아래의 **Permissions**를 선택해 목록을 검토한 뒤 **Grant admin consent**를 클릭합니다.
4. 워크플로를 통해 요청이 들어왔다면, 관리자는 대기 중인 요청에서 대신 승인할 수 있습니다([관리자 동의 요청 검토](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/review-admin-consent-requests)).

많은 조직은 모든 rclone 사용자가 공유하는 클라이언트 ID를 가진 앱에는 동의하지 않습니다. 거절당했다면 방법 B를 사용하세요.

### 3단계 — 방법 B: 조직 자체 앱 등록

관리자는 rclone의 [Creating Client ID for OneDrive Business](https://rclone.org/onedrive/) 절차에 따라 자체 테넌트에 앱을 만듭니다.

1. Azure 포털에서 **App registration**을 열고 앱을 만듭니다. 계정 유형은 **Accounts in this organizational directory only**(Single tenant)를 선택합니다.
2. **Redirect URI**에서 **Web**을 선택하고 `http://localhost:53682/`를 입력합니다. **Register**를 클릭하고 **Application (client) ID**를 복사합니다.
3. **Certificates & secrets**에서 **New client secret**을 클릭하고 만료 기간을 정한 뒤 시크릿 **Value**를 바로 복사합니다. 나중에는 다시 볼 수 없습니다.
4. **API permissions**에서 **Add a permission** > **Microsoft Graph** > 위임된 권한을 클릭하고 `Files.Read`, `Files.ReadWrite`, `Files.Read.All`, `Files.ReadWrite.All`, `offline_access`, `User.Read`, `Sites.Read.All`을 추가합니다.
5. 같은 **API permissions**에서 **Grant admin consent**를 클릭해 사용자에게 다시 묻지 않도록 합니다.
6. 테넌트 ID(조직의 디렉터리 ID)를 기록합니다.

이제 클라이언트 ID, 클라이언트 시크릿, 테넌트 ID, 그리고 앱에 부여된 동의, 이렇게 네 가지가 준비되었습니다.

### 4단계 — 방법 B: RcloneView에 앱 정보 입력

1. 새 리모트라면: **Remote** 탭 > **+ New Remote** > **Microsoft OneDrive**에서 **Remote name**을 입력하고 **Show advanced options**를 클릭합니다. 이미 있는 리모트라면: **Remote** 탭 > **Remote Manager**에서 해당 카드의 **Edit**를 클릭한 뒤 **Show advanced options**를 클릭합니다([Edit Remote Settings](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager) 참고).
2. 필드를 채웁니다.

```
client_id     = <Application (client) ID>
client_secret = <client secret Value>
auth_url      = https://login.microsoftonline.com/<TENANT_ID>/oauth2/v2.0/authorize
token_url     = https://login.microsoftonline.com/<TENANT_ID>/oauth2/v2.0/token
```

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-02.png" alt="고급 옵션이 표시된 Add Microsoft OneDrive: client_id, client_secret, token, auth_url, token_url, client_credentials, region 필드" class="img-large img-center" />

3. **Add Remote**를 클릭하고(기존 리모트라면 **Edit Remote** 대화상자를 저장) 브라우저에서 회사 계정으로 로그인합니다.

이제 자체 앱의 동의 화면이 보이거나, 3단계에서 관리자가 동의를 부여했다면 아무 프롬프트도 나타나지 않고, 새 리모트가 Explorer 창에 열립니다.

이 양식은 `rclone config`가 채우는 것과 같은 양식이므로 같은 `rclone.conf`를 기록합니다. 차이는 순서대로 프롬프트에 답하는 대신 이름이 붙은 필드에 값을 입력한다는 점입니다.

## 해결되었는지 확인하기

1. Explorer 창에서 OneDrive 리모트를 열고 폴더 몇 개를 탐색합니다. 경로 표시줄(breadcrumb)에 드라이브의 여유 공간이 표시됩니다.
2. 작은 테스트를 실행합니다. **Home** 탭에서 **Copy**를 클릭하고 로컬 폴더를 소스로, OneDrive의 테스트 폴더를 대상으로 고른 뒤 **Dry run**을 클릭합니다. 미리 보기에 전송될 항목이 나열됩니다. 실제로 복사하려면 **Run**을 클릭합니다.
3. 창 아래쪽의 **Transferring** 탭을 지켜봅니다. 복사가 끝나면 **Completed at** 시간이 표시됩니다.

<RvCta title="동의는 한 번 해결하고, 그다음은 자동화" subtitle="RcloneView는 테넌트 ID, 클라이언트 ID, 시크릿을 양식 필드 네 개로 바꾸고, 같은 창에서 OneDrive 백업 작업을 실행합니다." bullets={["client_id, auth_url, token_url 고급 필드", "복사할 때마다 Dry run 미리 보기", "작업 예약(PLUS)으로 매일 밤 실행"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 다음에 다시 겪지 않으려면

- **클라이언트 시크릿의 만료일을 관리하세요.** 시크릿이 만료되면 로그인이 다시 실패합니다. 만료일을 팀 캘린더에 넣고 **Edit** > **Show advanced options**에서 교체하세요.
- **미러링 전에 미리 보세요.** Dry run은 무료입니다. 작업의 소스나 대상을 바꿀 때마다 사용하세요.
- **백업을 예약하세요.** 작업 예약(PLUS — 14일 무료 체험에 포함)은 작업 대화상자의 **Scheduling** 단계에서 작업을 매일 실행합니다. [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)을 참고하세요.
- **실패하면 알림을 받으세요.** 자체 SMTP 서버를 통한 이메일 알림은 무료입니다. RcloneView Email Relay(PLUS)는 SMTP 설정 없이 알림을 보냅니다.

## 자주 묻는 질문

**관리자 없이 이 프롬프트를 피할 수 있나요?** 일반적인 로그인으로는 안 됩니다. 누가 동의할 수 있는지는 테넌트가 결정하며, RcloneView는 이를 바꿀 수 없습니다.

**제 계정의 다른 앱은 왜 계속 동작하나요?** 그 앱들은 이전에 본인이나 관리자가 동의했거나, 더 적은 권한을 요청합니다. 동의는 앱별로 이루어집니다.

**관리자가 각 사용자의 로그인 없이 모든 사용자의 OneDrive를 백업할 수 있나요?** rclone은 Graph 애플리케이션 권한을 사용하는 OAuth 클라이언트 자격 증명 흐름을 지원합니다. 고급 옵션에서 `client_credentials`를 `true`로 설정하고 `tenant`를 입력한 뒤, 각 사용자의 `drive_id`를 지정합니다. rclone 문서는 설정 방법을 설명하면서, 클라이언트 ID와 시크릿을 가진 사람은 누구나 해당 파일에 접근할 수 있다고 경고합니다.

## 그래도 해결되지 않는다면

로그를 수집하세요. **Settings** > **Embedded Rclone**에서 **Enable rclone Logging**을 켜고 **Log level**을 `DEBUG`로 설정한 뒤, 내장 rclone을 재시작하고 리모트를 다시 추가한 다음 **Open log folder**로 파일을 찾습니다. 시크릿을 지운 뒤 [RcloneView 포럼](https://forum.rcloneview.com)에 올려 주세요.

## 무료 기능과 PLUS가 필요한 기능

- New Remote, Edit Remote 및 고급 옵션: 무료.
- 수동으로 실행하는 Copy 및 Sync 작업, Dry run: 무료.
- 자체 SMTP를 통한 이메일 알림: 무료.
- 작업 예약: PLUS.
- RcloneView Email Relay: PLUS.

PLUS 기능은 14일 무료 체험에 포함되어 있습니다. [가격](https://rcloneview.com/src/pricing.html)을 확인하세요.

## 다음 단계

리모트가 연결되었으면 백업 자체를 설정하세요. [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)에서 작업 대화상자를 단계별로 안내합니다.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [rclone: OneDrive](https://rclone.org/onedrive/) · [Microsoft: 사용자 및 관리자 동의 개요](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview) · [Microsoft: 테넌트 전체 관리자 동의 부여](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent) · [Microsoft: 관리자 동의 워크플로 구성](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-admin-consent-workflow)

---

**관련 가이드:**

- [자동 로그인 (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [RcloneView에서 원격 스토리지 추가 및 관리](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Microsoft 365 비즈니스 사용자를 위한 SharePoint](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-sharepoint-for-business)
- [RcloneView로 OneDrive 파일 관리 및 클라우드 동기화](https://rcloneview.com/support/blog/manage-onedrive-cloud-sync-backup-rcloneview)
- [OneDrive를 AWS S3로 동기화 — RcloneView로 하는 기업용 클라우드 간 백업](https://rcloneview.com/support/blog/sync-onedrive-to-s3-enterprise-backup-rcloneview)
- [OneDrive 공유 폴더 동기화 오류 해결 — RcloneView로 해결하기](https://rcloneview.com/support/blog/fix-onedrive-shared-folder-sync-errors-rcloneview)

<CloudSupportGrid />
