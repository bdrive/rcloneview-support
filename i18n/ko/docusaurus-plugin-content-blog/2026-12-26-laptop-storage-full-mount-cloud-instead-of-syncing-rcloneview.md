---
slug: laptop-storage-full-mount-cloud-instead-of-syncing-rcloneview
title: "노트북 SSD가 가득 찼나요? 모두 동기화하는 대신 클라우드를 드라이브로 마운트하세요"
authors:
  - tayson
description: "동기화된 클라우드 파일로 노트북 SSD가 가득 찼나요? RcloneView로 Google Drive, OneDrive, Dropbox를 드라이브로 마운트하고 캐시 상한을 정한 뒤 로컬 사본을 안전하게 지우세요."
keywords:
  - '노트북 SSD 가득 참 클라우드를 드라이브로 마운트'
  - '노트북 저장 공간 부족 클라우드 동기화'
  - '동기화 대신 클라우드 스토리지 마운트'
  - '동기화 없이 Google Drive 마운트'
  - 'OneDrive를 드라이브 문자로 마운트'
  - 'Dropbox를 네트워크 드라이브로 마운트'
  - '클라우드 동기화로 SSD가 차는 것 막기'
  - 'rclone 마운트 캐시 크기 노트북'
  - 'RcloneView 마운트'
tags:
  - RcloneView
  - mount
  - google-drive
  - onedrive
  - dropbox
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 노트북 SSD가 가득 찼나요? 모두 동기화하는 대신 클라우드를 드라이브로 마운트하세요

:::tip[빠른 답변]

- RcloneView에서 Google Drive, OneDrive 또는 Dropbox를 마운트하세요. 파일은 클라우드에 그대로 있고, 파일 탐색기나 Finder에서 열며, 디스크에는 직접 정한 크기의 캐시만 남습니다.
- 터미널 없이 다섯 단계입니다. 클라우드를 연결하고, 마운트를 만들고, 캐시 상한을 정하고, 마운트한 다음, 기존 동기화 사본을 올바른 순서로 지웁니다. 파일을 열려면 인터넷 연결이 필요합니다.
- 마운트와 캐시 설정은 무료입니다. 시작할 때 저절로 다시 마운트하는 기능은 Auto mount (PLUS)입니다.

:::

노트북 SSD는 256 GB인데, Google Drive, OneDrive, Dropbox 동기화 폴더가 대부분을 차지했습니다. 일주일에 여는 파일은 열두 개 남짓이지만, 모든 파일의 전체 사본이 디스크에 있습니다. 파일을 가까이 두고 싶을 뿐, 전부 두 번 저장하고 싶은 것은 아닙니다.

<!-- truncate -->

## 시작하기 전에

- Windows, macOS 또는 Linux용 **RcloneView 1.7 이상**.
- **시스템에 필요한 경우 마운트 드라이버.** Windows 마운트는 WinFsp를 사용하며, 아직 설치해야 한다면 마운트 창에 주소가 표시됩니다. Linux에는 FUSE(fuse3 권장)와 데스크톱 세션이 필요합니다. macOS는 내장 NFS 클라이언트를 사용하므로 추가할 것이 없습니다.
- 캐시를 위한 **몇 GB의 여유 공간**.
- **오프라인에서 필요한 폴더 목록.** 이 폴더들은 계속 동기화해 두세요. 마운트는 연결 없이 파일을 열 수 없습니다.

## 동기화, 온라인 전용, 마운트: 무엇이 디스크를 쓰나

| 방식 | SSD에 남는 것 | 오프라인 사용 |
|---|---|---|
| 전체 동기화, 즉 Google Drive의 "미러링" | 모든 파일의 완전한 사본 | 가능 |
| 클라우드 자체 앱의 온라인 전용 파일 | 열어 본 파일(온라인 전용으로 되돌릴 때까지) | 열어 본 파일만 |
| RcloneView 마운트 | 직접 정한 크기 제한이 있는 캐시 | 불가, 온라인용으로 생각하세요 |

클라우드를 하나만 쓰고 그 앱이 마음에 든다면 온라인 전용 파일만으로 충분할 수 있습니다(5단계). 클라우드가 여러 개이거나, 각각 캐시 제한을 두고 싶거나, 동기화 앱 세 개를 돌리고 싶지 않다면 마운트가 더 알맞습니다.

