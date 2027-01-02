---
slug: mountpoint-path-already-exists-windows-folder-mount-rcloneview
title: "\"mountpoint path already exists\" — Windows에서 폴더에 마운트할 때 생기는 오류 해결"
authors:
  - steve
description: "Windows의 \"mountpoint path already exists\" 해결: 마운트할 폴더가 미리 있으면 안 됩니다. 그 자리에 무엇이 있는지 찾아 안전하게 제거하고 RcloneView에서 다시 마운트하세요."
keywords:
  - 'Windows에서 폴더에 마운트할 때 "mountpoint path already exists"'
  - mountpoint path already exists
  - rclone 폴더에 마운트 Windows
  - failed to mount FUSE fs Windows
  - WinFsp mount point in use
  - OneDrive를 폴더에 마운트
  - Dropbox를 폴더에 마운트 Windows
  - rclone mount C 드라이브 폴더
  - RcloneView Mount to local path
tags:
  - RcloneView
  - windows
  - mount
  - troubleshooting
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# "mountpoint path already exists" — Windows에서 폴더에 마운트할 때 생기는 오류 해결

:::tip[빠른 답변]

- Windows에서는 마운트할 폴더가 미리 존재하면 **안 됩니다**. 상위 폴더(`C:\Clouds`)만 만들고 마지막 폴더(`C:\Clouds\OneDrive`)는 만들지 않은 상태에서 다시 마운트하세요.
- 네 단계와 짧은 명령 두 개면 됩니다. 폴더에 파일이 있으면 삭제하지 말고 새 이름을 고르세요. OneDrive나 Dropbox 앱이 동기화하는 폴더는 절대 삭제하지 마세요.
- 수동 마운트와 Mount Manager는 무료입니다. 시작할 때 마운트하는 기능은 Auto mount (PLUS)입니다.

:::

드라이브 문자를 하나 더 쓰는 대신 `C:\Clouds\OneDrive` 같은 경로에서 OneDrive나 Dropbox를 열고 싶습니다. 그래서 상식적으로 폴더를 먼저 만들었습니다. 그런데 마운트가 시작되지 않고, 문제라고 나오는 폴더는 비어 있습니다.

<!-- truncate -->

## "mountpoint path already exists"의 의미

전체 줄은 다음과 같고, 끝에는 사용자의 경로가 표시됩니다:

```text
Fatal error: failed to mount FUSE fs: mountpoint path already exists: C:\tmp\mount
```

터미널에서 `rclone mount`를 실행한 뒤에 볼 수도 있고, RcloneView의 **Mount Manager**에서 볼 수도 있습니다. 여기서는 실패한 마운트의 상태가 **Error**로 바뀌고 rclone이 알려 준 이유가 표시됩니다.

