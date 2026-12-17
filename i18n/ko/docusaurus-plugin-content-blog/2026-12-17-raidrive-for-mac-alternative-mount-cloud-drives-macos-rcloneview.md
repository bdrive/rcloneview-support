---
slug: raidrive-for-mac-alternative-mount-cloud-drives-macos-rcloneview
title: "Mac용 RaiDrive? 대신 macOS에서 클라우드 드라이브를 마운트하세요 — Google Drive, OneDrive, NAS를 폴더로"
authors:
  - steve
description: "Mac용 RaiDrive가 없나요? RcloneView로 macOS에서 Google Drive, OneDrive, SFTP NAS를 폴더로 마운트하고, Mount Manager에서 확인하고, 로그인 시 마운트하세요."
keywords:
  - Mac용 RaiDrive? 대신 macOS에서 클라우드 드라이브 마운트
  - Mac용 RaiDrive
  - RaiDrive macOS 대안
  - Mac에서 Google Drive를 폴더로 마운트
  - macOS에서 OneDrive 마운트
  - Mac에서 SFTP NAS 마운트
  - RcloneView vs RaiDrive Mac
  - macOS 클라우드 드라이브 무료 마운트
  - Mount Manager macOS rclone GUI
tags:
  - RcloneView
  - comparison
  - macos
  - mount
  - google-drive
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Mac용 RaiDrive? 대신 macOS에서 클라우드 드라이브를 마운트하세요 — Google Drive, OneDrive, NAS를 폴더로

:::tip[빠른 답변]

- 2026년 6월 기준, RaiDrive에는 macOS 앱이 없으며 Windows 중심입니다. Mac에서는 RcloneView가 Google Drive, OneDrive, SFTP NAS 및 90개 이상의 다른 서비스를 Finder에서 여는 폴더로 마운트합니다.
- 드라이브마다 **Mount Manager**에서 약 네 단계면 설정되며 터미널은 필요 없습니다. Windows PC에서 RaiDrive가 잘 작동한다면 그대로 두세요.
- 수동 마운트, Mount Manager, 단방향 Copy/Sync 작업은 무료입니다. 시작 시 마운트는 Auto mount(PLUS)이고, 매일 밤 백업은 Job Scheduling(PLUS)입니다.

:::

Windows PC에서 Mac으로 옮겼거나, 책상에 둘 다 있습니다. Windows에서는 RaiDrive 덕분에 Google Drive와 사무실 NAS가 파일 탐색기의 드라이브로 보였습니다. Mac에서 "RaiDrive for Mac"을 검색해 보니 없습니다. 그래도 원하는 것은 같습니다. Finder에서 열 수 있고, 로그인하면 준비되어 있는 클라우드 폴더, 그리고 알아서 실행되는 백업입니다.

<!-- truncate -->

## 한눈에 보기