rclone 포럼의 한 사용자는 마운트한 Google Drive가 Google 클라이언트처럼 모든 파일을 디스크에 두기를 원했지만, [마운트로는 그렇게 할 수 없다](https://forum.rclone.org/t/suggested-settings-to-have-an-rclone-mounted-google-drive-behave-like-googles-app/53539)는 답을 들었습니다. 가득 찬 노트북에서는 바로 그 점이 장점입니다.

## 1단계 — 클라우드 연결하기

1. **Remote** 탭에서 **New Remote**를 클릭합니다.
2. **Google Drive**, **Microsoft OneDrive** 또는 **Dropbox**를 고르고 이름을 지정합니다.
3. 열리는 브라우저 창에서 계정에 로그인하고 접근을 허용합니다.

이제 **Remote Manager**에 각 클라우드가 보여야 합니다. 로그인 화면은 [자동 로그인 가이드](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)에 나와 있습니다. 매일 쓸 Google Drive라면 rclone의 공유 클라이언트 ID가 느릴 수 있으므로 [자신의 클라이언트 ID를 만드세요](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

## 2단계 — 마운트 만들기

1. **Remote** 탭에서 **Mount Manager**를 클릭한 다음 **New mount**를 클릭합니다.
2. 리모트를 선택합니다. 클라우드 전체를 마운트하려면 경로를 비워 두고, 폴더 하나만 고르려면 **Browse**를 사용합니다.
3. 문서와 사진을 열고 저장하기 위한 **Standard** 카드를 선택합니다. **Media streaming**은 읽기 전용으로 마운트되므로 여기서는 건너뜁니다.
4. **Basic**에서 **Mount location**을 설정합니다. Windows에서는 `Auto`를 그대로 두거나 비어 있는 드라이브 문자를 고릅니다.
5. `Work Drive`처럼 **Volume name**을 입력합니다.

이제 리모트와 위치가 채워져 있어야 합니다. 아직 저장하지 마세요.

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-02.png" alt="Windows용 RcloneView의 Mount 창. Mount location 목록이 열려 있고 Auto, 비어 있는 드라이브 문자, 로컬 드라이브로 표시된 C:와 D:, Google Drive 마운트가 이미 사용 중인 M:이 보인다" class="img-large img-center" />

*Windows 화면입니다. macOS와 Linux에서는 마운트 위치가 드라이브 문자가 아니라 폴더입니다. **Browse**로 빈 폴더를 고르세요.*

다른 옵션은 [마운트 가이드](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)에서 다룹니다.

## 3단계 — 마운트가 커지지 않도록 캐시 상한 정하기

마운트도 디스크를 조금은 사용합니다. 얼마나 쓸지는 **Cache** 그룹의 세 필드가 결정합니다.

| 필드 | SSD가 거의 찼을 때 | 하는 일 |
|---|---|---|
| **Cache mode** | `writes` (RcloneView 기본값) | 읽기만 하는 파일은 클라우드에서 바로 가져옵니다. 편집하거나 저장하는 파일은 업로드 전에 디스크를 거칩니다 |
| **Maximum cache size** | `5G` | 값이 없으면 rclone은 제한을 두지 않습니다 |
| **Cache retention time** | 비워 두기 (rclone 기본값은 `1h`) | 이 시간 동안 아무도 건드리지 않은 캐시 파일은 삭제됩니다 |

1. **Cache** 그룹을 열고 **Cache mode**가 `writes`인지 확인합니다.
2. **Maximum cache size**에 `5G`를 입력합니다.

이제 필드에 입력한 크기가 보이고, 빈 필드에는 rclone 기본값이 회색으로 보여야 합니다.

이 제한은 절대적인 벽이 아닙니다. rclone은 일정 간격으로 확인하며, 열려 있는 파일은 캐시에서 제거할 수 없습니다([rclone mount: VFS 파일 캐싱](https://rclone.org/commands/rclone_mount/#vfs-file-caching), 2026년 12월 기준). 여유 공간을 조금 남겨 두세요.

## 4단계 — 마운트하고 실제 파일로 테스트하기

1. **Save and mount**를 클릭합니다.
2. **Mount Manager**에서 해당 행의 **Status**를 확인합니다.
3. ⋯ 메뉴를 열고 **Open folder**를 클릭합니다.
4. 마운트에서 문서를 열어 단어 하나를 바꾸고, 저장한 뒤 닫습니다.
5. 클라우드 웹사이트에서 같은 파일을 확인합니다.

이제 목록에 **Mounted**가 보이고, 편집한 내용이 온라인에도 보여야 합니다. rclone은 파일이 닫히고 몇 초 동안 건드리지 않은 뒤에 업로드하므로 잠시 기다리세요.

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Windows용 RcloneView의 Mount Manager. Google Drive의 Music 폴더가 M:에, Home NAS의 Family Photos 폴더가 P:에 마운트되어 있고 둘 다 상태가 Mounted로 표시된다" class="img-large img-center" />

*Windows 화면입니다. macOS와 Linux에서는 **Mount point** 열에 폴더 경로가 표시됩니다.*

디스크를 채우고 있는 클라우드마다 1~4단계를 반복하세요.

## 5단계 — 올바른 순서로 동기화 사본 지우기

:::danger[아직 동기화 중인 폴더의 파일을 삭제하지 마세요]
동기화 앱이 연결된 상태에서 해당 폴더의 파일을 삭제하면 클라우드에서도 삭제됩니다. 마운트한 드라이브도 마찬가지입니다. 실제 클라우드 파일을 보여 주기 때문입니다.
:::

1. 각 동기화 앱이 작업을 마칠 때까지 기다립니다. 상태에 대기 중인 항목이 없어야 합니다.
2. 클라우드 웹사이트를 열어 최근 파일이 있는지 확인합니다.
3. 클라우드마다 한 열을 고릅니다.

| 클라우드 | 앱은 유지하고 공간만 확보 | 앱 사용 중단 |
|---|---|---|
| Google Drive | Settings > Preferences > Folders from Drive > **Stream files**를 선택하고, Drive for desktop을 종료한 뒤, 기존 미러링 폴더를 삭제합니다([Google](https://support.google.com/drive/answer/13401938)) | 똑같이 한 다음 Drive for desktop을 다시 켜지 않습니다 |
| OneDrive | 폴더를 우클릭 > **Free up space** ([Microsoft](https://support.microsoft.com/en-us/office/save-disk-space-with-onedrive-files-on-demand-for-windows-0e6860d3-d9f3-4971-b321-7092438fb38e)) | OneDrive 설정 > **Account** > **Unlink this PC** (macOS에서는 **Unlink this Mac**) ([Microsoft](https://support.microsoft.com/en-us/office/turn-off-disable-or-uninstall-onedrive-f32a17ce-3336-40fe-9c38-6efb09f944b0)), 그런 다음 로컬 폴더를 삭제합니다 |
| Dropbox | 폴더를 우클릭 > **Make online-only** ([Dropbox](https://help.dropbox.com/sync/make-files-online-only)) | 앱을 제거합니다. 폴더는 디스크에 남으므로 이어서 폴더를 삭제합니다([Dropbox](https://help.dropbox.com/installs/uninstall-dropbox)) |

*각 서비스의 메뉴는 2026년 12월 기준입니다.*

**OneDrive 폴더를 삭제하기 전에 확인하세요.** OneDrive가 바탕 화면, 문서 또는 사진 폴더를 백업하고 있다면 그 파일들은 OneDrive 폴더 안에 있습니다. 백업을 중지하면 Windows에서는 파일을 OneDrive에만 둘지 PC에만 둘지 묻고, Mac에서는 파일이 OneDrive 폴더에 그대로 남습니다([Microsoft](https://support.microsoft.com/en-us/office/back-up-your-folders-with-onedrive-d61a7930-a6fb-4b95-b28a-6552e77c3057)). 노트북에 남길 파일을 먼저 밖으로 옮기거나, **Free up space**를 쓰고 앱을 유지하세요.

이제 휴지통을 비우면 여유 공간이 늘어나고, 모든 파일은 클라우드 웹사이트에 그대로 있어야 합니다.

## 제대로 되었는지 확인

1. 파일 탐색기나 Finder에서 마운트한 드라이브를 열고 폴더 몇 개를 살펴봅니다.
2. 시스템 디스크의 여유 공간을 지금 확인하고 며칠 뒤에 다시 확인합니다. 계속 줄어든다면 **Maximum cache size**를 낮추세요.

<img src="/support/images/en/captures/windows/mount-explorer-win-dark-01.png" alt="RcloneView가 마운트한 드라이브 Home NAS Family Photos (P:)가 열린 Windows 파일 탐색기. 2025 Summer 폴더에 사진 썸네일 열두 장이 보인다" class="img-large img-center" />

*Windows 파일 탐색기에서 연 NAS 폴더 마운트입니다. 클라우드 마운트도 같은 방식으로 열립니다. macOS와 Linux에서는 폴더로 열립니다.*

<RvCta title="클라우드를 사본이 아닌 드라이브로" subtitle="RcloneView는 Google Drive, OneDrive, Dropbox를 한 창에서 마운트하고, 각각 별도의 캐시 제한을 설정할 수 있게 해 줍니다." bullets={["수동 마운트는 무료", "마운트별 캐시 크기 제한", "시작 시 Auto mount (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 한 걸음 더 — 다시 시작한 뒤에도 드라이브 준비해 두기

수동 마운트는 재부팅 후 **Mount Manager**나 트레이 아이콘에서 다시 시작해야 합니다. 이 과정을 건너뛰려면:

1. **General settings**에서 **Launch at login**을 켭니다.
2. **Mount Manager**에서 드라이브의 마운트를 해제하고, ⋯ 메뉴를 열어 **Edit**를 클릭합니다.
3. **Auto mount** (PLUS — 14일 무료 체험에 포함)를 켜고 저장합니다.

이제 다음에 로그인하면 드라이브가 다시 나타나야 합니다. 나타나지 않으면 Mount Manager가 해당 행을 **Disconnected**로 표시합니다.

동기화 사본을 지우고 나면 클라우드에 있는 파일이 마지막 사본일 수 있습니다. **Copy** 작업으로 외장 디스크나 두 번째 클라우드에 백업하세요. 직접 실행하면 무료이고, 매주 자동으로 실행하려면 Job Scheduling (PLUS)을 사용합니다.

## 문제가 생기면

| 증상 | 원인 | 해결 방법 |
|---|---|---|
| 디스크가 다시 가득 참 | **Maximum cache size**가 비어 있거나, **Cache mode**가 `full`이고 제한이 큼 | 더 작은 크기로 정하고 다시 마운트하세요. [VFS 캐시 디스크 가득 참 오류 해결](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview)을 참고하세요 |
| 30 MB PDF가 매번 느리게 열림 | `writes` 모드에서는 읽을 때마다 클라우드에서 가져옴 | 읽은 내용도 보관하는 `full`을 크기 제한과 함께 사용하세요. [느린 파일 열기 해결](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview)을 참고하세요 |
| 기차나 비행기에서 파일이 열리지 않음 | 마운트에 연결이 없음 | 해당 폴더는 계속 동기화하거나, 떠나기 전에 디스크로 복사하세요 |
| 상태가 **Error**로 표시됨 | 드라이브 문자가 이미 사용 중인 경우처럼 rclone이 마운트하지 못함 | 행에 표시된 이유를 읽고 **Edit**로 고친 다음 **Remount**를 클릭하세요 |
| 편집한 내용이 아직 온라인에 없음 | 업로드가 끝나기 전에 노트북이 절전 모드로 들어갔거나 RcloneView가 닫힘 | 같은 설정으로 드라이브를 다시 마운트하세요. rclone이 대기 중인 업로드를 이어서 진행합니다 |

## FAQ

**마운트에서 프로그램을 실행하거나 영상을 편집할 수 있나요?** 문서와 사진에는 잘 맞습니다. 영상 프로젝트와 데이터베이스는 작업 파일을 SSD로 복사해 쓰고, 끝나면 다시 넣어 두세요.

## 무료 기능과 PLUS가 필요한 기능

- 클라우드 연결, 수동 마운트, Mount Manager: 무료.
- 캐시 모드, 크기, 보관 시간 설정: 무료.
- 시작 시 Auto mount: PLUS.
- 직접 실행하는 Copy 작업: 무료. Job Scheduling: PLUS.

PLUS 기능은 14일 무료 체험에 포함됩니다. [가격 안내](https://rcloneview.com/src/pricing.html)를 참고하세요.

## 다음 단계

공간을 가장 많이 차지하는 클라우드부터 시작해 며칠 동안 마운트로 써 본 다음, 그 클라우드의 로컬 사본을 지우세요. 계속 이렇게 쓰기로 했다면 [시작 시 자동 마운트](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)를 따라 하세요.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [rclone mount](https://rclone.org/commands/rclone_mount/) · [Google Drive 고객센터: 파일 스트리밍 및 미러링](https://support.google.com/drive/answer/13401938) · [Microsoft: OneDrive 파일 주문형](https://support.microsoft.com/en-us/office/save-disk-space-with-onedrive-files-on-demand-for-windows-0e6860d3-d9f3-4971-b321-7092438fb38e) · [Dropbox: 온라인 전용 파일](https://help.dropbox.com/sync/make-files-online-only)

---

**관련 가이드:**

- [클라우드 스토리지를 로컬 드라이브로 마운트하기](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [시작 시 자동 마운트 — RcloneView로 항상 준비된 클라우드 드라이브](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)
- [마운트한 Google Drive를 Drive for Desktop처럼 쓰기: 중요한 캐시 설정](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [VFS 캐시 디스크 가득 참 오류 해결](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview)

<CloudSupportGrid />
