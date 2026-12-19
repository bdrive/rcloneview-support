---
slug: icloud-drive-on-windows-or-linux-copy-files-out-rcloneview
title: "Windows나 Linux에서 iCloud 저장 공간이 가득 찼나요? iCloud Drive 파일을 다른 클라우드로 복사하기 — OneDrive 또는 Google Drive"
authors:
  - morgan
description: "iCloud 저장 공간이 가득 찼는데 Windows나 Linux를 쓰나요? RcloneView로 iCloud Drive 파일을 OneDrive나 Google Drive로 복사하고, 확인한 뒤 iCloud 공간을 비우세요."
keywords:
  - Windows나 Linux에서 iCloud 저장 공간 가득 참 iCloud Drive 파일을 다른 클라우드로 복사
  - iCloud Drive를 OneDrive로 복사
  - iCloud Drive를 Google Drive로 복사
  - Linux에서 iCloud Drive
  - Windows용 iCloud 없이 Windows에서 iCloud Drive
  - rclone iclouddrive 리모트
  - 추가 구매 없이 iCloud 저장 공간 확보
  - iCloud Drive에서 파일 옮기기
  - iCloud Drive rclone 2FA 설정
tags:
  - RcloneView
  - cloud-migration
  - onedrive
  - google-drive
  - windows
  - linux
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Windows나 Linux에서 iCloud 저장 공간이 가득 찼나요? iCloud Drive 파일을 다른 클라우드로 복사하기 — OneDrive 또는 Google Drive

:::tip[빠른 답변]

- RcloneView의 **Terminal** 탭에서 iCloud Drive를 한 번 연결하고(Apple ID 암호 + 2FA 코드), 브라우저 로그인으로 OneDrive나 Google Drive를 추가한 다음, iCloud Drive에서 새 클라우드로 **Copy** 작업을 실행합니다.
- 7단계, 설정에 약 15분과 복사 시간이 걸립니다. 2FA 코드를 받을 iPhone을 가까이 두세요. rclone의 iCloud Drive 백엔드는 실험 단계입니다.
- 클라우드 연결, Copy, Dry Run, Folder Compare, Job History는 무료입니다. 매주 자동으로 복사를 다시 실행하려면 Job Scheduling(PLUS)이 필요하며, 14일 무료 체험에 포함됩니다.

:::

iPhone에 iCloud 저장 공간이 가득 찼다는 알림이 뜹니다. OneDrive나 Google Drive에는 이미 여유 공간이 있어서 더 큰 iCloud 요금제를 사고 싶지 않습니다. 하지만 컴퓨터는 Windows나 Linux라서 iCloud Drive와 다른 클라우드 사이에 드래그 앤 드롭이 없습니다. 이 가이드는 그 컴퓨터에서 파일을 옮기고, iCloud에서 무엇이든 지우기 전에 확인하는 방법을 설명합니다.

<!-- truncate -->

## 시작하기 전에