RaiDrive 정보는 RaiDrive의 [가격 페이지](https://www.raidrive.com/pricing)와 자체 경쟁사 조사에 따른 것이며, 2026년 6월 기준입니다. 요금제는 바뀌므로 결정하기 전에 페이지를 확인하세요.

| | RaiDrive (2026년 6월 기준) | RcloneView |
|---|---|---|
| macOS 앱 | 없음 — Windows 중심 | 있음: Intel과 Apple Silicon용 Universal .dmg 하나, macOS 12.7 이상 |
| 클라우드 마운트 | Windows의 네트워크 드라이브 | macOS에서 원하는 경로의 폴더(nfsmount), 무료 |
| 폴더 동기화 | 동기화 기능 없음 | 단방향 동기화와 Copy 작업, 무료 |
| 무료 요금제 | 광고, 최대 8개 드라이브, 포럼 지원 | 광고 없음 |
| 무료 요금제에서 쓰기 가능 | Google Drive, OneDrive, Dropbox, Naver MYBOX, WebDAV, SFTP, FTP; 나머지는 읽기 전용 | 읽기/쓰기, Amazon S3, Azure, Backblaze B2 포함 |
| 같은 서비스의 두 계정을 동시에 | 불가 | 가능, 1–4개 Explorer 패널 |
| 명령줄 | 없음 | 내장 rclone Terminal 탭 |

## RaiDrive가 더 강한 점

RaiDrive는 폭넓은 서비스 목록을 갖춘 유능한 Windows 마운트 도구이며, 리뷰어들은 먼저 다운로드하지 않고 클라우드에서 미디어를 스트리밍하는 기능이 뛰어나다고 평가합니다. Windows PC에서 Google Drive, OneDrive, Dropbox, WebDAV, SFTP, FTP의 드라이브 문자만 필요하다면 무료 요금제로 모두 쓸 수 있습니다. 그 PC에서 바꿀 이유는 없습니다.

빈자리는 Mac입니다. 이 글의 나머지가 바로 그 부분을 돕습니다.

## RcloneView가 맞는 곳: RaiDrive 드라이브를 Mac에서 다시 만들기

예시는 작은 디자인 스튜디오입니다. 고객 폴더는 Google Drive, 회계 파일은 OneDrive, 사진 보관은 SFTP로 접속하는 NAS에 있습니다. 각각이 `/Users/Shared/RcloneView/` 아래의 폴더가 됩니다.

### 1단계 — RcloneView 설치 및 리모트 추가

1. [rcloneview.com](https://rcloneview.com/src/download.html)에서 .dmg를 다운로드하고 `RcloneView-{version}.dmg`를 열어 앱을 설치합니다.
2. **Remote** 탭에서 **New Remote**를 클릭하고 서비스를 선택합니다. Google Drive와 Microsoft OneDrive는 **Remote name**을 입력하고 **Add Remote**를 클릭하면 브라우저에서 로그인합니다([Auto Login 가이드](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)).
3. NAS는 **SFTP**를 선택하고 [SFTP 가이드](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)처럼 호스트와 SSH 로그인 정보를 입력합니다.

이제 각 새 리모트가 Explorer 창에서 열리는 것을 볼 수 있습니다. 두 리모트를 나란히 열 수 있고, 같은 클라우드의 두 계정도 가능합니다.

<img src="/support/images/en/captures/macos/explorer-two-pane-mac-dark-02.png" alt="두 개의 Explorer 창이 있는 macOS의 RcloneView: 왼쪽은 Google Drive의 Clients 폴더, 오른쪽은 다른 클라우드의 Clients 폴더이며 각각 고객 폴더 세 개가 있음" class="img-large img-center" />

### 2단계 — Mount Manager에서 마운트 만들기

1. **Remote** 탭에서 **Mount Manager**를 클릭한 다음 **New mount**를 클릭합니다.
2. 리모트를 선택하고 **Browse**를 클릭해 마운트할 폴더를 고릅니다. 예: Google Drive의 `Clients`.
3. 마운트 종류를 선택합니다. **Standard**("For opening and saving files, such as documents and photos") 또는 동영상과 음악용 **Media streaming**입니다. Media streaming 마운트는 읽기 전용입니다.

이제 리모트 경로가 채워지고 두 카드 아래에 설정이 표시됩니다. 열려 있는 Explorer 창에서 시작할 수도 있습니다. 폴더를 선택하고 창 도구 모음의 Mount 아이콘을 클릭하세요.

### 3단계 — 마운트 위치를 정하고 저장

1. **Mount location**에서 **Browse**를 클릭하고 빈 폴더를 선택합니다. 예: `/Users/Shared/RcloneView/Clients`.
2. **Mount type**은 macOS 기본값인 nfsmount로, **Cache mode**는 **writes**(기본값)로 둡니다. 빈 필드에는 rclone 자체 값이 회색으로 표시됩니다.
3. Finder가 폴더를 열어 주기를 원하면 **Open in file manager after mounting**을 켭니다.
4. **Save and mount**를 클릭합니다.

이제 Finder에서 해당 경로에 마운트된 폴더와 그 안의 Google Drive 폴더를 볼 수 있습니다. **Open in file manager after mounting**을 켰다면 Finder가 자동으로 엽니다. OneDrive와 NAS에 대해 2단계와 3단계를 반복합니다. 전체 옵션 목록은 [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)에 있습니다.

### 4단계 — 모든 마운트를 한 표에서 확인

1. **Mount Manager**를 다시 엽니다. 열은 **Status / Source / Mount point / Method / Auto**입니다.
2. 요약 줄을 읽습니다. 예: "2 mounts · 2 mounted · 0 need attention".
3. 행의 ⋯ 메뉴에서 **Open folder**, **Copy path**, **Edit**, **Duplicate** 또는 **Delete**를 사용합니다.

이제 각 드라이브가 **Mounted** 상태와 nfsmount 방식으로 표시됩니다. 스크린샷에서는 Google Drive의 `Music` 폴더가 **Media streaming** 종류를 사용하고, `Home NAS`라는 이름의 SFTP 리모트(`Home NAS:/Family Photos`)가 그 옆에 마운트되어 있습니다.

<img src="/support/images/en/captures/macos/mount-manager-mac-dark-01.png" alt="macOS의 Mount Manager: Media streaming 태그가 붙은 Google Drive Music이 /Users/Shared/RcloneView/Music에 마운트되어 있고 그 옆에 SFTP 리모트 Home NAS의 Family Photos가 마운트되어 있으며, 둘 다 nfsmount로 Mounted 상태이고 2 mounts, 2 mounted, 0 need attention 줄이 표시됨" class="img-large img-center" />

행에 **Error**가 표시되면 rclone의 이유와 **Remount** 버튼이 나옵니다. NAS가 비밀번호를 거부하면 RcloneView는 재시도를 멈추고 **Edit Remote**와 **Retry**를 제공하므로, 반복된 로그인 실패로 NAS가 IP를 차단하지 않습니다.

<RvCta title="클라우드 드라이브를 다시 Mac에서" subtitle="RcloneView는 Google Drive, OneDrive, NAS를 Finder 폴더로 마운트하고 모든 마운트의 상태를 한 표에 보여 줍니다." bullets={["macOS에서 수동 마운트 무료", "Intel과 Apple Silicon용 Universal 빌드", "Auto mount(PLUS)로 시작 시 마운트"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

### 5단계 — 로그인 시 마운트하고 일정에 따라 백업

1. **Settings** > **General**에서 **Launch at login**을 켭니다(무료).
2. **Mount Manager**에서 각 행의 **Edit**를 선택하고 **Auto mount**를 켭니다(PLUS — 14일 무료 체험판에 포함). 이 기능이 없으면 Mount Manager나 RcloneView 트레이 아이콘의 **Mount** 메뉴에서 직접 마운트합니다.
3. 백업은 **Home** > **Job Manager** > **Add Job**을 엽니다. `Documents/Invoices` 같은 로컬 폴더를 소스로, OneDrive 리모트를 대상으로 선택한 뒤 **Dry run**을 클릭해 파일을 미리 봅니다.
4. 작업의 **Scheduling** 단계에서 **Simple** > **Every day**를 선택합니다. 이 단계가 Job Scheduling(PLUS)입니다. 예약된 작업은 RcloneView의 메인 창에서만 실행되므로 앱을 계속 실행해 두세요.

이제 Mount Manager의 각 마운트에 **Auto**가 표시되고, 작업 실행이 Job History에 Scheduled로 기록됩니다. RcloneView에서 로컬 폴더가 비어 보이면 **Privacy & Security**에서 접근 권한을 부여하세요([Can't See Local Folders on Mac](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac)).

## 전환하기

- **Windows에서 Mac으로:** Mac에서 각 클라우드를 한 번씩 추가합니다(1단계). Windows PC에서도 RcloneView를 사용한다면 그쪽에서 **Export remotes to a file…**, Mac에서 **Import remotes from a file…**로 한 번에 옮길 수 있습니다. 이 기능은 Remote Import & Export(PLUS, 자체 7일 체험판도 있음)입니다.
- **드라이브 문자가 경로가 됩니다.** Mac에서 마운트는 `G:`가 아니라 지정한 경로의 폴더입니다. 앱과 바로 가기가 계속 찾을 수 있도록 `/Users/Shared/RcloneView/Clients` 같은 고정 경로를 고르세요.
- **둘 다 쓴다면 둘 다 유지하세요.** RaiDrive는 Windows PC에 그대로 둘 수 있습니다. 같은 클라우드 폴더를 두 기기에서 마운트해 같은 파일을 동시에 편집하는 일은 피하세요.

## 이럴 땐 RaiDrive를 선택하세요

- 모든 작업을 Windows PC에서 합니다.
- Google Drive, OneDrive, Dropbox, WebDAV, SFTP, FTP용 드라이브 문자만 필요하고, 무료 요금제의 광고와 8개 드라이브 제한이 괜찮습니다.
- Windows에서 매핑된 드라이브로 미디어를 스트리밍하는 것이 주 용도입니다.

## 이럴 땐 RcloneView를 선택하세요

- Mac에서 일하거나 Mac, Windows, Linux를 오갑니다.
- 마운트 옆에 Dry Run으로 미리 볼 수 있는 Copy 또는 Sync 작업도 원합니다.
- Amazon S3, Azure, Backblaze B2에 쓰거나, 같은 클라우드의 두 계정을 나란히 엽니다.

## FAQ

**RcloneView는 macOS에서 어떻게 마운트하나요?** 기본적으로 rclone의 nfsmount를 사용하며, Media streaming 마운트는 항상 이를 사용합니다. 자세한 내용은 [nfsmount 설명 글](https://rcloneview.com/support/blog/mount-cloud-storage-on-macos-nfsmount-explained-rcloneview)을 참고하세요.

**다른 Mac 마운트 도구도 있나요?** 2026년 6월 기준, CloudMounter와 Mountain Duck은 macOS와 Windows에서 실행되며 마운트 전용입니다. 관련 가이드의 CloudMounter 및 Mountain Duck 비교 글을 참고하세요.

## 무료 기능과 PLUS가 필요한 기능

- 수동 마운트와 언마운트, Mount Manager, **Media streaming** 종류: 무료.
- 단방향 Copy 및 Sync 작업, Dry Run, Job History: 무료.
- 시작 시 Auto mount: PLUS.
- Job Scheduling: PLUS.
- Remote Import & Export: PLUS(FREE에서 7일 체험판).
- PLUS 기능은 14일 무료 체험판에 포함됩니다. [가격](https://rcloneview.com/src/pricing.html)을 참고하세요.

## 다음 단계

가장 자주 여는 폴더 하나를 먼저 마운트하고, 원하는 대로 작동하면 Auto mount를 추가하세요. 재시작 후 마운트가 돌아오지 않으면 [시작 시 Auto Mount가 작동하지 않을 때 해결하기](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)에서 점검 항목을 안내합니다.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [RaiDrive 가격](https://www.raidrive.com/pricing)

---

**관련 가이드:**

- [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [macOS에서 클라우드 스토리지 마운트: nfsmount, FUSE-T, macFUSE 설명](https://rcloneview.com/support/blog/mount-cloud-storage-on-macos-nfsmount-explained-rcloneview)
- [RcloneView vs CloudMounter: 멀티 클라우드 마운트와 파일 관리 비교](https://rcloneview.com/support/blog/rcloneview-vs-cloudmounter-comparison)
- [RcloneView vs Mountain Duck — 클라우드 스토리지 마운트와 전송 비교](https://rcloneview.com/support/blog/rcloneview-vs-mountain-duck-comparison)

<CloudSupportGrid />
