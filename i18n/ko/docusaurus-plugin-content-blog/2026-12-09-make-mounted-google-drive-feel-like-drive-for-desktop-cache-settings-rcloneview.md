---
slug: make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview
title: "마운트한 Google Drive를 Drive for Desktop처럼 쓰기: 중요한 캐시 설정"
authors:
  - jay
description: "Windows에서 마운트한 Google Drive를 Drive for Desktop처럼 쓰는 방법: 중요한 RcloneView 캐시 설정 네 가지, 입력할 값, 확인 방법."
keywords:
  - 마운트한 Google Drive를 Drive for Desktop처럼 쓰기
  - rclone 마운트 Google Drive 캐시 설정
  - Google Drive 마운트 Windows 드라이브 문자
  - vfs cache mode full Google Drive
  - Google Drive for desktop처럼 rclone 마운트
  - Google Drive 마운트 파일 열기가 느림
  - Folder listing cache time Google Drive
  - Maximum cache size rclone 마운트
  - 시작 시 Google Drive 자동 마운트
  - RcloneView Mount Manager
tags:
  - RcloneView
  - google-drive
  - mount
  - vfs
  - windows
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 마운트한 Google Drive를 Drive for Desktop처럼 쓰기: 중요한 캐시 설정

:::tip[빠른 답변]

- Google Drive를 마운트할 때 **Cache mode**를 `full`로, **Maximum cache size**를 디스크에 맞는 크기로, **Cache retention time**과 **Folder listing cache time**을 길게 설정하세요. 한 번 연 파일은 다음부터 로컬 디스크에서 열려, Drive for desktop의 스트리밍 모드에 가까워집니다.
- RcloneView 1.7 이상에서 터미널 없이 네 단계: Drive 연결, 마운트 생성, 캐시 필드 네 개 설정, 저장 후 마운트.
- 마운트와 모든 캐시 설정은 무료입니다. RcloneView가 시작될 때 드라이브를 자동으로 마운트하는 기능은 Auto mount(PLUS)입니다.

:::

Drive for desktop 앱 없이, Drive for desktop처럼 Google Drive를 파일 탐색기의 드라이브 문자로 쓰고 싶습니다. 기본값으로 마운트했더니 30 MB짜리 PDF를 열 때마다 오래 걸리고, 동료가 웹에서 추가한 파일은 몇 분 뒤에야 보입니다. 이 둘을 결정하는 것이 캐시 설정입니다.

<!-- truncate -->

## 시작하기 전에

- **Windows**와 **RcloneView 1.7 이상**. 아래 캐시 필드는 1.7부터 이 이름입니다.
- **Google Drive 리모트.** 아직 추가하지 않았다면 1단계에서 다룹니다.
- **캐시용 여유 디스크 공간**, 가능하면 SSD. Drive 전체가 아니라 매주 작업하는 폴더 크기만큼 잡으세요.
- **약 10분.**

## Drive for desktop에서 따라 할 수 있는 것과 없는 것

