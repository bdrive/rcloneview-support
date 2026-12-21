---
slug: you-are-already-syncing-a-personal-onedrive-on-this-computer-two-accounts-rcloneview
title: "\"You are already syncing a personal OneDrive on this computer\" — 그래도 두 번째 개인 OneDrive 열기"
authors:
  - jay
description: "\"You are already syncing a personal OneDrive on this computer\" 해결: 두 번째 개인 OneDrive를 RcloneView에 별도 리모트로 추가하고 드라이브로 마운트하세요."
keywords:
  - '"You are already syncing a personal OneDrive on this computer" - 그래도 두 번째 개인 OneDrive 열기'
  - 한 PC에서 개인 OneDrive 계정 두 개 사용
  - Windows에서 두 번째 개인 OneDrive 계정
  - OneDrive 개인 계정은 하나만
  - 두 번째 OneDrive를 드라이브 문자로 마운트
  - OneDrive 계정 두 개를 동시에 열기
  - rclone OneDrive 마운트 Windows
  - RcloneView OneDrive 마운트
  - OneDrive 데스크톱 여러 Microsoft 계정
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - mount
  - windows
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# "You are already syncing a personal OneDrive on this computer" — 그래도 두 번째 개인 OneDrive 열기

:::tip[빠른 답변]

- OneDrive 앱은 사용자당 개인 Microsoft 계정을 하나만 받습니다. 앱은 그대로 두고, 두 번째 개인 계정을 RcloneView에 별도의 OneDrive 리모트로 추가한 뒤 다른 드라이브 문자로 마운트하세요.
- 두 단계, 클릭 열 번 정도: 두 번째 계정의 브라우저 로그인, 그리고 마운트. 두 번째 계정의 비밀번호와 비어 있는 드라이브 문자가 필요합니다. 터미널은 필요 없습니다.
- 리모트 추가와 수동 마운트는 Free입니다. 앱이 시작될 때마다 자동으로 다시 마운트하는 것은 Auto mount(PLUS)입니다.

:::

개인 Microsoft 계정이 두 개 있습니다. 몇 년 치 가족 사진이 들어 있는 예전 Hotmail 주소와 지금 쓰는 Outlook.com 계정일 수도 있습니다. OneDrive 앱은 이미 그중 하나를 쓰고 있습니다. 두 번째 계정을 추가하려 하면 OneDrive가 "You are already syncing a personal OneDrive on this computer"라며 막고, 계정을 바꾸려면 첫 번째 계정의 연결을 끊어야 합니다.

<!-- truncate -->

## "You are already syncing a personal OneDrive on this computer"의 의미

