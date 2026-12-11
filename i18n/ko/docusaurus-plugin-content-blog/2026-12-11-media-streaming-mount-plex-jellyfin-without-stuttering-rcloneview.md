---
slug: media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview
title: "끊김 없는 Plex·Jellyfin용 rclone 마운트: Media streaming 마운트 — Google Drive, B2 또는 SFTP"
authors:
  - morgan
description: "RcloneView의 Media streaming 마운트 종류로 Plex와 Jellyfin용 rclone 마운트를 설정하세요. 캐시와 미리 읽기 값이 자동으로 채워지고, 읽기 전용이며, 입력할 플래그가 없습니다."
keywords:
  - 끊김 없는 Plex·Jellyfin용 rclone 마운트
  - Media streaming 마운트 RcloneView
  - rclone 마운트 Plex 끊김
  - rclone 마운트 Jellyfin 버퍼링
  - Plex Google Drive 마운트 설정
  - Jellyfin Backblaze B2 마운트
  - Plex 라이브러리용 SFTP 마운트
  - rclone vfs read ahead Plex
  - Mount Manager RcloneView
  - 미디어 서버용 읽기 전용 클라우드 마운트
tags:
  - RcloneView
  - mount
  - plex
  - media
  - feature
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 끊김 없는 Plex·Jellyfin용 rclone 마운트: Media streaming 마운트 — Google Drive, B2 또는 SFTP

:::tip[빠른 답변]

- RcloneView 1.7 이상에서는 마운트를 만들 때 **Media streaming**을 고르세요. 동영상 플레이어에 맞는 캐시와 미리 읽기 값을 채우고 폴더를 읽기 전용으로 마운트하므로, VFS 플래그를 직접 조정할 필요가 없습니다.
- 터미널 없이 Mount Manager에서 네 단계면 됩니다: 리모트 폴더 선택, **Media streaming** 선택, 마운트 위치 지정, **Save and mount**. 리모트(Google Drive, Backblaze B2 또는 SFTP)는 미리 추가해 두세요.
- 마운트와 Mount Manager는 무료입니다. 시작할 때마다 다시 마운트하려면 **Auto mount**(PLUS)가 필요합니다.

:::

영화와 TV 라이브러리를 Google Drive, Backblaze B2 버킷 또는 SFTP로 접속하는 서버에 두고, Plex나 Jellyfin이 rclone 마운트를 통해 읽습니다. 에피소드가 건너뛰거나 버퍼링으로 멈추거나 시작까지 30초가 걸리고, 포럼 글마다 서로 다른 `--vfs-*` 플래그 목록을 답으로 내놓습니다.

<!-- truncate -->

## 새로운 기능

Windows, macOS, Linux의 RcloneView 1.7 이상에서는 새 마운트 및 마운트 편집 창이 두 개의 카드로 시작합니다. **Standard**는 "For opening and saving files, such as documents and photos"입니다. **Media streaming**은 "so Plex, Jellyfin and video players can read videos without stuttering" 캐시와 미리 읽기 값을 채웁니다. 또한 읽기 전용으로 마운트하고, 최대 캐시 크기를 디스크의 여유 공간에 맞춰 정합니다. Mount Manager는 이런 마운트에 "Media streaming" 태그를 붙입니다. 두 카드 모두 Windows, macOS, Linux에서 무료입니다.

