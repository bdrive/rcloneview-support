---
slug: google-drive-on-linux-mount-sync-without-official-client-rcloneview
title: "2026년 Linux에서 Google Drive 사용하기: 공식 클라이언트 없이 마운트하고 동기화하기"
authors:
  - jay
description: "공식 클라이언트 없이 Linux에서 Google Drive를 사용하세요. RcloneView에 연결하고, 파일 관리자에 마운트하고, 오프라인용 폴더를 동기화하는 방법을 단계별로 안내합니다."
keywords:
  - "2026년 Linux에서 Google Drive 사용하기: 공식 클라이언트 없이 마운트하고 동기화하기"
  - "Linux에서 Google Drive"
  - "Google Drive Linux 클라이언트"
  - "Linux Google Drive 마운트"
  - "Linux Google Drive 동기화"
  - "Google Drive Linux GUI"
  - "rclone GUI Linux Google Drive"
  - "Linux Google Drive 오프라인 폴더"
  - "rclone Google Drive 자체 client ID"
  - "Linux Google Drive 자동 마운트"
tags:
  - RcloneView
  - linux
  - google-drive
  - mount
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 2026년 Linux에서 Google Drive 사용하기: 공식 클라이언트 없이 마운트하고 동기화하기

:::tip[빠른 답변]

- Google은 Linux 데스크톱용 Drive 앱을 제공하지 않습니다. RcloneView에 Drive를 연결하고, 평소 쓰는 파일은 폴더로 마운트하고, 오프라인에서 필요한 폴더는 동기화 작업으로 받아 두세요.
- 다섯 단계입니다. Google 계정, X11 또는 Wayland 데스크톱 세션, GTK+ 3, FUSE가 필요합니다. 터미널은 패키지를 설치할 때만 씁니다.
- 마운트, 단방향 동기화, Dry Run은 무료입니다. 시작할 때 마운트하는 기능은 Auto mount (PLUS), 정해진 시간에 동기화하는 기능은 Job Scheduling (PLUS)입니다.

:::

데스크톱을 Linux로 옮겼는데 문서는 여전히 Google Drive에 있습니다. 파일 하나라면 브라우저로도 충분하지만, 파일 관리자와 모든 저장 대화상자에서 Drive를 쓰고 싶고, 신호가 없는 기차 안에서도 열리는 프로젝트 폴더도 하나 필요합니다.

<!-- truncate -->

## 시작하기 전에