이 메시지는 OneDrive 데스크톱 앱에서 **Settings** > **Account** > **Add an account**를 열고 두 번째 개인 Microsoft 계정으로 로그인할 때 나타납니다. 고장 난 것은 없습니다. 2026년 12월 기준 Microsoft의 [계정 추가](https://support.microsoft.com/en-gb/topic/6b5e7a12-2d19-4438-89f4-bc8f4ba74d23) 페이지는 회사 또는 학교 계정은 여러 개 둘 수 있지만 "개인 OneDrive 계정은 하나만" 가능하다고 설명하며, 이는 Windows와 Mac 모두 같습니다.

RcloneView는 OneDrive 앱이나 그 제한을 바꾸지 않습니다. rclone 자체의 OneDrive 백엔드로 OneDrive와 통신하므로, 추가하는 계정마다 자체 로그인을 가진 별도의 리모트가 됩니다. 개인 계정 두 개는 나란히 놓인 리모트 두 개이고, 각각 자기 드라이브로 마운트할 수 있습니다.

## 원인과 해결

| 원인 | 확인 방법 | 해결 |
|---|---|---|
| OneDrive 앱에 이미 개인 계정이 있음 | OneDrive **Settings** > **Account**에 개인 계정이 표시됨 | 그대로 두세요. 두 번째 계정을 RcloneView에 추가하고 마운트합니다(아래 단계) |
| 두 계정을 동시에 파일 탐색기에서 써야 함 | 하루 종일 Windows 사용자나 브라우저 탭을 전환함 | 두 번째 계정을 `O:` 같은 자체 드라이브 문자로 마운트 |
| 두 번째 계정의 파일을 오프라인으로 써야 함 | 인터넷이 없는 곳에서 노트북으로 작업함 | 마운트는 필요할 때 파일을 가져옵니다. 대신 Sync 작업으로 필요한 폴더를 로컬 폴더에 복사하세요(FAQ 참조) |
| 두 번째 계정을 가끔만 열어 봄 | 한 달에 몇 번 내려받는 정도 | 비공개 브라우저 창에서 onedrive.com이면 충분합니다. 설정이 필요 없습니다 |

## 단계별 해결

이 단계는 가이드 [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)과 [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)를 따릅니다. Windows, macOS 또는 Linux에서 RcloneView 1.7 이상이 필요하며, 스크린샷은 Windows 화면입니다.

### 1단계 — 브라우저에서 첫 번째 계정 로그아웃

1. 기본 브라우저를 열고 onedrive.com으로 이동합니다.
2. OneDrive 앱이 이미 쓰는 계정이 보이면 로그아웃합니다.

이제 계정이 채워지지 않은 Microsoft 로그인 페이지가 보여야 합니다. RcloneView는 기본 브라우저에서 로그인을 열기 때문에, 아직 로그인된 브라우저는 그냥 첫 번째 계정으로 진행해 버릴 수 있어서 중요합니다.

### 2단계 — 두 번째 개인 계정을 새 리모트로 추가

1. RcloneView에서 **Remote** 탭을 열고 **New Remote**를 클릭합니다.
2. 프로바이더 목록에서 **Microsoft OneDrive**를 선택합니다. **personal** 탭으로 목록을 좁힐 수 있습니다.

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-01.png" alt="Windows의 RcloneView New Remote 프로바이더 목록과 all, personal, s3_compatible, servers, virtual, business 카테고리 탭" class="img-large img-center" />

3. **Remote name**에 계정을 구분할 수 있는 이름을 입력합니다. 예: `OneDrive-Family`. **Show advanced options**는 닫아 둡니다.
4. **Add Remote**를 클릭합니다. 브라우저에서 Microsoft 로그인 페이지가 열립니다.
5. **두 번째** 개인 계정으로 로그인하고 권한을 허용합니다.

이제 RcloneView의 탐색기 창에 `OneDrive-Family`가 열려 두 번째 계정의 폴더가 보여야 합니다. OneDrive 앱의 첫 번째 계정은 그대로입니다.

### 3단계 — 두 번째 계정을 빈 드라이브 문자에 마운트

1. `OneDrive-Family` 창에서 드라이브의 최상위로 쓸 폴더를 열거나, 계정 전체를 쓰려면 루트에 그대로 있습니다.
2. 창 도구 모음의 **Mount folder** 아이콘을 클릭합니다. 리모트 경로가 채워진 마운트 창이 열립니다.
3. **Standard** 카드("For opening and saving files, such as documents and photos")를 선택합니다.
4. **Mount location**을 열고 사용 중이 아닌 문자를 고릅니다. 예: `O:`. 로컬 디스크와 다른 마운트가 이미 쓰는 문자는 목록에 표시됩니다.

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-02.png" alt="Windows의 Mount location 드롭다운에 드라이브 문자가 나열되고, C:와 D:는 로컬 드라이브, M:은 Google Drive 마운트가 이미 사용 중" class="img-large img-center" />

5. **Volume name**에 `OneDrive Family`를 입력해 파일 탐색기에 읽기 쉬운 이름이 보이게 합니다.
6. **Save and mount**를 클릭합니다.

이제 파일 탐색기에서 일반 OneDrive 폴더 옆에 `O:`가 보여야 합니다. macOS와 Linux에서는 **Mount location**이 문자가 아닌 폴더 경로이므로 **Browse**로 빈 폴더를 고르세요.

**Cache mode**는 기본값 `writes`로 둡니다. 여는 파일은 필요할 때 클라우드에서 가져오고, 저장하는 파일은 먼저 로컬 캐시에 쓴 뒤 업로드됩니다.

## 해결되었는지 확인

1. **Remote** 탭을 열고 **Mount Manager**를 클릭합니다.
2. `OneDrive-Family` 행을 찾습니다. **Status**는 **Mounted**, **Mount point**는 `O:`여야 합니다.

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Windows의 Mount Manager에 Mounted 상태의 두 행: Media streaming 태그가 붙은 M:의 Google Drive:/Music과 P:의 Home NAS:/Family Photos" class="img-large img-center" />

스크린샷에는 다른 리모트 두 개가 보입니다. 여러분의 목록에는 `O:`의 `OneDrive-Family`가 보입니다.

3. 파일 탐색기에서 `O:`를 열고 사진이나 문서 하나를 엽니다. 잠깐 내려받은 뒤 열려야 합니다.
4. 작은 테스트 파일을 `O:`에 저장한 다음, 두 번째 계정으로 로그인한 상태에서 onedrive.com을 확인합니다. 파일이 거기에 나타나야 합니다.

이제 두 개인 계정이 같은 컴퓨터에서 열려 있습니다. 첫 번째는 OneDrive 앱에서, 두 번째는 `O:`로.

<RvCta title="한 PC에서 개인 OneDrive 두 개" subtitle="각 Microsoft 계정을 RcloneView에 별도 리모트로 추가하고, OneDrive 앱은 건드리지 않은 채 두 번째 계정을 드라이브 문자에 마운트하세요." bullets={["브라우저에서 OneDrive 로그인", "빈 문자 어디에나 수동 마운트", "시작 시 Auto mount (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 다음에 다시 겪지 않으려면

수동 마운트는 재시작하면 사라지며, **Mount Manager**나 트레이 아이콘에서 다시 마운트해야 합니다. `O:`가 저절로 돌아오게 하려면 이 마운트에 **Auto mount**(PLUS — 14일 무료 체험에 포함)를 켜세요.

1. **Mount Manager**에서 `OneDrive-Family` 행의 ⋯ 메뉴를 열고 **Edit**를 선택합니다.
2. **Auto mount**를 켜고 **Save**를 클릭합니다.

이제 **Auto** 열에 이 행이 표시되어야 합니다. RcloneView가 시작됐는데 마운트가 없으면 Mount Manager가 **Disconnected**("Auto mount is on, but this is not mounted")로 표시하므로 알아챌 수 있습니다. 일반 설정에서 **Launch at login**을 켜면 Windows에 로그인할 때 앱과 마운트가 함께 시작됩니다.

## FAQ

**OneDrive 앱처럼 두 번째 계정의 파일을 PC에 동기화하나요?** 아니요. 마운트는 오프라인 동기화가 아닙니다. 파일은 클라우드에 있고 열 때 내려받습니다. 몇몇 폴더의 오프라인 사본이 필요하면 `OneDrive-Family`에서 로컬 폴더로 단방향 Sync 작업(Free)을 만드세요. 그 작업을 일정에 맞춰 실행하는 것은 Job Scheduling(PLUS)입니다.

**세 번째, 네 번째 개인 계정도 추가할 수 있나요?** 네. 계정마다 이름과 드라이브 문자를 가진 리모트가 하나씩 늘어납니다.

**두 계정 사이에 파일을 복사할 수 있나요?** 네. 두 리모트를 두 창에 열고 파일을 끌어다 놓거나 Copy 작업을 만드세요.

## 그래도 안 되나요?

로그인이나 마운트가 실패하면 로그를 수집하세요.

1. **Settings** > **Embedded Rclone**을 열고 **Enable rclone Logging**에 체크합니다.
2. **Log level**을 **DEBUG**로 설정한 뒤 **Restart Embedded Rclone**을 클릭합니다.
3. 실패한 단계를 다시 해 봅니다.
4. **Open log folder**를 클릭해 최신 로그 파일을 rcloneview@bdrive.com으로 보내거나, 오류 줄을 [RcloneView 포럼](https://forum.rcloneview.com)에 올리세요.

## 무료 기능과 PLUS가 필요한 기능

- OneDrive 브라우저 로그인으로 New Remote: Free.
- 수동 마운트, Mount Manager, 트레이 마운트 메뉴: Free.
- 직접 실행하는 단방향 Sync 및 Copy 작업: Free.
- 시작 시 Auto mount: PLUS.
- Job Scheduling: PLUS.

PLUS 기능은 14일 무료 체험에 포함됩니다. [가격](https://rcloneview.com/src/pricing.html)을 참고하세요.

## 다음 단계

두 계정이 모두 열렸으니 한 계정의 파일을 다른 계정으로 폴더 단위로 옮길 수 있습니다. [Remote Manager](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)에서 나중에 리모트 이름을 바꾸거나 편집하는 방법을 볼 수 있습니다.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [Microsoft 지원: Microsoft OneDrive에 계정을 추가하는 방법](https://support.microsoft.com/en-gb/topic/6b5e7a12-2d19-4438-89f4-bc8f4ba74d23) · [rclone OneDrive 백엔드](https://rclone.org/onedrive/)

---

**관련 가이드:**

- [클라우드 스토리지를 로컬 드라이브로 마운트](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [자동 로그인(OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [OneDrive 회사 계정 파일을 개인 OneDrive로 옮기기](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview)
- [시작 시 Auto mount가 작동하지 않을 때 해결](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)
- [마운트한 Google Drive를 Drive for Desktop처럼: 캐시 설정](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)

<CloudSupportGrid />
