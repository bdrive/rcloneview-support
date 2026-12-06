---
slug: google-drive-slow-with-rclone-shared-client-id-fix-rcloneview
title: "rclone에서 Google Drive가 느리거나 403이 뜨나요? 원인은 아마 Client ID입니다 — Plex와 Jellyfin용 해결법"
authors:
  - tayson
description: "Plex나 Jellyfin에서 rclone으로 연결한 Google Drive가 느리거나 403이 뜨나요? 두 가지 403 원인을 구분하고, RcloneView에서 자신의 client ID를 설정한 뒤 스트리밍용으로 다시 마운트하세요."
keywords:
  - "rclone에서 Google Drive가 느리거나 403"
  - rclone 공용 client ID 느림
  - rclone Google Drive 403 rateLimitExceeded
  - userRateLimitExceeded Google Drive 업로드
  - Plex Google Drive rclone 마운트 느림
  - Jellyfin Google Drive rclone 403
  - rclone 자체 client_id Google Drive
  - RcloneView Media streaming 마운트
  - Google Drive 하루 750 GB 업로드 한도
  - RcloneView Google Drive client ID
tags:
  - RcloneView
  - google-drive
  - plex
  - mount
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# rclone에서 Google Drive가 느리거나 403이 뜨나요? 원인은 아마 Client ID입니다 — Plex와 Jellyfin용 해결법

:::tip[빠른 답변]

- Plex나 Jellyfin이 마운트된 Google Drive를 스캔할 때 폴더 목록이 매우 느리거나 403으로 실패한다면, 그 리모트는 거의 확실히 rclone의 공용 client ID를 쓰고 있습니다. 자신의 `client_id`와 `client_secret`을 넣고, 다시 로그인한 뒤, 다시 마운트하세요.
- 터미널 없이 5단계: Google Cloud 콘솔에서 1단계, RcloneView 1.7 이상에서 4단계입니다.
- 대량 업로드 중에만 나타나는 403(`userRateLimitExceeded`, 또는 하루 750 GB 한도)은 다른 한도입니다. 자신의 client ID로도 풀리지 않습니다.
- client ID 안내, Edit Remote, 마운트(**Media streaming** 포함)는 무료입니다. Auto mount(PLUS)는 재부팅 후 드라이브를 다시 연결합니다.

:::

영화 라이브러리가 Google Drive에 있고, Plex나 Jellyfin이 읽을 수 있도록 rclone으로 마운트해 두었습니다. 그런데 요즘 라이브러리 스캔이 한참 걸리고, 포스터가 하나씩 느리게 뜨며, 서버 로그에 403 오류가 보입니다. 캐시 설정을 손보기 전에, 그 리모트가 어떤 client ID로 로그인하는지 먼저 확인하세요.

<!-- truncate -->

## 시작하기 전에

- Windows, macOS 또는 Linux의 RcloneView 1.7 이상, 그리고 이미 추가된 Google Drive 리모트.
- Google Cloud 콘솔용 Google 계정. Drive 소유자일 필요는 없습니다.
- 작업하는 동안 Plex나 Jellyfin 스캔을 멈추세요. 리모트가 Google에 다시 로그인해야 하고, 5단계에서 라이브러리를 다시 마운트합니다.
- Windows 마운트에는 WinFsp, Linux 마운트에는 FUSE(fuse3 권장)가 필요합니다.

## 1단계 — 어떤 403인지 확인하기