- **Apple ID 암호, 그리고 그 계정으로 로그인한 iPhone, iPad 또는 Mac.** rclone은 일반 Apple ID 암호와 2FA 코드로 로그인합니다. 앱 전용 암호는 받지 않습니다([rclone iCloud Drive 문서](https://rclone.org/iclouddrive/), 2026년 12월 기준).
- **"Access iCloud Data on the Web" 켜기.** iPhone에서 설정 > [사용자 이름](Apple 계정) > iCloud를 열고 **Access iCloud Data on the Web**을 확인하세요. 고급 데이터 보호를 쓰고 있다면 2단계의 안내를 읽으세요.
- 옮길 데이터에 충분한 여유 공간이 있는 **OneDrive 또는 Google Drive 계정**.
- Windows(x64) 또는 Linux(x86_64 또는 ARM64)의 **RcloneView 1.7 이상**. Linux에서 RcloneView는 데스크톱 세션(X11 또는 Wayland)과 GTK+ 3이 필요합니다.
- **무엇을 옮길지에 대한 계획.** 예시에서는 한 가족의 `Scans`와 `Kids School` 폴더가 200 GB 요금제 중 140 GB를 차지하며, 이를 OneDrive로 옮깁니다.

:::caution iCloud Drive는 실험 단계의 rclone 백엔드입니다
rclone은 iCloud Drive를 Tier 4 "experimental"로 분류합니다([rclone support tiers](https://rclone.org/tiers/), 2026년 12월 기준). Apple이 서비스를 바꾸면 동작하지 않거나 달라질 수 있습니다. 무엇이든 지우기 전에 복사본을 확인하세요(7단계). 이 백엔드는 rclone v1.69 이상이 필요하며, RcloneView에는 더 새로운 버전이 포함되어 있습니다.
:::

## 1단계 — Terminal 탭 열기

Apple 로그인은 설정 중에 2FA 코드를 요구하므로 iCloud Drive 리모트는 양식이 아니라 `rclone config`로 만듭니다([iCloud Drive 가이드](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)). RcloneView의 내장 Terminal에서 실행하므로 rclone을 따로 설치할 필요가 없습니다.

1. RcloneView를 시작합니다.
2. 창 아래쪽의 **Terminal** 탭을 클릭합니다.

이제 RcloneView 안에 명령 프롬프트가 보입니다. `rclone`과 공백을 입력하면 사용 가능한 명령이 표시됩니다.

<img src="/support/images/en/howto/rcloneview-basic/terminal/terminal-bottom.png" alt="아래쪽 패널에서 Terminal 탭이 선택된 RcloneView 창" class="img-large img-center" />

## 2단계 — iCloud Drive 리모트 만들기

1. Terminal에 `rclone config`를 입력하고 Enter를 누릅니다.
2. **New remote**에 `n`을 입력하고 짧은 이름(예: `icloud`)을 지정합니다.
3. `Storage>`에서 `iclouddrive`를 입력합니다.
4. rclone이 `service`를 물으면 Enter를 눌러 기본값 `drive`(iCloud Drive)를 유지합니다.
5. `apple_id>`에서 Apple ID 이메일을 입력합니다. `y`를 선택해 직접 암호를 입력하고 두 번 입력합니다.
6. `Edit advanced config?`에서 `n`으로 답합니다.
7. `config_2fa>`에서 iPhone에 표시된 6자리 코드를 입력합니다. 대신 `sms`를 입력하면 문자 메시지로 코드를 받을 수 있습니다.
8. `y`로 확인한 다음 `q`로 메뉴를 나갑니다.

```
rclone config
n                 # New remote
name> icloud
Storage> iclouddrive
apple_id> you@icloud.com
config_2fa> 123456
```

바로 확인하세요:

```
rclone lsd icloud:
```

이제 iCloud Drive의 최상위 폴더 목록이 보입니다.

**고급 데이터 보호(ADP)를 켜 두었나요?** rclone 문서는 ADP를 지원한다고 하지만, 2FA 단계 후에 Apple이 신뢰할 수 있는 기기에서 로그인을 승인하라고 요청할 수 있습니다. 승인하세요. `rclone lsd`가 "Missing PCS cookies from the request"로 실패하면 승인이 완료되지 않은 것입니다. **Access iCloud Data on the Web**을 켜고, 프롬프트를 승인한 다음 `rclone config reconnect icloud:`를 실행하세요.

## 3단계 — RcloneView에서 리모트 확인하기

1. **Remote** 탭에서 **Remote Manager**를 클릭합니다.
2. 목록에서 `icloud` 리모트를 찾습니다.

이제 다른 리모트 옆에 표시됩니다. 다른 클라우드처럼 Explorer 창에서 열고 폴더 한두 개를 살펴보세요.

<img src="/support/images/en/howto/Remote Storage Connection Settings/Connect using CLI/add-icloud-verify-step2.png" alt="rclone config로 만든 iCloud Drive 리모트가 표시된 RcloneView Remote Manager" class="img-large img-center" />

## 4단계 — OneDrive 또는 Google Drive 추가하기

1. **+ New Remote**를 클릭합니다.
2. **Provider** 탭에서 **Microsoft OneDrive** 또는 **Google Drive**를 선택합니다.
3. 이름(예: `onedrive`)을 입력하고 **Options**는 건너뛴 다음 **Save**를 클릭합니다.
4. 열리는 브라우저 창에서 계정에 로그인하고 접근을 허용합니다.

이제 Explorer 창에서 새 리모트의 폴더가 보입니다. 전체 과정은 [자동 로그인(OneDrive, Box …)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)을 참고하세요.

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-01.png" alt="all, personal, s3_compatible, servers, virtual, business 카테고리 탭과 클라우드 프로바이더 목록이 표시된 Windows의 RcloneView New Remote 대화상자" class="img-large img-center" />

Google Drive의 경우, 리모트가 rclone의 공유 클라이언트 ID를 쓰면 RcloneView가 안내를 표시합니다. 대용량 이동이라면 먼저 [나만의 Google Drive 클라이언트 ID 사용하기](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)를 따르세요.

## 5단계 — Sync가 아니라 Copy 작업 설정하기

이번 이동에는 **Copy**를 쓰세요. Copy는 대상에 파일을 추가하기만 합니다. 단방향 Sync는 대상을 원본과 똑같이 맞추므로, iCloud에 없는 대상 파일을 삭제합니다.

**Sync** 대화상자는 첫 단계에서 이 점을 경고합니다:

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Configure Storage 단계의 Windows용 RcloneView Sync 대화상자. 원본은 Google Drive, 대상은 MEGA alias이며 동기화가 대상 폴더의 기존 데이터를 삭제할 수 있다는 경고가 보임" class="img-large img-center" />

1. 왼쪽 Explorer 창에서 `icloud:`를, 오른쪽 창에서 대상 폴더(예: `onedrive:iCloud-Archive`)를 엽니다.
2. **Home** 탭에서 **Copy**를 클릭합니다.
3. **Configure Storage**에서 원본과 대상 폴더를 확인하고 `icloud-to-onedrive` 같은 **Job Name**을 입력합니다(영문자, 숫자, `-`, `_`만 사용).
4. Google Drive에도 두 번째 사본을 두고 싶나요? **Add Destination**을 클릭하고 Google Drive 폴더를 선택하세요. 이 1:N 복사는 무료입니다.
5. **Advanced Settings**는 기본값 그대로 둡니다. **Filtering Settings**에서 큰 동영상 파일을 다른 곳으로 보낼 예정이라면 **Max file size**로 건너뛸 수 있습니다.

이제 **Configure Storage** 단계에 두 폴더가 모두 채워진 것이 보입니다.

## 6단계 — Dry Run으로 미리 보고 실행하기

1. **Dry run**을 클릭합니다. RcloneView가 아무것도 옮기지 않고 복사될 항목을 나열합니다.
2. **See details**를 클릭하고 목록을 확인합니다. 올바른 폴더인지, 예상치 못한 항목은 없는지 보세요.
3. 미리 보기에서 **Run**을 클릭합니다. 미리 본 작업이 그대로 실행됩니다.
4. 나중에 **Job Manager**에서 다시 실행하려면 **Save to Jobs**를 클릭합니다.

이제 아래쪽 **Transfer** 탭에서 복사 진행 상황이 보입니다. 모든 파일이 컴퓨터를 거쳐 가므로 작업이 끝날 때까지 컴퓨터를 깨어 있고 온라인 상태로 두세요.

<RvCta title="Windows PC에서 iCloud Drive 파일 옮기기" subtitle="RcloneView는 자체 Terminal에서 iCloud Drive 로그인을 실행한 뒤, rclone 명령 대신 창에서 파일을 복사하고 미리 보고 확인합니다." bullets={["rclone config용 내장 Terminal", "복사 전 Dry Run 미리 보기", "Job Scheduling(PLUS)으로 매주 다시 실행"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 7단계 — 제대로 됐는지 확인하기

세 가지 확인을 모두 통과할 때까지 iCloud에서 아무것도 지우지 마세요.

1. **Job History**: **Job Manager**를 열고 `icloud-to-onedrive` 옆의 **History** 아이콘을 클릭한 다음, 실행의 **Status**가 **Completed**이고 **Files** 수가 맞는지 확인합니다.
2. **Folder Compare**: 왼쪽에 `icloud:Scans`, 오른쪽에 `onedrive:iCloud-Archive/Scans`를 열고 **Home** 탭에서 **Compare**를 클릭합니다. **Show left-only files**와 **Show different files**를 켭니다. 목록이 비어 있으면 모두 도착한 것입니다. 파일이 보이면 선택하고 **Copy →**를 클릭합니다.
3. **표본 확인**: OneDrive 웹 앱에서 몇 개의 파일, 특히 큰 PDF와 가장 최근 파일을 열어 보세요.

그런 다음 공간을 비우세요. iPhone(파일 앱)이나 iCloud.com에서 옮긴 폴더를 iCloud Drive에서 삭제합니다.

## 더 나아가기

iPhone에서 새 파일이 계속 iCloud Drive로 들어옵니다. 저장된 작업의 **Scheduling** 단계에서 Job Scheduling(PLUS — 14일 무료 체험에 포함)을 켜세요. **Simple** 모드에서 **Every week**를 선택하면 Copy가 다시 실행되어 새 파일이나 변경된 파일만 복사합니다. 그 시간에 RcloneView가 열려 있어야 합니다. SMTP 서버 없이 실행할 때마다 이메일을 받으려면 RcloneView Email Relay(PLUS)를 추가하세요. 자체 SMTP 서버를 쓰면 이메일 알림은 무료입니다.

## 실패할 때

| 증상 | 원인 | 해결 |
|---|---|---|
| `Missing PCS cookies from the request` (HTTP 423) | 고급 데이터 보호 승인이 완료되지 않았거나 웹 접근이 꺼져 있음 | **Access iCloud Data on the Web**을 켜고, iPhone에서 프롬프트를 승인한 뒤 `rclone config reconnect icloud:` 실행 |
| `rclone config`에 `iclouddrive`가 없음 | RcloneView가 v1.69보다 오래된 외부 rclone에 연결됨 | 그 rclone을 업데이트하거나, Settings 탭 → **Rclone Connections**에서 내장 rclone으로 되돌리기 |
| 암호가 맞는데 로그인 실패 | 앱 전용 암호를 사용함 | 일반 Apple ID 암호와 2FA 코드 사용 |
| 몇 주 뒤 리모트가 작동을 멈춤 | [rclone 문서](https://rclone.org/iclouddrive/)에 따르면 신뢰 토큰은 30일간 유효함(2026년 12월 기준) | Terminal에서 `rclone config reconnect icloud:`를 실행하고 새 2FA 코드 입력 |
| "Google Drive daily upload limit reached" | Google의 하루 750 GB 업로드 한도([Google](https://support.google.com/a/answer/172541), 2026년 12월 기준) | 다음 날 작업을 다시 실행. 이미 복사된 파일은 건너뜀 |

다른 iCloud Drive 오류는 [iCloud Drive 동기화 오류 해결](https://rcloneview.com/support/blog/fix-icloud-drive-sync-errors-rcloneview)을 참고하세요.

## FAQ

**Mac에서도 할 수 있나요?** 네, macOS용 RcloneView에서도 단계는 같습니다.

**iPhone 사진도 옮겨지나요?** 이 리모트로는 안 됩니다. iCloud Drive와 iCloud Photos는 서로 다른 서비스이며, iCloud Photos는 RcloneView에서 별도의 읽기 전용 Beta 리모트입니다. 새 사진은 다음 단계를 참고하세요.

## 무료 기능과 PLUS가 필요한 기능

- New Remote, Terminal 탭, Remote Manager: 무료.
- Copy 작업, 1:N 대상, Dry Run, Job History: 무료.
- Folder Compare(기본): 무료.
- Job Scheduling: PLUS.
- 자체 SMTP 서버를 쓰는 이메일 알림: 무료. RcloneView Email Relay: PLUS.

PLUS 기능은 14일 무료 체험에 포함됩니다. [가격](https://rcloneview.com/src/pricing.html)을 확인하세요.

## 다음 단계

iCloud Drive 파일을 옮기고 나면, 다음으로 iCloud를 채우는 것은 iPhone의 새 사진입니다. RcloneView Mobile은 새 사진을 바로 내 클라우드에 백업할 수 있습니다. 68개 클라우드 간 탐색과 전송은 무료이고, 스트리밍, 동기화, 사진 백업, 공간 확보는 PLUS입니다. **RcloneView Mobile 받기**("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753). [RcloneView Mobile: 휴대폰을 백업, 스트리밍, 동기화하기](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)를 참고하세요.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [rclone: iCloud Drive](https://rclone.org/iclouddrive/) · [rclone: Support tiers](https://rclone.org/tiers/)

---

**관련 가이드:**

- [iCloud Drive(CLI로 연결)](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)
- [Sync 작업 만들기](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [iCloud 저장 공간이 가득 찼나요? 새 iPhone 사진을 내 클라우드에 백업하기](https://rcloneview.com/support/blog/icloud-storage-full-back-up-new-iphone-photos-own-cloud-rcloneview)
- [클라우드 파일 무결성 확인 및 검증](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)
- [이메일 SMTP 작업 알림](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