- **기다릴 공식 앱이 없습니다.** Google의 시스템 요구 사항에는 데스크톱용 Drive가 Windows와 macOS용으로 나와 있고, Linux에 대해서는 "The desktop version isn't available"(데스크톱 버전을 사용할 수 없음)라고 적혀 있습니다([Google Drive 고객센터](https://support.google.com/drive/answer/2375082), 2026년 12월 기준).
- **64비트 Linux 데스크톱**: x86_64 또는 aarch64, X11 또는 Wayland, GTK+ 3이 필요합니다. RcloneView는 그래픽 앱이므로 디스플레이가 없는 서버에서는 실행되지 않습니다.
- **마운트용 FUSE.** `fuse3` 패키지를 권장합니다.
- **RcloneView 1.7 이상.** rclone이 포함되어 있어 따로 내려받을 것이 없습니다.
- **마운트할 빈 폴더**: 예를 들면 `~/GoogleDrive`입니다.

마운트와 동기화는 해결하는 문제가 다르므로 폴더마다 정하세요.

| 하고 싶은 일 | 사용할 기능 | 파일이 있는 곳 |
|---|---|---|
| Drive 전체에서 파일을 열고, 편집하고, 저장하기 | 마운트 | Google Drive에 있으며 열 때 가져옴 |
| 연결 없이 폴더에서 작업하기 | 동기화 작업, Drive → 컴퓨터 | 디스크에 전체 사본 |
| 로컬 폴더의 사본을 Drive에 보관하기 | 동기화 또는 복사 작업, 컴퓨터 → Drive | 디스크와 Drive 양쪽 |

## 1단계 — RcloneView 설치하기

1. [다운로드 페이지](https://rcloneview.com/src/download.html)에서 시스템에 맞는 패키지를 받습니다. Debian과 Ubuntu는 `.deb`, Fedora와 RHEL은 `.rpm`, 다른 배포판은 `.AppImage`입니다.
2. 다운로드 폴더에서 터미널을 열고 해당하는 줄을 실행합니다.

```bash
# Debian, Ubuntu and relatives
sudo dpkg -i rclone_view-*-linux-*.deb

# Fedora, RHEL and relatives
sudo rpm -i rclone_view-*-linux-*.rpm

# AppImage
chmod +x RcloneView-*.AppImage && ./RcloneView-*.AppImage
```

3. `fuse3`이 없다면 배포판의 자체 패키지에서 설치합니다.

이제 RcloneView 창이 보여야 합니다. AUR, Snap, Flathub, apt 저장소 패키지는 없습니다. Linux 빌드는 스스로 업데이트되지도 않으므로, 새 버전은 다운로드 페이지에서 다시 받으세요.

## 2단계 — 자체 client ID로 Google Drive 연결하기

1. **Remote** 탭에서 **New Remote**를 클릭하고 `google`을 검색해 **Google Drive**를 선택합니다.
2. **Remote name**에 `GDrive` 같은 이름을 입력합니다.
3. 위쪽 안내를 읽습니다. `client_id`가 없으면 리모트는 rclone의 공유 client ID를 사용하며, 느려지거나 403 오류로 실패할 수 있습니다.
4. **Show advanced options**를 클릭하고 자신의 값을 **client_id**와 **client_secret**에 붙여 넣습니다. 아직 값이 없나요? **How to create your own client ID**를 누르면 rclone의 안내가 열리고, [RcloneView 가이드](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)에는 Google Cloud 화면이 모두 나와 있습니다.
5. **Add Remote**를 클릭하고, 열리는 브라우저에서 Google에 로그인한 뒤 접근을 허용합니다.

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="rclone의 공유 client ID에 대한 안내, How to create your own client ID 링크, Remote name 필드, Show advanced options가 있는 RcloneView의 Google Drive 추가 대화상자" class="img-large img-center" />

이제 Explorer 패널에 Drive 폴더가 보여야 합니다. (여기의 스크린샷은 Windows에서 찍은 것이며, Linux에서도 대화상자의 필드는 같습니다.)

두 필드를 비워 두어도 연결은 되지만, 매일 쓰는 환경을 그 위에 만들지는 마세요. 2026년 12월 기준으로 [rclone 문서](https://rclone.org/drive/#making-your-own-client-id)는 공유 client ID가 폐기되는 중이라며 직접 만들라고 안내합니다. 반면 [rclone 개발자의 2026년 11월 게시글](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)은 폐기하는 대신 Google이 2027년 4월 1일부터 강하게 속도를 제한할 것이라고 설명합니다.

## 3단계 — Google Drive를 폴더로 마운트하기

1. **Remote** 탭에서 **Mount Manager**를 클릭한 다음 **New mount**를 클릭합니다.
2. `GDrive`를 선택합니다. 내 드라이브 전체를 쓰려면 경로를 비워 두고, 폴더 하나만 쓰려면 **Browse**를 클릭해 고릅니다.
3. 파일을 열고 저장하는 용도인 **Standard** 카드를 선택합니다.
4. **Mount location**을 `/home/you/GoogleDrive` 같은 빈 폴더로 지정합니다.
5. **Cache mode**는 기본값인 `writes`로 두고 **Save and mount**를 클릭합니다.

이제 Mount Manager의 행이 **Mounted**로 바뀌어야 합니다. **⋯** › **Open folder**를 클릭하면 파일 관리자에서 바로 열립니다. 다른 옵션은 [마운트 가이드](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)에서 설명합니다.

## 4단계 — 오프라인 작업용 폴더 하나 동기화하기

마운트에는 연결이 필요합니다. 기차에서 작업할 프로젝트는 디스크에 실제 사본을 두세요.

1. `~/Offline/Thesis`처럼 새 빈 폴더를 만듭니다. 동기화는 대상을 소스와 똑같이 맞추고 대상에만 있는 파일을 삭제하므로, 다른 파일이 들어 있는 폴더를 절대 지정하지 마세요.
2. **Home** 탭에서 **Sync**를 클릭합니다.
3. **Configure Storage**에서 폴더 아이콘을 사용해 **Source**는 Drive 폴더로, **Destination**은 새 로컬 폴더로 지정합니다.
4. **Sync direction**은 **Modifying destination only**로 둡니다.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Google Drive가 소스, 두 번째 리모트가 대상이고 Modifying destination only가 선택되어 있으며 동기화가 대상의 데이터를 삭제할 수 있다는 경고가 표시된 RcloneView Sync 대화상자의 Configure Storage 단계" class="img-large img-center" />

5. **Next**를 클릭한 다음 **Dry run**을 클릭합니다. 전송되고 삭제될 파일 수를 확인합니다. 빈 폴더로 처음 실행할 때는 삭제되는 파일이 없어야 합니다.
6. 미리보기에서 **Run**을 클릭합니다.
7. 이 설정을 다시 쓰려면 **Save to Jobs**를 클릭하고 `thesis-offline` 같은 이름을 붙입니다.

이제 **Transfer** 탭에 파일이 들어오는 모습이 보여야 합니다. 스크린샷에서는 대상이 다른 클라우드이지만, 오프라인 사본을 만들 때는 로컬 폴더가 대상입니다.

오프라인 사본에서 편집한 내용은 Drive로 되돌아가지 않습니다. 다음 동기화 때 Drive의 버전으로 덮어쓰므로, 변경 사항은 마운트를 통해 저장하거나 컴퓨터에서 Drive로 가는 별도의 복사 작업을 실행하세요. **Bidirection**은 양쪽을 병합하지만 Beta이므로, 하나뿐인 사본을 맡기지는 마세요. 작업 유형의 차이는 [Copy vs Sync vs Move](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)에서 비교합니다.

## 5단계 — 재부팅 후에도 마운트 되살리기

직접 시작한 마운트는 다시 시작하면 사라집니다. **Auto mount** (PLUS — 14일 무료 체험에 포함)가 다시 시작해 줍니다.

1. **Mount Manager**의 `GDrive` 행에서 **⋯** › **Edit**를 열고 **Auto mount**를 켭니다.
2. **Settings** › **General**에서 **Launch at login**을 켭니다. 트레이 아이콘만 두고 싶다면 **Start minimized**도 켭니다.

이제 **Auto** 열에 `GDrive`가 표시되어야 합니다. 다음 로그인 후 RcloneView가 시작되면 폴더에 내용이 채워집니다. 무료 라이선스에서는 트레이 아이콘의 **Mount** 메뉴에서 직접 마운트를 시작하세요.

## 제대로 되었는지 확인하기

1. 아무 앱에서나 작은 텍스트 파일을 `~/GoogleDrive`에 저장합니다. 몇 초 기다렸다가 drive.google.com을 열면 파일이 있습니다.
2. **Job Manager**를 열고 저장한 작업 옆의 **History** 아이콘을 클릭합니다. Job Manager에서 실행했다면 **Status**가 **Completed**이고 파일 수와 전체 크기가 표시됩니다.
3. Wi-Fi를 끄고 `~/Offline/Thesis`의 파일을 엽니다. 디스크에서 바로 열립니다.

<RvCta title="Linux 파일 관리자에서 Google Drive 사용하기" subtitle="RcloneView는 Linux 데스크톱의 창 하나에서 Google Drive를 폴더로 마운트하고 오프라인에 필요한 폴더를 동기화합니다." bullets={["네이티브 .deb, .rpm, AppImage 빌드", "수동 마운트와 단방향 동기화는 무료", "시작 시 Auto mount (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 더 활용하기

- **오프라인 사본을 정해진 시간에 새로 고치세요.** 저장한 작업을 편집하고 **Scheduling** 단계에서 **Simple**과 **Every day**를 선택합니다. Job Scheduling (PLUS) 기능이며 RcloneView가 열려 있는 동안 실행됩니다. [작업 예약 및 자동 실행](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)을 참고하세요.
- **동기화로 바뀔 파일을 보관하세요.** **Advanced Settings**에서 **Keep old versions** (PLUS)를 켭니다. 덮어쓰거나 삭제되는 파일이 날짜가 붙은 백업 폴더로 이동합니다.

## 문제가 생겼을 때

| 증상 | 원인 | 해결 방법 |
|---|---|---|
| 폴더가 느리게 열리거나 403이 반환됨 | 리모트가 아직 rclone의 공유 client ID를 사용함 | 자체 ID를 추가합니다(2단계). [rclone에서 Google Drive가 느리거나 403이 날 때](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview)를 참고하세요 |
| 일주일 동안 되다가 `invalid_grant` 발생 | Google Cloud 앱이 **Testing** 상태이며, 이때 로그인은 7일 동안 유지됨([Google](https://support.google.com/cloud/answer/15549945), 2026년 12월 기준) | 다시 로그인하거나 앱을 게시합니다 |
| `"fusermount3": executable file not found in $PATH` | `fuse3`이 없음 | 설치한 뒤 **Remount**를 클릭합니다. [fusermount3 해결 방법](https://rcloneview.com/support/blog/fusermount3-not-found-in-path-linux-mount-fix-rcloneview)을 참고하세요 |
| 마운트에서 Google 문서나 시트가 0바이트로 보임 | rclone은 다운로드하기 전에 크기를 알 수 없음([rclone 문서](https://rclone.org/drive/#limitations-of-google-docs)) | 브라우저에서 엽니다 |
| 트레이 아이콘이 없음 | AppIndicator 라이브러리가 없음 | `libayatana-appindicator3-1`을 설치합니다. [사라진 트레이 아이콘 해결하기](https://rcloneview.com/support/blog/fix-linux-system-tray-icon-missing-rcloneview)를 참고하세요 |

## FAQ

**오프라인 폴더에 Google 문서도 포함되나요?** 기본적으로는 포함되지 않습니다. RcloneView의 사전 정의 필터가 Google 문서 파일을 동기화 작업에서 제외합니다. **Filtering Settings**에서 그 필터를 해제하면 rclone이 `.docx`, `.xlsx` 같은 Office 파일로 내보냅니다. 자세한 내용은 [rclone 문서](https://rclone.org/drive/#import-export-of-google-documents)에 있습니다.

**이미 rclone을 쓰고 있습니다. 처음부터 다시 해야 하나요?** 그럴 필요 없습니다. RcloneView는 표준 `rclone.conf`로 동작합니다. 어떤 파일을 읽을지는 **Settings** › **Embedded Rclone** › **Local Rclone config location**에서 정합니다.

## 무료 기능과 PLUS가 필요한 기능

- Google Drive 리모트와 client ID 안내: 무료.
- 수동 마운트와 Mount Manager: 무료.
- 단방향 동기화, 복사 작업, Dry Run, Job History: 무료.
- Auto mount, Job Scheduling, **Keep old versions**: PLUS.

PLUS 기능은 14일 무료 체험에 포함됩니다. [가격](https://rcloneview.com/src/pricing.html)을 확인하세요.

## 다음 단계

자주 여는 파일이 느리게 느껴진다면 다음으로 마운트 캐시를 조정하세요. [중요한 캐시 설정](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)은 Windows 기준으로 쓰였지만 필드는 같습니다.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [Google Drive 고객센터: 시스템 요구 사항](https://support.google.com/drive/answer/2375082) · [rclone: Google Drive](https://rclone.org/drive/) · [rclone 포럼: Google Drive 사용자 조치 필요](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005) · [Google: 앱 대상 관리](https://support.google.com/cloud/answer/15549945)

---

**관련 가이드:**

- [클라우드 스토리지를 로컬 드라이브로 마운트하기](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [자체 Google Drive client ID 사용하기](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [마운트한 Google Drive를 데스크톱용 Drive처럼 쓰기](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [Copy, Sync, Move의 차이 설명](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)
- [시작 시 자동 마운트](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)

<CloudSupportGrid />