Google은 Drive for desktop의 두 가지 모드를 설명합니다. **스트리밍**에서는 파일이 클라우드에 있고, 로컬 저장 공간은 작업 중인 파일과 최근 또는 자주 쓴 파일에만 쓰입니다. **미러링**에서는 전체 사본이 컴퓨터에 있습니다([Google Drive 고객센터: 파일 스트리밍 및 미러링](https://support.google.com/drive/answer/13401938), 2026년 12월 기준).

rclone 마운트는 스트리밍에 가까워질 수 있습니다. rclone의 `full` 캐시 모드에서는 읽은 데이터가 디스크에 남고, 캐시 파일은 희소 파일이라 앱이 파일 앞부분만 읽으면 그 부분만 저장됩니다([rclone mount: VFS file caching](https://rclone.org/commands/rclone_mount/#vfs-file-caching)). 미러는 아닙니다. 한 번도 열지 않은 파일은 디스크에 없으며, rclone 포럼의 한 자원봉사자는 마운트가 [Google Drive 클라이언트를 흉내 낼 수 없다](https://forum.rclone.org/t/suggested-settings-to-have-an-rclone-mounted-google-drive-behave-like-googles-app/53539)고 분명히 말합니다. 아래 설정은 자주 쓰는 파일이 로컬처럼 느껴지게 해 줍니다.

## 1단계 — Google Drive 연결

1. **Remote** 탭에서 **New Remote**를 클릭하고 **Google Drive**를 고릅니다.
2. 열리는 브라우저에서 Google 계정에 로그인하고 접근을 허용합니다.
3. rclone의 공유 클라이언트 ID가 느리거나 403을 반환할 수 있다는 안내가 양식에 보이면 **How to create your own client ID**를 따라 한 뒤, 리모트에 `client_id`와 `client_secret`을 입력합니다.

이제 **Remote Manager**에 Google Drive 리모트가 보여야 합니다. 하루 종일 쓸 드라이브라면 자체 클라이언트 ID에 10분을 들일 가치가 있습니다: [자체 Google Drive 클라이언트 ID 사용하기](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

## 2단계 — 마운트 만들기

1. **Remote** 탭에서 **Mount Manager**를 클릭한 뒤 **New mount**를 누릅니다.
2. Google Drive 리모트를 선택합니다. 내 드라이브 전체라면 경로를 비워 두고, `Work` 같은 폴더라면 **Browse**로 고릅니다.
3. **Standard** 카드("For opening and saving files, such as documents and photos")를 고릅니다. **Media streaming**은 Plex, Jellyfin, 동영상 플레이어용이며 읽기 전용으로 마운트됩니다.
4. **Basic**에서 **Mount location**을 `Auto` 또는 `G:` 같은 빈 드라이브 문자로 설정합니다. 파일 탐색기에 읽기 쉬운 이름이 보이도록 **Volume name**에 `Google Drive` 같은 이름을 입력합니다.

아직 저장하지 마세요. 마운트 창 전체 안내는 [클라우드 스토리지를 로컬 드라이브로 마운트하기](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)에 있습니다.

## 3단계 — 캐시 필드 네 개 설정

설정은 **Basic / Cache / Playback / Folder listing / Writing / Permissions / Other**로 묶여 있습니다. 빈 필드에는 rclone 자체 값이 회색으로 보입니다. 값은 `24h`, `20G`처럼 rclone 문법을 씁니다.

| 필드(그룹) | 입력값 | 이유 |
|---|---|---|
| **Cache mode** (Cache) | `full` | RcloneView 기본값은 `writes`로, 저장한 것만 캐시합니다. `full`은 읽은 것도 남겨서 다시 연 PDF가 디스크에서 열립니다 |
| **Maximum cache size** (Cache) | 예: `20G` | rclone 기본값은 제한 없음입니다. 디스크가 감당할 수 있는 크기를 고르세요 |
| **Cache retention time** (Cache) | 예: `720h`(30일) | rclone 기본값은 `1h`: 한 시간 쓰지 않은 파일은 지워지고 다음에 다시 다운로드됩니다 |
| **Folder listing cache time** (Folder listing) | 예: `24h` | rclone 기본값은 `5m`. 길수록 폴더를 열 때마다 Google에 묻지 않고 메모리에서 엽니다 |

1. **Cache**에서 **Cache mode**를 `full`로 설정합니다.
2. **Maximum cache size**와 **Cache retention time**을 입력합니다.
3. **Folder listing**에서 **Folder listing cache time**을 입력합니다.

이제 네 필드에는 입력한 값이 검은색으로, 나머지에는 rclone의 회색 기본값이 보여야 합니다.

Google Drive에서 폴더 목록 시간을 길게 잡아도 안전한 이유: 마운트를 통해 한 변경은 바로 보이고, 폴링을 지원하는 리모트에서는 다른 곳에서 한 변경도 rclone이 폴링 간격 `--poll-interval`(기본값 `1m`) 안에 가져옵니다([rclone mount 문서](https://rclone.org/commands/rclone_mount/), 2026년 12월 기준). rclone 포럼의 한 자원봉사자는 Google Drive가 폴링 리모트라고 하며 Drive 마운트에 24시간보다 [훨씬 긴 목록 시간을 권합니다](https://forum.rclone.org/t/guidance-req-mount-flags-for-gdrive-remotes-to-emulate-windows-gdrive-client-behavior/54109). 크기를 작게 잡으면 파일이 캐시에서 더 빨리 빠질 뿐입니다. Drive에서 사라지는 것은 없습니다.

## 4단계 — 저장하고 마운트

1. **Save and mount**를 클릭합니다.
2. **Mount Manager** 목록에서 창을 열어 둡니다.

이제 새 행의 **Status**가 `Mounted`이고, **Mount point**에 드라이브 문자가 있으며, 요약 줄이 이를 마운트된 것으로 세야 합니다.

## 제대로 됐는지 확인

1. **Mount Manager**에서 행이 **Mounted**인지 확인합니다. ⋯ 메뉴 → **Open folder**로 바로 열 수 있습니다.

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Windows의 RcloneView Mount Manager: Media streaming 태그가 붙은 M: 드라이브의 Google Drive:/Music 마운트와 P: 드라이브의 Home NAS Family Photos 마운트, 둘 다 상태 Mounted" class="img-large img-center" />

Standard 마운트도 같은 모습으로 보이며, **Media streaming** 태그만 없습니다.

2. 파일 탐색기에서 마운트는 **Volume name**이 붙은 일반 드라이브이고, 사진 폴더는 로컬 디스크처럼 썸네일을 보여 줍니다.

<img src="/support/images/en/captures/windows/mount-explorer-win-dark-01.png" alt="RcloneView로 마운트한 드라이브 Home NAS Family Photos (P:)의 2025 Summer 폴더를 연 Windows 파일 탐색기, 큰 사진 썸네일 12장" class="img-large img-center" />

3. 큰 PDF를 열고 닫은 뒤 다시 엽니다. 두 번째에는 다시 다운로드하지 않고 캐시에서 읽습니다.
4. 웹의 Google Drive에 파일을 추가합니다. 폴더 목록 시간을 기다리지 않고 rclone의 폴링 간격(기본 1분) 안에 파일 탐색기에 나타나야 합니다.

<RvCta title="원하는 대로 조정하는 드라이브 문자 Google Drive" subtitle="RcloneView는 Google Drive 마운트의 모든 rclone 캐시 옵션을 이름 붙은 필드로 보여 주므로, 마운트 명령을 쓰지 않고 캐시 모드, 크기, 보존 기간을 설정할 수 있습니다." bullets={["수동 마운트와 캐시 필드는 무료", "Mount Manager가 상태와 오류를 표시", "시작 시 Auto mount (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 더 나아가기 — 로그인하면 G: 준비

Drive for desktop은 Windows와 함께 시작합니다. 같은 느낌을 얻으려면 **General settings**에서 **Launch at login**을 켠 다음, ⋯ 메뉴의 **Edit**로 마운트를 열고 **Auto mount**(PLUS — 14일 무료 체험에 포함)를 켜세요. 그러면 RcloneView가 시작될 때마다 `G:`를 스스로 마운트합니다. 드라이브가 화면에 열리게 하려면 **Open in file manager after mounting**도 켜세요. 자세히: [시작 시 자동 마운트](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview).

**Auto mount**가 켜진 마운트가 마운트되어 있지 않으면 Mount Manager는 이를 **Disconnected**로 표시합니다: "Auto mount is on, but this is not mounted".

## 실패할 때

| 증상 | 원인 | 해결 |
|---|---|---|
| 큰 파일이 매번 늦게 열림 | **Cache mode**가 `writes`나 `off`이거나, **Cache retention time**이 아직 `1h` | `full`과 더 긴 보존 시간을 설정한 뒤 다시 마운트합니다. [클라우드 마운트에서 느린 파일 열기 해결](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview) 참고 |
| 시스템 드라이브가 가득 참 | `full` 모드에 **Maximum cache size**를 설정하지 않음 | `20G` 같은 크기를 입력합니다. [VFS 캐시 디스크 가득 참 오류 해결](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview) 참고 |
| 폴더가 늦게 열리거나 Drive가 403을 반환 | rclone의 공유 클라이언트 ID가 제한됨 | 자체 클라이언트 ID를 만듭니다. [rclone에서 Google Drive가 느리거나 403일 때](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview) 참고 |
| 웹에서 수정한 파일이 몇 분 뒤에도 예전 그대로 | 폴링이 꺼져 있어(사용자 지정 플래그 `--poll-interval 0`) **Folder listing cache time**만 목록을 새로 고침 | 그 플래그를 지우거나 **Folder listing cache time**을 줄이고 다시 마운트합니다. [오래된 파일이 보이는 마운트 해결](https://rcloneview.com/support/blog/fix-mount-stale-files-dir-cache-rcloneview) 참고 |
| Mount Manager의 상태가 **Error** | rclone이 마운트하지 못함. 예: 드라이브 문자가 사용 중 | 상태 옆에 표시된 이유를 읽고 **Edit**로 고친 뒤 **Remount**를 클릭합니다 |

## FAQ

**미러링처럼 모든 파일을 오프라인으로 둘 수 있나요?** 마운트로는 안 됩니다. Drive 전체를 디스크에 두려면 Copy 또는 단방향 Sync 작업으로 로컬 폴더에 복사하고, 마운트는 탐색용으로 쓰세요.

**Google 계정 두 개를 마운트해 둘 수 있나요?** 네. 리모트마다 마운트 하나씩, 각자의 드라이브 문자와 캐시 설정으로 가능합니다.

**캐시가 Google 저장 용량에 포함되나요?** 아니요. 디스크에 있는 로컬 사본입니다.

## 무료 기능과 PLUS가 필요한 기능

- Google Drive 리모트와 자체 클라이언트 ID: 무료.
- 마운트, Mount Manager, 모든 캐시 필드: 무료.
- Launch at login과 Open in file manager after mounting: 무료.
- 시작 시 Auto mount: PLUS.

PLUS 기능은 14일 무료 체험에 포함됩니다. [가격](https://rcloneview.com/src/pricing.html)을 참고하세요.

## 다음 단계

일주일 동안 드라이브를 써 본 뒤 캐시를 실제로 얼마나 채우는지 보고 **Maximum cache size**를 조정하세요. 같은 Drive의 동영상이 끊긴다면 [Plex VFS 캐시 설정](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview)처럼 그 폴더를 **Media streaming** 카드로 하나 더 마운트하세요.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [Google Drive 고객센터: Drive for desktop으로 파일 스트리밍 및 미러링](https://support.google.com/drive/answer/13401938) · [rclone mount](https://rclone.org/commands/rclone_mount/) · [rclone 포럼: 마운트한 Google Drive를 Google 앱처럼 동작하게 하는 설정](https://forum.rclone.org/t/suggested-settings-to-have-an-rclone-mounted-google-drive-behave-like-googles-app/53539) · [rclone 포럼: Google Drive 리모트용 마운트 플래그](https://forum.rclone.org/t/guidance-req-mount-flags-for-gdrive-remotes-to-emulate-windows-gdrive-client-behavior/54109)

---

**관련 가이드:**

- [클라우드 스토리지를 로컬 드라이브로 마운트하기](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [자체 Google Drive 클라이언트 ID 사용하기](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [시작 시 자동 마운트 — RcloneView에서 항상 준비된 클라우드 드라이브](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)
- [오래된 파일이 보이는 마운트 해결 — Dir Cache Time 설명](https://rcloneview.com/support/blog/fix-mount-stale-files-dir-cache-rcloneview)
- [VFS 캐시 디스크 가득 참 오류 해결](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview)

<CloudSupportGrid />