Google Drive는 서로 다른 두 한도에 대해 403을 반환합니다. Google의 [오류 참조 문서](https://developers.google.com/workspace/drive/api/guides/handle-errors)(2026년 12월 기준)는 이를 구분합니다. `rateLimitExceeded`는 *프로젝트*의 속도 한도에 도달했다는 뜻이고, `userRateLimitExceeded`는 *사용자별* 한도에 도달했다는 뜻입니다.

| 발생 시점 | 가능한 원인 | 자신의 client ID로 해결되나요? |
|---|---|---|
| 연결, 폴더 목록, 라이브러리 스캔, 마운트 열기 | 리모트가 rclone의 공용 client ID를 사용하므로, 그 "프로젝트" 할당량을 `client_id`를 비워 둔 모든 rclone 사용자가 함께 씁니다 | 예 |
| 새 미디어를 대량으로 업로드할 때 | `userRateLimitExceeded`, 또는 계정의 하루 750 GB 업로드 한도 | 아니요 — 기다렸다가 다시 실행 |

리모트를 확인하려면:

1. **Remote** 탭에서 **Remote Manager**를 클릭한 다음, Google Drive 리모트 카드의 **Edit**를 클릭합니다.
2. 대화 상자 위쪽을 봅니다. 이 리모트가 느리거나 403을 반환할 수 있는 rclone의 공용 client ID를 사용한다는 안내와 **How to create your own client ID** 링크가 표시됩니다.

이제 어느 경우인지 알 수 있습니다. 안내가 있고 스캔 중에 문제가 생긴다면 2단계로 진행하세요. 안내가 없고 업로드 중에만 오류가 난다면 "실패할 때"로 건너뛰세요.

client ID 없이 Google Drive 리모트를 만들 때 **Add Google Drive** 대화 상자에도 같은 안내가 표시됩니다:

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="Windows의 RcloneView Add Google Drive 대화 상자. 리모트가 rclone의 공용 client ID를 사용한다는 안내, How to create your own client ID 링크, 리모트 이름 Team Drive가 보입니다" class="img-large img-center" />

지금 이것이 중요한 이유: rclone [문서](https://rclone.org/drive/#making-your-own-client-id)에 따르면 공용 client ID는 폐지될 예정이며, 2026년 11월 26일 rclone 개발자는 [rclone 포럼에서](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) Google이 대신 2027년 4월 1일부터 이를 강하게 속도 제한할 것이라고 알렸습니다. 수천 개의 폴더를 스캔하는 미디어 서버가 가장 먼저 영향을 받습니다.

## 2단계 — Google Cloud 콘솔에서 client ID 만들기

스크린샷이 포함된 전체 안내는 가이드 [자신의 Google Drive Client ID 사용하기](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)에 있습니다. 2026년 12월 기준 콘솔 레이블로 정리한 요약은 다음과 같습니다:

1. [Google Cloud 콘솔](https://console.cloud.google.com/)에서 프로젝트를 만들고 **Google Drive API**를 사용 설정합니다.
2. **APIs & Services** › **Credentials**에서 **Configure consent screen**을 클릭한 다음 **Get started**를 클릭합니다. **App name**을 입력하고, **Audience**에서 **External**을 선택한 뒤 **Create**를 클릭합니다.
3. **Data Access**에서 **Add or remove scopes**를 클릭하고 `https://www.googleapis.com/auth/docs`, `https://www.googleapis.com/auth/drive`, `https://www.googleapis.com/auth/drive.metadata.readonly`를 추가합니다. **Save**를 클릭합니다.
4. **Audience**에서 Drive를 소유한 Google 계정을 테스트 사용자로 추가합니다.
5. **Clients**에서 **Application type**이 **Desktop app**인 클라이언트를 만듭니다. **OK**를 클릭하기 전에 **Client ID**와 **Client secret**을 복사하세요. 보안 비밀은 다시 볼 수 없습니다.

이제 두 값을 안전한 곳에 저장해 두었을 것입니다.

미디어 서버는 무인으로 동작하므로 게시 상태에 주의하세요. [rclone 문서](https://rclone.org/drive/#making-your-own-client-id)에 따르면(2026년 12월 기준) **Testing** 상태로 둔 앱은 로그인 권한이 일주일 후 만료됩니다. 몇 달 동안 계속 읽어야 하는 서버라면 앱을 게시하거나, 매주 다시 로그인할 계획을 세우세요.

## 3단계 — 리모트에 client ID 붙여넣기

1. **Remote Manager**를 열고 리모트의 **Edit**를 다시 클릭합니다.
2. **Show advanced options**를 클릭합니다.
3. client ID를 **client_id**에, 보안 비밀을 **client_secret**에 붙여넣습니다.
4. **Save**를 클릭합니다.

**client_id**에 값이 들어가는 즉시 공용 client ID 안내가 사라지는 것을 볼 수 있습니다. RcloneView는 두 값을 `rclone.conf`에 기록하므로, 같은 설정 파일을 쓰는 rclone 명령줄도 이 값을 그대로 사용합니다.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-client-id-entered.png" alt="client_id와 client_secret이 입력되고 공용 client ID 안내가 사라진 Edit Google Drive 대화 상자" class="img-large img-center" />

## 4단계 — Google에 다시 로그인하기

공용 client ID로 발급된 토큰은 자신의 client ID에서는 작동하지 않습니다.

1. **Save** 후 브라우저에 Google 로그인 페이지가 열립니다. 테스트 사용자로 추가한 계정을 선택합니다.
2. Google이 앱을 확인하지 않았다고 경고합니다. 2단계에서 만든 그 앱입니다. **Advanced**를 클릭한 다음 앱으로 계속하는 링크를 클릭하고 액세스를 허용합니다.
3. rclone의 성공 페이지가 나타나면 탭을 닫습니다.

이제 Explorer 창에서 리모트를 열어 라이브러리 폴더를 볼 수 있습니다. 기존 리모트가 계속 실패하면 **Remote** 탭에서 **+ New Remote**를 클릭하고, 프로바이더 목록에서 **Google Drive**를 고르고, **Remote name**을 입력하고, **Show advanced options**를 열어 같은 두 값을 붙여넣은 뒤 **Add Remote**를 클릭하세요. 그런 다음 기존 리모트를 삭제합니다.

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-01.png" alt="Windows의 RcloneView New Remote 대화 상자. 프로바이더 목록과 카테고리 탭이 보입니다" class="img-large img-center" />

## 5단계 — 스트리밍용으로 라이브러리 다시 마운트하기

1. **Remote** 탭에서 **Mount Manager**를 클릭합니다. 이 리모트의 기존 마운트가 실행 중이면 먼저 마운트 해제합니다.
2. **New mount**를 클릭하고 **Browse**로 리모트와 라이브러리 폴더(예: `/Movies`)를 고릅니다.
3. **Standard** 대신 **Media streaming** 카드를 선택합니다. Plex, Jellyfin, 동영상 플레이어에 맞는 캐시와 미리 읽기 값을 채우고, 읽기 전용으로 마운트하며, 최대 캐시 크기를 디스크 여유 공간에 맞춰 정합니다.
4. **Mount location**을 확인합니다. Windows에서는 드라이브 문자, macOS와 Linux에서는 폴더입니다.
5. **Save and mount**를 클릭합니다.

이제 Mount Manager에서 마운트가 "Media streaming" 태그와 함께 **Mounted**로 표시됩니다. Plex나 Jellyfin 라이브러리를 그 드라이브 문자나 폴더로 지정하세요.

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-01.png" alt="Windows의 RcloneView Mount 창. Google Drive /Music에 Media streaming 종류가 선택되어 있고, 마운트 위치는 드라이브 M:이며, 리모트에 아직 client_id가 없어 공용 client ID 띠가 여전히 표시됩니다" class="img-large img-center" />

*client ID를 설정하기 전에 찍은 Windows 스크린샷입니다. 마운트에 드라이브 문자 M:이 할당됩니다. macOS와 Linux에서는 마운트 위치가 드라이브 문자가 아니라 폴더이며, macOS는 Media streaming에 항상 nfsmount를 사용합니다.*

## 제대로 됐는지 확인하기

1. 리모트의 **Edit**를 다시 엽니다. 공용 client ID 안내가 없어야 합니다.
2. 파일 관리자에서 마운트를 열고 폴더 몇 개를 둘러봅니다.
3. 라이브러리 스캔을 시작합니다. Mount Manager를 지켜보세요. 행이 계속 **Mounted**여야 합니다. **Error** 상태는 rclone의 이유와 함께 **Remount** 버튼을 보여 줍니다.

<RvCta title="Client ID를 고친 다음 스트리밍하세요" subtitle="RcloneView는 어떤 Google Drive 리모트가 아직 rclone의 공용 client ID를 쓰는지 보여 주고, 고친 리모트를 스트리밍에 맞는 캐시 값으로 마운트합니다." bullets={["client_id가 비어 있는 리모트에 안내 표시", "Media streaming 마운트 종류, 무료", "시작 시 Auto mount (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 더 나아가기

미디어 서버는 재부팅되기 마련이고, 드라이브가 돌아오지 않으면 Plex는 빈 폴더를 보게 됩니다. **Auto mount**(PLUS — 14일 무료 체험에 포함)는 RcloneView가 시작될 때 라이브러리를 다시 마운트합니다. 마운트 설정에서 켜면, 연결되어 있어야 하는데 연결되지 않은 마운트를 Mount Manager가 **Disconnected**로 표시합니다.

새로 받은 파일을 정기적으로 Drive에 복사한다면, Batch Jobs(PLUS, 별도의 7일 체험)에 "Media server automation (Plex/Jellyfin)" 템플릿이 있습니다.

## 실패할 때

| 증상 | 원인 | 해결 |
|---|---|---|
| 업로드 중 `403 User Rate Limit Exceeded` | 사용자별 한도([Google](https://developers.google.com/workspace/drive/api/guides/handle-errors)) | 작업의 Advanced Settings에서 **Number of file transfers**를 낮추고 나중에 다시 실행하세요. [Google Drive 403 오류 해결](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview) 참고 |
| "Google Drive daily upload limit reached" | 사용자당 하루 750 GB([Google](https://developers.google.com/workspace/drive/api/guides/limits), Workspace 사용자 기준으로 명시) | 24시간 후 다시 실행하세요. RcloneView는 이미 복사된 파일을 건너뜁니다 |
| 일주일 동안 잘 되다가 로그인 오류 | 앱이 **Testing** 상태: 권한이 일주일 후 만료 | 다시 로그인하거나 앱을 게시하세요 |
| 브라우저에 `redirect_uri_mismatch` | 클라이언트가 **Desktop app** 클라이언트가 아님 | [redirect_uri_mismatch 해결](https://rcloneview.com/support/blog/google-access-blocked-app-request-is-invalid-redirect-uri-rcloneview) 참고 |
| 재생이 끊기고 캐시 디스크가 가득 참 | 디스크에 비해 캐시가 너무 큼 | [VFS 캐시 디스크 가득 참 오류 해결](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview) 참고 |

## FAQ

**client ID 하나를 여러 리모트에 쓸 수 있나요?** 네. 각 리모트가 그 ID로 다시 로그인해야 합니다.

**그냥 캐시를 늘리면 안 되나요?** 캐시는 이미 연 파일을 읽을 때 도움이 됩니다. 스캔은 API로 폴더 목록을 가져오고, 그 요청은 client ID의 할당량에 포함됩니다.

**Media streaming에서 Plex가 파일을 쓸 수 있나요?** 아니요. 읽기 전용으로 마운트됩니다. 업로드에는 **Standard** 마운트나 복사 작업을 사용하세요.

## 무료 기능과 PLUS가 필요한 기능

- 공용 client ID 안내, New Remote와 Edit Remote: 무료.
- **Media streaming** 종류를 포함한 마운트와 Mount Manager: 무료.
- Auto mount: PLUS.
- Batch Jobs: PLUS, 7일 체험 제공.

PLUS 기능은 14일 무료 체험에 포함되어 있습니다. [가격](https://rcloneview.com/src/pricing.html)을 확인하세요.

## 다음 단계

client ID를 설정하고 라이브러리를 마운트했다면 재생을 다듬으세요. [클라우드 스토리지를 로컬 드라이브로 마운트하기](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)에서 Mount Manager와 트레이 메뉴를 다룹니다.

같은 라이브러리를 휴대폰에서도 보고 싶나요? RcloneView Mobile은 68개 클라우드에서 무료로 탐색과 전송을 하고, PLUS로 스트리밍, 동기화, 사진 백업, 공간 확보를 더합니다: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753). [RcloneView Mobile: 자신의 클라우드로 백업, 스트리밍, 동기화](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)를 참고하세요.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [rclone: 자신의 client_id 만들기](https://rclone.org/drive/#making-your-own-client-id) · [Google Drive API: 오류 해결](https://developers.google.com/workspace/drive/api/guides/handle-errors) · [Google Drive API: 사용량 한도](https://developers.google.com/workspace/drive/api/guides/limits) · [rclone 포럼: client ID 공지](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**관련 가이드:**

- [자신의 Google Drive Client ID 사용하기](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [rclone용 Google Drive client ID 만들기 — 단계별 안내](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)
- [RcloneView로 Plex 버퍼링 해결](https://rcloneview.com/support/blog/plex-buffering-fix-rcloneview)
- [VFS 캐시 디스크 가득 참 오류 해결](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview)

<CloudSupportGrid />
