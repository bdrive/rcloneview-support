---
slug: mount-cloud-storage-on-macos-nfsmount-explained-rcloneview
title: "macOS에서 클라우드 스토리지 마운트: nfsmount, FUSE-T, macFUSE 비교 — 커널 확장 없이"
authors:
  - robin
description: "macOS에서 클라우드 스토리지 마운트: nfsmount, FUSE-T, macFUSE가 각각 무엇인지, RcloneView가 왜 nfsmount로 Google Drive, OneDrive, SMB를 Finder에 마운트하는지, 그리고 설정 단계."
keywords:
  - macOS 클라우드 스토리지 마운트 nfsmount FUSE-T macFUSE 비교
  - rclone nfsmount macOS
  - macFUSE 없이 Mac에서 rclone mount
  - FUSE-T vs macFUSE vs nfsmount
  - Finder에 Google Drive 마운트
  - Mac에서 OneDrive를 폴더로 마운트
  - Mac rclone SMB 공유 마운트
  - RcloneView Mount Manager macOS
  - rclone mount Mac Sequoia
  - 커널 확장 없는 macOS 클라우드 드라이브
tags:
  - RcloneView
  - macos
  - mount
  - google-drive
  - onedrive
  - smb
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# macOS에서 클라우드 스토리지 마운트: nfsmount, FUSE-T, macFUSE 비교 — 커널 확장 없이

:::tip[빠른 답변]

- macOS에서 RcloneView는 **nfsmount**로 마운트합니다. rclone이 Mac에서 작은 NFS 서버를 실행하고, macOS에 내장된 NFS 클라이언트가 이를 폴더에 연결합니다. macFUSE(커널 확장)나 FUSE-T를 설치하지 않습니다.
- 터미널 없이 Mount Manager에서 네 단계: 리모트 폴더 선택, **Standard** 또는 **Media streaming** 선택, 빈 폴더를 마운트 위치로 지정, **Save and mount**. macOS 12.7 이상, RcloneView 1.7 이상, 그리고 이미 추가된 리모트가 필요합니다.
- 마운트, 두 가지 마운트 종류, Mount Manager는 무료입니다. 로그인할 때마다 다시 마운트하려면 **Auto mount**(PLUS)가 필요합니다.

:::

Google Drive, OneDrive 또는 사무실 SMB 공유를 Finder에서 다른 폴더처럼 보고 싶습니다. "rclone mount Mac"을 검색하면 세 가지 답이 나옵니다. macFUSE 설치, FUSE-T 설치, 또는 nfsmount 사용 — 각각 불만이 가득한 포럼 스레드와 함께요. 이 글은 각각이 무엇을 하는지 설명하고, RcloneView가 사용하는 방식을 설정합니다.

<!-- truncate -->

## nfsmount, FUSE-T, macFUSE: 각각 무엇인가

