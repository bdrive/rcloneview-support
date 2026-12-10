---
slug: raidrive-no-sync-use-rcloneview
title: "RaiDrive는 동기화하지 않습니다: 하나의 앱에서 클라우드를 마운트하고 동기화하기"
authors:
  - kai
description: "RaiDrive는 동기화하지 않고 마운트만 합니다. RcloneView가 FREE 라이선스로 Google Drive를 드라이브 문자로 마운트하고 OneDrive나 Amazon S3에 동기화하는 방법을 알아보세요."
keywords:
  - RaiDrive 동기화 안 됨
  - RaiDrive 동기화 대안
  - 하나의 앱에서 클라우드 스토리지 마운트와 동기화
  - RaiDrive vs RcloneView
  - Google Drive를 드라이브 문자로 연결하고 OneDrive에 동기화
  - RaiDrive Amazon S3 읽기 전용
  - Windows 무료 클라우드 드라이브 마운트
  - Windows에서 Google Drive를 Amazon S3에 동기화
  - Windows에서 클라우드 폴더 비교
  - macOS와 Linux용 RaiDrive 대안
tags:
  - RcloneView
  - comparison
  - mount
  - cloud-sync
  - windows
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# RaiDrive는 동기화하지 않습니다: 하나의 앱에서 클라우드를 마운트하고 동기화하기

:::tip[빠른 답변]

- RaiDrive는 클라우드를 Windows 탐색기의 네트워크 드라이브로 연결하지만 동기화 기능은 없습니다(2026년 6월 기준). 일반 소비자용 클라우드에 드라이브 문자만 필요하다면 무료 등급으로 충분합니다.
- 폴더를 다른 클라우드와 계속 맞춰 두고 싶다면 RcloneView가 한 창에서 둘 다 해 줍니다. Google Drive를 드라이브 문자로 마운트하고, OneDrive나 Amazon S3에 동기화한 다음, Folder Compare로 결과를 확인하세요. 터미널은 필요 없습니다.
- 마운트, 단방향 동기화, Dry Run, 기본 Folder Compare는 Amazon S3 쓰기 권한을 포함해 무료입니다. 매일 밤 실행하려면 Job Scheduling(PLUS)이 필요합니다.

:::

RaiDrive를 쓰면 Google Drive가 파일 탐색기에 드라이브 문자로 나타나고, 그 부분은 잘 작동합니다. 그런데 같은 폴더를 매주 OneDrive나 Amazon S3 버킷에 복사하고 싶어지면 설정할 것이 없다는 걸 알게 됩니다. RaiDrive는 마운트만 하고 동기화는 하지 않기 때문입니다. 두 드라이브 문자 사이에서 손으로 복사하면 한 번은 되지만, 다음번에는 무엇이 바뀌었는지 알 수 없습니다.

<!-- truncate -->

## 한눈에 보기