이 부분에서 Windows와 Linux는 정반대로 동작합니다. Linux와 macOS에서 rclone은 이미 있는 빈 폴더에 마운트합니다. Windows에서는 경로가 "이미 있는 상위 디렉터리나 드라이브 아래의, 존재하지 않는 하위 디렉터리"여야 합니다 ([rclone mount 문서](https://rclone.org/commands/rclone_mount/), 2027년 1월 기준). 마지막 폴더는 마운트가 직접 만듭니다. 그 이름을 가진 것이 이미 있으면 빈 폴더라도 rclone은 멈춥니다.

폴더가 비어 있어도 소용없는 이유가 이것입니다. 이 메시지를 다룬 [rclone 포럼 글](https://forum.rclone.org/t/fatal-error-failed-to-mount-fuse-fs-mountpoint-path-already-exists/46812)에서도 사용자의 폴더에는 데이터가 없었고 실행 중인 다른 rclone도 없었습니다. 조언은 폴더를 삭제하고 마운트를 다시 실행하라는 것이었습니다.

## 원인과 해결 방법

| 원인 | 확인 방법 | 해결 방법 |
|---|---|---|
| 마운트 폴더를 직접 만들었음 | `<DIR>`로 표시되고 비어 있음 | 빈 폴더 제거 (3단계) |
| 폴더에 파일이 있음 | `<DIR>`로 표시되고 내용이 있음 | 그대로 두고 새 이름으로 마운트 (4단계) |
| 경로가 OneDrive 또는 Dropbox 동기화 폴더임 | `C:\Users\you\OneDrive`처럼 동기화 앱이 쓰는 폴더임 | 다른 경로 선택. 이 폴더는 삭제하지 마세요 |
| 다른 마운트가 경로를 쓰고 있음 | `<JUNCTION>`으로 표시됨 | 그 마운트를 해제 (2단계) |
| 스크립트나 프로그램이 폴더를 다시 만듦 | 제거한 뒤 다시 생김 | 스크립트에서 `mkdir` 줄을 지우거나 다른 경로 사용 |

## 단계별 해결 방법

예시에서는 상위 폴더로 `C:\Clouds`를, 마운트 경로로 `C:\Clouds\OneDrive`를 사용합니다. 둘 다 본인의 경로로 바꾸세요.

### 1단계 — 경로에 무엇이 있는지 보기

1. 시작 메뉴를 열고 `cmd`를 입력한 뒤 **Command Prompt**(명령 프롬프트)를 엽니다.
2. 숨긴 항목까지 포함해 상위 폴더의 목록을 표시합니다:

```bat
dir /a "C:\Clouds"
```

이제 `OneDrive` 옆에 다음 세 가지 중 하나가 보일 것입니다:

- `<DIR>`: 일반 폴더가 자리를 차지하고 있습니다. 3단계로 가세요.
- `<JUNCTION>`: 링크입니다. [포럼에 올라온 목록](https://forum.rclone.org/t/fatal-error-failed-to-mount-fuse-fs-mountpoint-path-already-exists/46812)에서 마운트된 폴더가 이렇게 표시됩니다. 2단계로 가세요.
- `OneDrive` 줄이 아예 없음: 경로가 비어 있습니다. 4단계로 가세요.

Windows가 `C:\Clouds` 자체를 찾지 못하면 그 폴더를 만드세요. 상위 폴더는 있어야 합니다.

### 2단계 — 아직 폴더를 쓰고 있는 마운트 해제하기

1. RcloneView에서 **Remote** 탭을 열고 **Mount Manager**를 클릭합니다.
2. **Mount point** 열에서 같은 경로를 찾습니다. 그 행이 **Mounted**이면 거기서 연 파일을 모두 닫고 **Unmount**를 클릭합니다.
3. 터미널에서 `rclone mount`로 마운트를 시작했다면 그 창으로 가서 `Ctrl+C`를 누릅니다.
4. 1단계의 `dir` 명령을 다시 실행합니다.

이제 `OneDrive` 줄이 보이지 않을 것입니다. 일반 `<DIR>`이 남아 있으면 3단계로 계속하세요.

작업 관리자에 보이는 `rclone.exe`를 모두 종료하지는 마세요. RcloneView는 자체 rclone을 실행하며, 이를 중지하면 다른 마운트와 전송도 끝납니다.

### 3단계 — 빈 폴더 제거하기

**OneDrive나 Dropbox 앱이 동기화하는 폴더라면 여기서 멈추세요.** 그 안의 온라인 전용 파일을 삭제하면 클라우드와 다른 기기에서도 삭제됩니다 ([Microsoft](https://support.microsoft.com/en-us/onedrive/save-disk-space-with-onedrive-files-on-demand-for-windows), [Dropbox](https://help.dropbox.com/sync/make-files-online-only)). 4단계로 가서 다른 경로를 사용하세요.

그렇지 않다면 **Command Prompt**에서 다음을 실행합니다:

```bat
rmdir "C:\Clouds\OneDrive"
```

`/s` 없이 정확히 이대로 입력하세요. 일반 `rmdir`은 파일이 든 폴더의 삭제를 거부하고 `The directory is not empty`라고 응답합니다 ([Microsoft](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/rmdir)). 그래서 여기서는 Delete 키보다 나은 선택입니다. `/s`를 붙이면 내용까지 삭제됩니다.

이제 아무 메시지도 없이 폴더가 사라졌을 것입니다. "not empty"가 보이면 폴더를 그대로 두고 다음 단계에서 새 이름을 사용하세요.

### 4단계 — 아직 없는 경로에 마운트하기

1. **Mount Manager**에서 실패한 행의 **⋯** 메뉴를 열고 **Edit**를 클릭합니다. 처음 마운트한다면 대신 **New mount**를 클릭합니다.
2. **Standard**를 선택합니다. 그런 다음 **Remote**를 선택하고, 그 안의 폴더 하나만 원하면 **Remote path**도 지정합니다.
3. **Mount location** 아래에서 **Mount to local path**를 선택하고 전체 경로를 입력합니다. 예: `C:\Clouds\OneDrive`. 마지막 폴더는 만들지 마세요.

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-01.png" alt="Windows의 RcloneView Mount 창 Basic 섹션. Remote, Remote path, M: 드라이브로 설정된 Mount location과 그 옆에 선택되지 않은 Mount to local path 체크박스가 표시됨" class="img-large img-center" />

*화면은 드라이브 문자 M:에 연결한 Media streaming 마운트입니다. 폴더에 마운트하려면 드라이브 문자 옆의 **Mount to local path**를 선택하세요.*

4. **Network drive**는 꺼 둡니다. rclone의 네트워크 드라이브 모드는 드라이브 문자에서만 지원되고 폴더 경로에서는 지원되지 않습니다 ([rclone 문서](https://rclone.org/commands/rclone_mount/)).
5. **Save and mount**를 클릭합니다.

이제 행이 **Mounted**로 바뀐 것이 보일 것입니다. 나머지 항목은 [클라우드 스토리지를 로컬 드라이브로 마운트하기](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)에서 설명합니다.

**폴더 경로가 꼭 필요하지 않나요?** **Mount to local path**를 선택하지 않고 **Mount location**을 `Auto`로 두세요. 비어 있는 드라이브 문자가 지정되며, 폴더 때문에 이 오류가 생길 일이 없습니다. 드라이브 문자끼리 충돌하면 [마운트 드라이브 문자 충돌 해결](https://rcloneview.com/support/blog/fix-mount-drive-letter-conflict-windows-rcloneview)을 참고하세요.

## 해결되었는지 확인

1. **Mount Manager**에서 **Status**가 **Mounted**이고, **Mount point**에 폴더 경로가 표시되며, 아래쪽 줄이 "0 need attention"으로 끝납니다.

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Windows의 RcloneView Mount Manager. Mounted 상태인 행 두 개와 Source, Mount point, Method, Auto 열, 그리고 2 mounts, 2 mounted, 0 need attention 요약이 표시됨" class="img-large img-center" />

*이 두 마운트는 드라이브 문자를 사용합니다. 폴더 마운트라면 **Mount point** 열에 경로가 대신 표시됩니다.*

2. **⋯** 메뉴를 열고 **Open folder**를 클릭합니다. 파일 탐색기에 OneDrive 또는 Dropbox 파일이 표시됩니다.
3. 마운트를 해제했다가 한 번 더 마운트합니다. 두 번째에도 되면 몰래 폴더를 다시 만드는 것이 없다는 뜻입니다.

<RvCta title="OneDrive나 Dropbox를 폴더에 마운트하세요" subtitle="RcloneView에서는 폴더 경로를 양식에 입력할 수 있고, 마운트가 실패하면 Mount Manager가 rclone이 알려 준 이유를 보여 줍니다." bullets={["폴더 경로 또는 드라이브 문자", "오류 이유와 Remount 버튼", "시작할 때 Auto mount (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 다른 메시지가 나타나면

| 메시지 또는 증상 | 원인 | 해결 방법 |
|---|---|---|
| `Cannot create WinFsp-FUSE file system: mount point in use` | 같은 문제이며, [이전 rclone 버전](https://forum.rclone.org/t/windows-rclone-mount-refuses-pathname-mount-point-winfsp-issue/15264)에서 보고된 메시지 | 1~4단계를 따르세요 |
| `--allow-non-empty flag does nothing on Windows` | Linux 가이드에서 복사한 플래그입니다. [Windows에서는 지원되지 않습니다](https://rclone.org/commands/rclone_mount/) | 제거하세요. 이 플래그로 rclone이 기존 폴더를 쓰게 할 수는 없습니다 |
| 마지막 폴더가 없는데도 마운트가 실패함 | 상위 폴더나 그 드라이브가 없음 | 상위 폴더를 만들거나 드라이브를 다시 연결 |
| **Sign-in failed** | SFTP, FTP, WebDAV 또는 SMB 리모트의 비밀번호가 거부됨 | **Edit Remote**를 클릭해 고친 다음 **Retry** |

## 다음번에 예방하려면

- **마운트용 상위 폴더를 하나로 정하세요.** `C:\Clouds`를 한 번만 만들고 그 안에는 직접 아무것도 만들지 마세요.
- **마운트마다 고유한 이름을 쓰세요.** 예: `C:\Clouds\OneDrive`와 `C:\Clouds\Dropbox`. 두 마운트가 한 경로를 함께 쓸 수는 없습니다.
- **동기화 폴더는 피하세요.** OneDrive나 Dropbox 앱이 설치되어 있으면 앱이 관리하는 폴더 안에 마운트하지 마세요.
- **마운트 시작은 RcloneView에 맡기세요.** `rclone mount` 전에 `mkdir`을 실행하는 배치 파일은 로그인할 때마다 이 오류를 다시 일으킵니다. 마운트를 편집해 **Auto mount** (PLUS — 14일 무료 체험에 포함)를 켠 다음, **General** 설정에서 **Launch at login**을 켜세요.

## 아직 해결되지 않았나요?

1. Settings → **Embedded Rclone**으로 가서 **Enable rclone Logging**을 선택합니다.
2. **Log level**을 **DEBUG**로 설정하고 **Restart Embedded Rclone**을 클릭합니다. 그러면 실행 중인 마운트와 전송이 중지됩니다.
3. 마운트를 다시 시도한 다음 **Open log folder**를 클릭하고 "mountpoint"가 있는 줄을 찾습니다.

그 줄들과 상위 폴더에 대한 `dir /a` 출력을 [forum.rcloneview.com](https://forum.rcloneview.com)에 올려 주세요. 먼저 이름과 토큰은 지우세요.

## FAQ

**빈 폴더를 제거하면 클라우드 파일이 삭제되나요?** 마운트용으로 직접 만든 빈 폴더는 클라우드와 연결되어 있지 않습니다. 무엇이든 제거하기 전에 그곳에 마운트된 것이 없는지, 동기화 앱의 폴더가 아닌지 확인하세요.

**한 폴더 아래에 여러 클라우드를 마운트할 수 있나요?** 네. 클라우드마다 마운트를 하나씩 추가하고 같은 상위 폴더 아래에 각각 다른 하위 폴더 이름을 지정하세요.

## 무료 기능과 PLUS가 필요한 기능

- 폴더 또는 드라이브 문자에 수동 마운트: 무료.
- 오류 이유와 **Remount**가 있는 Mount Manager: 무료.
- rclone 로그 기록: 무료.
- 시작할 때 Auto mount: PLUS.

PLUS 기능은 14일 무료 체험에 포함됩니다. [가격](https://rcloneview.com/src/pricing.html)을 확인하세요.

## 다음 단계

새 폴더에서 파일이 느리게 열리면 다음으로 [캐시 모드 설정](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview)을 살펴보세요.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [rclone mount 문서](https://rclone.org/commands/rclone_mount/) · [Microsoft: rmdir](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/rmdir) · [Microsoft: OneDrive 파일 주문형](https://support.microsoft.com/en-us/onedrive/save-disk-space-with-onedrive-files-on-demand-for-windows) · [Dropbox: 온라인 전용 파일](https://help.dropbox.com/sync/make-files-online-only)

---

**관련 가이드:**

- [클라우드 스토리지를 로컬 드라이브로 마운트하기](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Windows에서 마운트 드라이브 문자 충돌 해결](https://rcloneview.com/support/blog/fix-mount-drive-letter-conflict-windows-rcloneview)
- [시작 시 Auto Mount가 작동하지 않는 문제 해결](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)
- [클라우드 마운트에서 파일이 느리게 열리는 문제 해결](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview)

<CloudSupportGrid />