프리셋이 바꾸는 것은 읽기 경로입니다. rclone은 플레이어보다 `--buffer-size`와 `--vfs-read-ahead`만큼 앞서 읽으며, 앞의 것은 메모리에, 뒤의 것은 디스크에 둡니다([rclone mount 문서](https://rclone.org/commands/rclone_mount/), 2026년 12월 기준). Media streaming 카드는 캐시와 미리 읽기 값을 대신 채워 줍니다. 각 캐시 모드가 하는 일은 [RcloneView의 VFS 캐시로 Plex 성능 최적화](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview)를 읽어 보세요. 이 글은 설정만 다룹니다.

## 시작하기 전에

- Plex Media Server나 Jellyfin을 실행하는 같은 컴퓨터에 설치된 RcloneView 1.7 이상. 마운트는 로컬 폴더나 드라이브 문자이므로 미디어 서버가 바로 옆에 있어야 합니다. RcloneView는 데스크톱 앱이라 디스플레이가 필요합니다. 헤드리스 서버에서는 그 서버에서 rclone 명령줄을 사용하세요.
- 라이브러리가 들어 있는 리모트를 미리 추가해 두세요: Google Drive(브라우저 로그인), Backblaze B2(Application Key ID와 Application Key, [Backblaze B2 가이드](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) 참고) 또는 SFTP(호스트와 SSH 로그인, [SFTP 가이드](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp) 참고).
- 캐시용 디스크 여유 공간. 프리셋이 여유 공간에 맞춰 캐시 크기를 정하므로, 시스템 디스크가 거의 차 있으면 공간이 거의 남지 않습니다.
- 약 5분.

## 1단계 — Mount Manager를 열고 새 마운트 시작

1. **Remote** 탭을 클릭한 다음 **Mount Manager**를 클릭합니다.
2. **New mount**를 클릭합니다.
3. 리모트를 선택한 다음 **Browse**로 라이브러리 폴더(예: `Movies` 또는 `Music`)를 고릅니다.

이제 리모트 경로가 채워진 마운트 창이 보여야 합니다. 탐색기에서 시작할 수도 있습니다. [마운트 가이드](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)처럼 폴더를 선택하고 패널 도구 모음의 Mount 아이콘을 클릭하세요.

## 2단계 — Media streaming 선택

1. 창 위쪽에서 **Media streaming** 카드를 클릭합니다.
2. 캐시와 미리 읽기 필드는 프리셋이 채운 그대로 둡니다. 빈 필드에는 rclone 자체 값이 회색으로 표시되므로 아무것도 입력할 필요가 없습니다.

이제 **Media streaming**이 선택되고 **Read only**가 켜져 있어야 합니다.

<img src="/support/images/en/captures/macos/mount-media-streaming-mac-dark-01.png" alt="macOS의 RcloneView 마운트 창: Plex와 Jellyfin용 Media streaming 종류가 선택되어 읽기 전용에 캐시와 미리 읽기 값이 채워져 있고, Google Drive /Music의 마운트 위치가 /Users/Shared/RcloneView/Music이며, 공유 client ID 안내가 표시됨" class="img-large img-center" />

`client_id`가 비어 있는 Google Drive 리모트에는 스크린샷의 안내가 표시됩니다. rclone의 공유 client ID는 느리거나 403을 반환할 수 있습니다. 미디어 라이브러리는 폴더 목록을 많이 읽으므로, Plex가 마운트를 가리키게 하기 전에 [자체 Google Drive Client ID 사용하기](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)를 따라 하세요.

## 3단계 — 마운트 위치 지정

1. **Mount location**에서 Windows는 드라이브 문자를 위해 **Auto**를 그대로 두거나 목록에서 하나를 고릅니다. macOS와 Linux에서는 **Browse**를 클릭하고 `/Users/Shared/RcloneView/Movies` 같은 빈 폴더를 고릅니다.
2. 새 파일이 들어오는 SFTP 라이브러리라면 마운트 설정에서 **Refresh new files**를 설정해 다시 마운트하지 않아도 새 에피소드가 보이게 하세요. Windows에서는 cmount가 별도 프로세스로 실행될 때 이 옵션을 쓸 수 없습니다.

이제 **Mount location** 아래에 실제 경로(Windows에서는 탐색기 드라이브 이름도)가 보여야 합니다. macOS에서 Media streaming은 항상 nfsmount를 쓰므로 따로 설치할 것이 없습니다.

## 4단계 — 저장하고 마운트

1. **Save and mount**를 클릭합니다.

이제 Mount Manager에 상태가 **Mounted**이고 "Media streaming" 태그가 붙은 행이 보여야 합니다.

## 제대로 됐는지 확인

1. Mount Manager에서 요약 줄을 읽습니다: "\{n\} mounts · \{m\} mounted · 0 need attention".
2. 행의 **⋯**를 클릭한 다음 **Open folder**를 클릭합니다. Finder나 파일 탐색기에 라이브러리 폴더가 열립니다.
3. **⋯** → **Copy path**를 사용하고, 그 경로를 Plex나 Jellyfin 라이브러리의 폴더 목록에 붙여 넣습니다.
4. 긴 파일 하나를 처음부터 끝까지 재생한 다음 한 번 앞으로 건너뛰어 봅니다.

<img src="/support/images/en/captures/macos/mount-manager-mac-dark-01.png" alt="macOS의 RcloneView Mount Manager: Media streaming 태그가 붙은 Google Drive:/Music이 /Users/Shared/RcloneView/Music에, Home NAS:/Family Photos가 마운트되어 둘 다 nfsmount로 Mounted 상태이며, 요약 2 mounts · 2 mounted · 0 need attention이 표시됨" class="img-large img-center" />

마운트가 끊기면 상태가 rclone의 이유와 시각이 표시된 **Error**로 바뀌고, **Remount** 버튼으로 다시 연결할 수 있습니다.

<RvCta title="Plex용 미디어 라이브러리 마운트하기" subtitle="Media streaming을 고르면 RcloneView가 동영상 재생용 캐시와 미리 읽기 값을 채우므로, 직접 쓴 VFS 플래그 없이 라이브러리를 마운트할 수 있습니다." bullets={["Media streaming 마운트 종류, 읽기 전용", "Mount Manager에서 상태 확인과 Remount", "시작 시 Auto mount(PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 더 나아가기

- **미디어 서버가 시작되기 전에 라이브러리를 준비해 두세요.** 마운트 창에서 **Auto mount**(PLUS — 14일 무료 체험에 포함)를 켭니다. 그러면 마운트가 빠질 때마다 Mount Manager에 **Disconnected**("Auto mount is on, but this is not mounted")가 표시되어, 밤사이 재부팅된 서버를 쉽게 알아챌 수 있습니다. [시작 시 Auto Mount](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)에서 자세히 설명합니다.
- **서버를 다른 PC로 옮기나요?** Remote Manager에서 툴팁이 "Back up or restore remotes"인 메뉴를 열고 **Export remotes to a file…**(Remote Import & Export(PLUS), 7일 체험)을 사용한 다음, 새 컴퓨터에서 **Import remotes from a file…**을 사용합니다. **Leave out passwords and tokens**를 체크하지 않았다면 그 파일은 비공개로 보관하세요.

## 실패할 때

| 증상 | 원인 | 해결 |
|---|---|---|
| Plex가 파일을 추가하거나 미디어를 삭제하지 못함 | Media streaming 마운트는 설계상 읽기 전용 | 탐색기나 동기화 작업으로 파일을 추가하거나, 쓰기용 **Standard** 마운트를 하나 더 만듭니다 |
| Mount Manager의 상태가 **Error** | 연결이 끊김. rclone의 이유가 표시됨 | **Remount**를 클릭합니다. SFTP에서 **Sign-in failed**가 보이면 **Edit Remote**, 이어서 **Retry**를 사용합니다 |
| Google Drive 목록이 느리거나 403을 반환함 | 리모트가 rclone의 공유 client ID를 사용 | [자체 client ID를 만들고](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) Edit Remote에 입력합니다 |
| 재부팅 후 Plex 라이브러리가 비어 있음 | 서버가 시작될 때 마운트되어 있지 않았음 | Mount Manager에서 마운트한 다음 다시 스캔하거나, Auto mount(PLUS)를 켭니다 |
| 한 기기에서만 계속 끊김 | 마운트 문제가 아닐 수 있음: 한 [rclone 포럼 스레드](https://forum.rclone.org/t/vfs-mount-stuttering-skipping-during-plex-playback/28148)에서는 로그상 캐시에서 재생되고 있었고, 작성자는 이후 브라우저 플레이어를 의심했습니다 | 마운트 설정을 바꾸기 전에 같은 파일을 다른 플레이어에서 시험해 봅니다 |

## 자주 묻는 질문

**여전히 버퍼링됩니다. 마운트가 문제인가요?** 먼저 시간이 어디에서 쓰이는지 확인하세요. 한 [rclone 포럼 스레드](https://forum.rclone.org/t/lots-of-buffering-plex-via-rclone-mount/31367)에서는 로그상 파일이 이미 캐시에 있었고, 그래서 문제는 서버, 플레이어까지의 네트워크 또는 트랜스코딩으로 좁혀졌습니다. Plex가 다이렉트 플레이 중인지 트랜스코딩 중인지, 서버와 플레이어가 멀리 떨어져 있는지 확인하세요.

**프리셋이 채운 값을 바꿀 수 있나요?** 네. 설정은 Basic, Cache, Playback, Folder listing, Writing, Permissions, Other로 묶여 있으며 모든 필드는 계속 편집할 수 있습니다.

**Jellyfin이나 다른 플레이어에서도 되나요?** 네. 마운트는 일반 폴더나 드라이브이므로 그 컴퓨터의 어떤 미디어 서버든 읽을 수 있습니다.

## 무료 기능과 PLUS가 필요한 기능

- Media streaming 마운트 종류와 수동 마운트: 무료.
- Mount Manager, **Remount**, **Open folder**, **Copy path**: 무료.
- 시작 시 Auto mount: PLUS.
- Remote Import & Export: PLUS(7일 체험).

PLUS 기능은 14일 무료 체험에 포함됩니다. [요금 안내](https://rcloneview.com/src/pricing.html)를 확인하세요.

## 다음 단계

재생이 안정되면 [RcloneView의 VFS 캐시로 Plex 성능 최적화](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview)로 디스크와 라이브러리 크기에 맞게 캐시를 조정하세요. 같은 라이브러리를 휴대폰에서도 보고 싶나요? RcloneView Mobile은 클라우드의 동영상을 스트리밍하고(PLUS), 68개 클라우드를 무료로 탐색하고 전송할 수 있습니다: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) · [무엇을 하는 앱인지](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [rclone mount 문서](https://rclone.org/commands/rclone_mount/) · [rclone 포럼: Plex 재생 중 VFS 마운트 끊김](https://forum.rclone.org/t/vfs-mount-stuttering-skipping-during-plex-playback/28148) · [rclone 포럼: rclone 마운트를 통한 Plex 버퍼링](https://forum.rclone.org/t/lots-of-buffering-plex-via-rclone-mount/31367)

---

**관련 가이드:**

- [클라우드 스토리지를 로컬 드라이브로 마운트](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [RcloneView의 VFS 캐시로 Plex 성능 최적화 — 매끄러운 클라우드 재생](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview)
- [시작 시 Auto Mount — RcloneView로 항상 준비된 클라우드 드라이브](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)
- [시작 시 Auto Mount가 작동하지 않을 때 — RcloneView로 클라우드 드라이브 복구](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)

<CloudSupportGrid />