경쟁 제품 정보는 RaiDrive 가격 페이지에서 가져왔으며, 2026년 6월 기준입니다. 등급과 가격은 바뀔 수 있으니 결정하기 전에 [RaiDrive 가격](https://www.raidrive.com/pricing) 페이지를 확인하세요.

| | RaiDrive (2026년 6월 기준) | RcloneView |
|---|---|---|
| 플랫폼 | Windows 중심, macOS 앱 없음 | Windows, macOS, Linux |
| 클라우드를 드라이브로 마운트 | 예(네트워크 드라이브) | 예, 무료(Windows는 드라이브 문자, macOS와 Linux는 폴더) |
| 폴더 동기화 | 동기화 기능 없음 | 단방향 동기화 무료, Bidirection은 Beta |
| 무료 등급 | 광고, 드라이브 최대 8개, 포럼 지원 | 광고 없음, 마운트와 동기화 포함 |
| Amazon S3, Azure, Backblaze B2 쓰기 권한 | 무료 등급에서는 읽기 전용, Team 등급부터 또는 Essential의 유료 애드온으로 쓰기 가능 | FREE 라이선스에서 읽기/쓰기 |
| 같은 제공업체의 여러 계정 동시 사용 | 불가 | 가능, Explorer 패널 1–4개 |
| 명령줄 제어 | 없음 | rclone 엔진과 내장 Terminal 탭 |
| 제공업체 | 폭넓은 목록 | rclone을 통한 90개 이상 |

## RaiDrive가 더 나은 점

RaiDrive는 유능한 Windows 마운트 도구입니다. 리뷰어들은 먼저 다운로드하지 않고 클라우드에서 바로 미디어를 스트리밍하는 기능을 높이 평가하며, 제공업체 목록도 폭넓습니다. 무료 등급에서 Google Drive, OneDrive, Dropbox, WebDAV, SFTP, FTP에 쓸 수 있습니다. Windows PC에서 이들 중 하나에 드라이브 문자만 있으면 된다면 RaiDrive 무료 등급으로 해결됩니다.

RcloneView는 rclone의 VFS 옵션으로 마운트하고 Plex, Jellyfin, 동영상 플레이어용 **Media streaming** 마운트 종류를 제공하지만, 드라이브 문자에서 스트리밍하는 것이 전부라면 어느 도구든 할 수 있습니다.

## RcloneView가 맞는 경우

아래 워크플로는 RaiDrive로 하던 일 — Google Drive를 드라이브 문자로 쓰기 — 을 그대로 유지하면서 빠진 절반을 더합니다. Google Drive 폴더를 OneDrive나 Amazon S3 버킷에 복사하는 저장된 작업을 실행 전에 미리 확인합니다. 네 단계이며 FREE 라이선스에서 작동합니다.

### 1단계 — Google Drive를 드라이브 문자로 마운트하기

1. 아직 없다면 Google Drive 리모트를 추가합니다(**Remote** 탭 → **New Remote**, 그다음 브라우저에서 로그인).
2. **Remote** 탭에서 **Mount Manager**를 클릭한 다음 **New mount**를 클릭합니다.
3. Google Drive 리모트와 폴더를 고릅니다(**Browse**를 클릭해 선택).
4. 마운트 종류를 고릅니다. 문서와 사진에는 **Standard**, 동영상과 음악에는 **Media streaming**.
5. **Mount location**에서 **Auto**를 유지하거나 드라이브 문자를 고른 다음 **Save and mount**를 클릭합니다.

이제 **Mount Manager**에 상태가 **Mounted**인 마운트가 보이고, 파일 탐색기에 드라이브 문자가 나타날 것입니다. 스크린샷은 Windows에서 촬영했으며, macOS와 Linux에서는 마운트 지점이 드라이브 문자가 아니라 폴더입니다.

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Windows의 RcloneView Mount Manager: Google Drive Music이 Media streaming 태그와 함께 M: 드라이브로, Home NAS Family Photos 폴더가 P: 드라이브로 마운트되어 있고 둘 다 상태가 Mounted" class="img-large img-center" />

전체 옵션 목록은 [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)에 있습니다.

### 2단계 — 두 번째 클라우드로 동기화 작업 만들기

1. 대상 리모트를 추가합니다. OneDrive는 브라우저에서 로그인하고, Amazon S3는 Access Key ID, Secret Access Key, Region이 필요합니다([받는 방법](https://rcloneview.com/support/howto/cloud-storage-setting/aws-account-info)).
2. **Home** 탭에서 **Job Manager**를 열고 **Add Job**을 클릭합니다.
3. **Configure Storage**에서 Google Drive 폴더를 소스로, OneDrive 또는 S3 폴더를 대상으로 선택합니다.
4. **Job Name**을 입력합니다. 예: `gdrive-to-s3`(영문자, 숫자, `-`, `_`만 사용).
5. 방향은 **Modifying destination only**로 유지합니다. 대상이 소스와 똑같아지므로 대상에만 있는 파일은 삭제됩니다.
6. **Advanced Settings**와 **Filtering Settings**는 **Next**로 넘어가고(기본값으로 충분), 작업을 저장합니다.

이제 **Configure Storage**에 소스와 대상이 나란히 보일 것입니다. 스크린샷의 대상은 MEGA 리모트(Alias 리모트의 별 아이콘으로 표시)이며, OneDrive나 S3를 쓰면 그 리모트 이름이 보입니다.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Windows의 RcloneView Sync 대화상자 1단계 Configure Storage: 소스는 Google Drive, 대상은 MEGA alias 리모트, 동기화 방향 안내" class="img-large img-center" />

### 3단계 — Dry Run으로 미리 본 다음 실행하기

1. **Job Manager**에서 작업을 선택하고 **Dry run**을 클릭합니다.
2. 미리보기를 확인합니다. 어떤 파일이 복사되고 어떤 파일이 대상에서 삭제되는지 봅니다. 전체 목록은 **See details**를 클릭하세요.
3. 목록이 맞으면 미리보기에서 **Run**을 클릭해 미리 본 그대로 실행합니다.

이제 **Transfer** 탭에서 작업 진행 상황이 보일 것입니다. 단계는 [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) 가이드와 같습니다.

### 4단계 — Folder Compare로 양쪽 확인하기

1. 왼쪽 Explorer 패널에 Google Drive 폴더를, 오른쪽 패널에 대상 폴더를 엽니다.
2. **Home** 탭에서 **Compare**를 클릭합니다.
3. **Show left-only files**를 클릭해 오른쪽에 아직 없는 항목을 나열합니다.
4. 빠진 부분을 직접 채우려면 파일을 선택하고 **Copy →**를 클릭합니다.

이제 양쪽에 같은 파일은 동일로 표시되고, 동기화가 성공했다면 left-only에는 아무것도 남지 않을 것입니다.

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="Windows의 RcloneView Compare 창: 왼쪽은 Google Drive 루트, 오른쪽은 MEGA alias 리모트이며, 음악 파일 3개와 summer_010~summer_012가 Left Only로 표시되고 나머지는 동일" class="img-large img-center" />

<RvCta title="드라이브 문자는 그대로, 동기화는 추가로" subtitle="RcloneView는 Google Drive를 파일 탐색기에 마운트하고 같은 창에서 OneDrive나 Amazon S3에 사본을 유지합니다." bullets={["FREE에서 마운트와 단방향 동기화", "S3, Azure, B2에 무료로 쓰기", "Job Scheduling(PLUS)으로 매일 밤 실행"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 옮겨 오기

RcloneView는 RaiDrive 설정이 필요 없으므로 생각보다 옮기는 일이 간단합니다.

1. **리모트.** 각 클라우드를 RcloneView에 한 번씩 추가합니다(**New Remote**). OAuth 클라우드는 브라우저에서 로그인하고, S3, Azure, Backblaze B2는 키를 입력합니다.
2. **드라이브 문자.** 각 RaiDrive 드라이브를 **Mount Manager**에서 마운트로 다시 만듭니다. RcloneView가 시작될 때 마운트되게 하려면 **Auto mount**(PLUS — 14일 무료 체험에 포함)를 켭니다. 없으면 직접 마운트하거나 트레이 메뉴에서 마운트합니다.
3. **한 폴더에 드라이브 두 개를 피하세요.** 폴더를 RcloneView에서 마운트했다면 그 폴더의 RaiDrive 드라이브는 더 이상 쓰지 마세요. 그래야 하나의 클라우드 폴더를 두 마운트로 동시에 편집하지 않습니다.
4. **작업.** 2단계의 동기화 작업을 만듭니다. 매일 밤 실행하려면 작업의 **Scheduling** 단계에서 일정을 추가하세요. Job Scheduling(PLUS)은 RcloneView가 실행 중이어야 합니다.

## RaiDrive를 선택할 경우…

- Windows에서만 작업합니다.
- Google Drive, OneDrive, Dropbox, WebDAV, SFTP, FTP의 드라이브 문자만 필요하고, 무료 등급의 광고와 드라이브 8개 제한이 상관없습니다.
- 연결된 드라이브에서 미디어를 스트리밍하는 것이 주 용도입니다.

## RcloneView를 선택할 경우…

- 폴더를 두 번째 클라우드에 복사하거나 동기화하고, Dry Run으로 미리 보고 Folder Compare로 확인해야 합니다.
- Amazon S3, Azure, Backblaze B2에 쓰는데 그 때문에 유료 등급을 쓰고 싶지 않습니다.
- Mac이나 Linux PC도 쓰거나, 같은 클라우드의 두 계정을 나란히 엽니다.

## FAQ

**RcloneView도 데스크톱 동기화 클라이언트처럼 양방향으로 동기화할 수 있나요?** 양방향 모드인 **Bidirection**은 Beta이자 실험적 기능입니다. 백업 사본에는 안정적인 공식 모드인 **Modifying destination only**를 사용하세요.

**RaiDrive를 제거해야 하나요?** 아니요. 둘 다 설치해 둘 수 있습니다. 같은 클라우드 폴더를 두 곳에서 동시에 마운트하지만 마세요.

## 무료 기능과 PLUS가 필요한 기능

- 마운트와 마운트 해제(수동), **Media streaming** 마운트 종류, Mount Manager: 무료.
- 단방향 동기화 작업, Dry Run, Job History, 기본 Folder Compare: 무료.
- Amazon S3, Azure, Backblaze B2 쓰기 권한: 무료.
- 시작 시 Auto mount와 Job Scheduling: PLUS.

PLUS 기능은 14일 무료 체험에 포함됩니다. [가격](https://rcloneview.com/src/pricing.html)을 확인하세요.

## 다음 단계

RaiDrive에서 이미 쓰던 마운트부터 시작한 다음, 동기화 작업 하나를 추가하고 Dry Run으로 미리 보세요. [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)에서 모든 마운트 옵션을 안내합니다.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [RaiDrive 가격](https://www.raidrive.com/pricing)

---

**관련 가이드:**

- [클라우드 스토리지를 로컬 드라이브로 마운트하기](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Sync 작업 만들기](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [폴더 내용 비교하기](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [전송 전에 Dry Run으로 동기화 변경 사항 미리 보기](https://rcloneview.com/support/blog/dry-run-preview-sync-before-transfer-rcloneview)
- [마운트한 Google Drive를 Drive for desktop처럼: 중요한 캐시 설정](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [시작 시 Auto mount가 작동하지 않을 때 해결하기](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)

<CloudSupportGrid />