rclone은 리모트를 Mac 폴더에 세 가지 방법으로 연결할 수 있습니다([rclone mount 문서](https://rclone.org/commands/rclone_mount/), 2026년 12월 기준):

| 방식 | 폴더가 나타나는 방법 | 설치할 것 | 사용처 |
|---|---|---|---|
| **nfsmount** | rclone이 NFS 서버를 시작하고 macOS 내장 NFS 클라이언트로 마운트합니다([rclone nfsmount](https://rclone.org/commands/rclone_nfsmount/)) | 추가 설치 없음 | macOS의 RcloneView(기본값; Media streaming 종류는 항상 사용) |
| **macFUSE** | macOS 커널 확장(kext)을 로드하는 전통적인 FUSE 드라이버 | macFUSE, 그리고 커널 확장 허용 | rclone 명령줄(`rclone mount`) |
| **FUSE-T** | 로컬 NFSv4 서버를 통해 "마운트"하는 대체 FUSE 시스템; kext 없음 | FUSE-T | rclone 명령줄(`rclone mount`) |

macOS 26 이상에서는 FUSE-T가 Apple의 FSKit도 사용할 수 있습니다. 한 rclone 포럼 사용자가 명령줄용 [설정 방법을 설명](https://forum.rclone.org/t/macos-rclone-mount-with-fuse-t-via-fskit/53608)했으며, 시스템 설정에서 확장을 활성화하는 데 몇 번의 시도가 필요했다고 보고했습니다.

이것이 의미하는 바: RcloneView의 마운트 창은 macFUSE, FUSE-T, FSKit을 사용하지 않습니다. nfsmount를 사용하기 때문에 아무것도 설치할 필요가 없고 커널 확장에 대한 보안 프롬프트도 나타나지 않습니다. 다른 도구 때문에 이미 macFUSE나 FUSE-T를 설치했다면 그대로 두어도 됩니다. RcloneView에는 필요하지 않습니다.

아래 단계에서 중요한 nfsmount 동작이 두 가지 있습니다. VFS 캐시 모드가 없으면 macOS의 NFS 마운트는 읽기 전용입니다. `writes`를 사용하면 저장한 파일이 먼저 로컬 캐시에 기록되고, 파일이 닫히고 몇 초 동안 사용되지 않은 후 업로드됩니다(rclone의 `--vfs-write-back`, 기본값 5초)([rclone mount 문서](https://rclone.org/commands/rclone_mount/)).

## 시작하기 전에

- macOS 12.7 이상; RcloneView 1.7 이상(Intel 또는 Apple Silicon, 같은 앱).
- RcloneView에 추가된 리모트: Google Drive 또는 OneDrive(브라우저에서 로그인), 또는 SMB 공유(호스트, 사용자 이름, 비밀번호). [리모트 스토리지 추가 및 관리](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)를 참고하세요.
- 마운트할 빈 폴더, 예: `/Users/Shared/RcloneView/Work`. 데스크탑, 문서, 다운로드 밖의 폴더를 쓰면 macOS 개인정보 보호 프롬프트를 피할 수 있습니다.
- 캐시용 여유 디스크 공간.
- 약 5분.

## 1단계 — Mount Manager에서 새 마운트 시작

1. **Remote** 탭을 클릭한 다음 **Mount Manager**를 클릭합니다.
2. **New mount**를 클릭합니다.
3. 리모트를 선택한 다음 **Browse**로 마운트할 폴더를 선택합니다. 예: OneDrive의 `Work` 또는 SMB 서버의 공유 폴더.

이제 리모트 경로가 채워진 마운트 창과 상단의 카드 두 개가 보입니다. 탐색기에서 시작할 수도 있습니다. [마운트 가이드](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)에 나온 것처럼 폴더를 선택하고 패널 도구 모음의 Mount 아이콘을 클릭하세요.

## 2단계 — Standard 또는 Media streaming 선택

1. 편집하는 문서, 스프레드시트, 사진에는 **Standard**("For opening and saving files, such as documents and photos")를 클릭합니다.
2. 플레이어가 읽기만 하는 음악이나 비디오 라이브러리에는 **Media streaming**을 클릭합니다. 캐시와 미리 읽기 값을 채우고, 읽기 전용으로 마운트하며, 여유 디스크 공간에 맞춰 최대 캐시 크기를 정합니다.

이제 선택한 항목이 강조 표시됩니다. macOS에서 Media streaming은 nfsmount로 고정됩니다.

<img src="/support/images/en/captures/macos/mount-media-streaming-mac-dark-01.png" alt="macOS의 RcloneView 마운트 창. Google Drive /Music 폴더에 Media streaming 카드가 선택되어 있고, 마운트 위치 /Users/Shared/RcloneView/Music, 읽기 전용 캐시와 미리 읽기 값이 채워져 있으며, 공용 Google Drive client ID에 대한 안내가 표시됨" class="img-large img-center" />

스크린샷의 안내 띠는 `client_id`가 없는 Google Drive 리모트에 나타납니다. rclone의 공용 client ID는 느리거나 403을 반환할 수 있습니다. Finder는 폴더 목록을 자주 읽으므로 먼저 [자체 Google Drive Client ID 사용하기](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)를 따르세요.

## 3단계 — 마운트 위치 설정과 캐시 모드 확인

1. **Mount location** 옆의 **Browse**를 클릭하고 빈 폴더를 선택합니다.
2. **Mount type**은 **nfsmount**로 둡니다.
3. Standard 마운트에서는 **Cache mode**를 **writes**(기본값)로 유지합니다. off로 설정하면 NFS 마운트가 읽기 전용이 됩니다.
4. 선택 사항: Finder에서 알아볼 수 있도록 `OneDrive Work` 같은 **Volume name**을 입력합니다.

이제 **Mount location** 아래에 전체 경로가 보입니다.

## 4단계 — 저장하고 마운트

1. **Save and mount**를 클릭합니다.
2. Mount Manager에서 새 행의 **⋯**를 클릭한 다음 **Open folder**를 클릭합니다.

이제 마운트 위치 안에 클라우드 폴더가 있는 Finder 창이 보입니다.

## 제대로 되었는지 확인

1. Mount Manager에서 행에 **Mounted**, 소스, 마운트 지점, 방식 nfsmount가 표시됩니다. 요약 줄은 "\{n\} mounts · \{m\} mounted · 0 need attention"입니다.
2. Standard 마운트에서 Finder로 작은 파일 하나를 폴더에 복사합니다. 몇 초 기다린 다음, RcloneView 탐색기 창에서 같은 리모트를 열고 새로고침을 클릭합니다. 파일이 있습니다.
3. 다른 앱이 폴더 위치를 물으면 **⋯** → **Copy path**를 사용합니다.

<img src="/support/images/en/captures/macos/mount-manager-mac-dark-01.png" alt="macOS의 RcloneView Mount Manager. Media streaming 태그가 붙은 Google Drive:/Music과 Home NAS:/Family Photos 두 행이 모두 nfsmount로 Mounted 상태이며, 요약은 2 mounts · 2 mounted · 0 need attention" class="img-large img-center" />

<RvCta title="macFUSE 없이 클라우드를 Finder에" subtitle="RcloneView는 macOS에서 nfsmount로 Google Drive, OneDrive, SMB 공유를 마운트하므로 설치하거나 승인할 커널 확장이 없습니다." bullets={["Standard와 Media streaming 마운트 종류", "Mount Manager에서 상태 확인과 Remount", "로그인 시 Auto mount (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 더 나아가기

- **로그인할 때마다 마운트.** 마운트 창에서 **Auto mount**(PLUS — 14일 무료 체험에 포함)를 켭니다. 나중에 마운트가 빠져 있으면 Mount Manager에 **Disconnected**("Auto mount is on, but this is not mounted")가 표시됩니다.
- **Finder 대신 작업으로 백업.** Finder로 마운트에 복사하면 업로드 진행 상황이 보이지 않는다는 것을 [rclone 포럼](https://forum.rclone.org/t/issues-rclone-mount-mac-sequoia/49600)의 사용자들이 확인했습니다. 로컬 폴더를 매일 밤 백업하려면 Job Manager에서 Copy 작업을 만드세요. **Transfer** 탭에 진행 상황이 표시되고 Job History에 각 실행이 남습니다. Job Scheduling(PLUS)은 매일 정해진 시간에 실행합니다. [Sync 작업 만들기](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) 가이드가 대화 상자를 안내합니다.

## 실패할 때

| 증상 | 원인 | 해결 |
|---|---|---|
| Finder가 큰 복사를 즉시 끝냈지만 파일이 아직 클라우드에 없음 | 파일이 VFS 캐시로 갔고, rclone은 파일이 닫힌 후 업로드함 | 마운트 해제나 종료 전에 기다립니다. 대량 작업에는 Copy 작업을 쓰고 **Transfer** 탭을 확인합니다 |
| Finder가 폴더에 저장할 수 없다고 함 | 마운트가 **Media streaming**(읽기 전용)이거나 **Cache mode**가 off | **Cache mode** writes인 **Standard** 마운트를 사용합니다 |
| 마운트를 통해 큰 파일 읽기가 매우 느림 | 한 rclone 포럼 사용자가 macOS 업데이트 후 nfsmount 읽기가 느리다고 [보고](https://forum.rclone.org/t/nfsmount-on-macos-extremely-slow/52253)함 | 재생에는 **Media streaming**을 사용하고, 큰 파일은 Finder 대신 작업으로 복사합니다 |
| 마운트나 미리보기가 멈춤; iCloud 비공개 릴레이가 켜져 있음 | 비공개 릴레이와 일반 HTTP를 쓰는 리모트의 조합 | Settings → Embedded Rclone → **Compatible DNS mode** |
| 상태 **Error**, 또는 SMB 공유에서 **Sign-in failed** | 연결이 끊겼거나 비밀번호가 거부됨 | **Remount**를 클릭합니다. 로그인 실패 시 **Edit Remote** 후 **Retry** |
| "Too many open files" | macOS의 기본 파일 핸들 제한 | [파일 핸들 제한 늘리기](https://rcloneview.com/support/howto/FAQ/increase-file-handle-limit-on-macos) |

## FAQ

**RcloneView로 클라우드 스토리지를 마운트하려면 macFUSE가 필요한가요?** 아니요. RcloneView는 macOS에 이미 있는 NFS 클라이언트를 사용하는 nfsmount로 마운트합니다.

**RcloneView가 FUSE-T나 FSKit으로 마운트할 수 있나요?** 아니요. 마운트 창은 nfsmount를 사용합니다. FUSE-T와 FSKit은 RcloneView 밖의 rclone 명령줄용 옵션입니다.

**마운트한 폴더가 왜 비어 보이나요?** 마운트 위치가 macOS가 보호하는 데스크탑, 문서, 다운로드 안에 있을 수 있습니다. [Mac에서 로컬 폴더가 보이지 않을 때](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac)처럼 접근 권한을 주거나 `/Users/Shared`에 마운트하세요.

## 무료와 PLUS 기능

- 수동 마운트, Standard와 Media streaming 마운트 종류: 무료.
- Mount Manager, **Remount**, **Open folder**, **Copy path**: 무료.
- Copy 작업, Transfer 탭, Job History: 무료.
- 로그인 시 Auto mount: PLUS.
- Job Scheduling: PLUS.

PLUS 기능은 14일 무료 체험에 포함됩니다. [가격](https://rcloneview.com/src/pricing.html)을 참고하세요.

## 다음 단계

마운트한 Google Drive에서 파일을 열 때 느리다면 다음으로 캐시를 조정하세요: [마운트한 Google Drive를 Drive for Desktop처럼 쓰기](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview). 음악이나 비디오 라이브러리를 마운트하나요? RcloneView Mobile은 이를 휴대폰으로도 스트리밍하고(PLUS) 68개 클라우드를 무료로 탐색하고 전송할 수 있게 해줍니다: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) · [무엇을 하는지](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [rclone mount 문서](https://rclone.org/commands/rclone_mount/) · [rclone nfsmount](https://rclone.org/commands/rclone_nfsmount/) · [rclone 포럼: macOS Sequoia에서 마운트](https://forum.rclone.org/t/issues-rclone-mount-mac-sequoia/49600) · [rclone 포럼: FSKit을 통한 FUSE-T](https://forum.rclone.org/t/macos-rclone-mount-with-fuse-t-via-fskit/53608) · [rclone 포럼: macOS에서 느린 nfsmount](https://forum.rclone.org/t/nfsmount-on-macos-extremely-slow/52253)

---

**관련 가이드:**

- [클라우드 스토리지를 로컬 드라이브로 마운트](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [마운트한 Google Drive를 Drive for Desktop처럼: 중요한 캐시 설정](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [시작 시 Auto mount가 동작하지 않을 때 — RcloneView로 클라우드 드라이브 복원](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)
- [끊김 없는 Plex와 Jellyfin용 rclone 마운트: Media Streaming 마운트](https://rcloneview.com/support/blog/media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview)

<CloudSupportGrid />
