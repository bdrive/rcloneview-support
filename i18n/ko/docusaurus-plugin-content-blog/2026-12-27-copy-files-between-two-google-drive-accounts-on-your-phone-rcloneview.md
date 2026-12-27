---
slug: copy-files-between-two-google-drive-accounts-on-your-phone-rcloneview
title: "휴대폰에서 두 Google Drive 계정 간 파일을 클라우드에서 클라우드로 복사하기 — RcloneView Mobile"
authors:
  - casey
description: "RcloneView Mobile로 iPhone이나 Android 휴대폰에서 한 Google Drive 계정의 폴더를 다른 계정으로 복사하세요. 두 계정을 추가하고, 미리 보고, 복사를 실행하면 됩니다."
keywords:
  - 휴대폰에서 두 Google Drive 계정 간 파일 복사
  - Google Drive 계정 간 파일 전송 Android
  - Google Drive 계정 간 파일 전송 iPhone
  - 휴대폰에서 Google Drive를 Google Drive로 복사
  - Google Drive 폴더를 다른 계정으로 옮기기
  - 앱 하나로 Google Drive 계정 두 개 사용
  - rclone Android Google Drive에서 Google Drive로
  - 클라우드 간 전송 앱
  - RcloneView Mobile 동기화 작업
tags:
  - RcloneView
  - google-drive
  - mobile
  - cloud-to-cloud
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 휴대폰에서 두 Google Drive 계정 간 파일을 클라우드에서 클라우드로 복사하기 — RcloneView Mobile

:::tip[빠른 답변]

- 두 Google 계정을 RcloneView Mobile에 추가한 다음, 한쪽 Drive의 폴더에서 다른 쪽 Drive의 폴더로 가는 Sync 작업(PLUS)을 만듭니다. 대상에서 아무것도 삭제하지 않는 **Backup**을 선택하세요.
- 여섯 단계이며 컴퓨터도 터미널도 필요 없습니다. 두 Google 계정의 로그인 정보를 준비하고 Wi-Fi를 사용하세요.
- 계정 추가, 탐색, 다운로드, 업로드는 무료이므로 파일 몇 개 정도는 PLUS 없이도 옮길 수 있습니다.
- 앱 받기: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

Google 계정 하나가 가득 찼거나 곧 떠날 예전 계정이라서, 그 안의 폴더를 다른 계정으로 옮겨야 합니다. 그런데 지금 가진 것은 휴대폰뿐입니다. 파일을 하나씩 공유하고 직접 사본을 만드는 방법은 문서 세 개라면 괜찮지만, 몇 년 치 스캔 파일이 담긴 폴더 트리에는 맞지 않습니다.

<!-- truncate -->

## 설정하기

### 1단계 — 두 Google 계정 추가하기

1. Google Play 또는 App Store에서 **RcloneView: Photo Backup**을 설치합니다. RcloneView Mobile의 스토어 이름입니다.
2. **Add manually**를 탭한 다음 **Add a cloud** 선택 화면에서 Google Drive를 탭합니다. `Drive Old`처럼 역할을 알 수 있는 이름을 붙이세요.
3. 앱 안에서 열리는 Google 페이지에서 로그인하고 액세스를 허용합니다.
4. **Home** 탭에서 Google Drive를 한 번 더 추가하고 이름을 `Drive New`로 합니다. 액세스를 허용하기 전에 Google 페이지에 표시된 주소를 확인하세요. 두 번째 계정이어야 합니다.

이제 "My clouds" 아래에 `Drive Old`와 `Drive New`가 보여야 합니다. 각각 열어서 그 계정에 있는 것을 아는 폴더가 있는지 확인하세요.

**RcloneView Desktop을 사용한다면** Google Drive에는 더 나은 방법이 있습니다. 휴대폰에서 추가한 리모트는 모든 rclone 사용자가 공유하는 클라이언트 ID를 사용하는데, rclone 개발자는 2026년 11월 [rclone 포럼에서](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) 이 ID가 2027년 4월 1일부터 크게 속도 제한될 것이라고 알렸습니다. 데스크톱에서 [나만의 Google Drive 클라이언트 ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)로 두 계정을 설정하세요. 그런 다음 데스크톱에서 **Send to Mobile**을 열고, 휴대폰에서 "Import from Desktop"을 탭한 뒤 QR 코드를 스캔하고 6자리 PIN을 입력합니다.

### 2단계 — 소스 폴더 선택하기

1. **Sync** 탭을 열고 **New Sync job**(PLUS)을 시작합니다.
2. **Choose a source** 아래에서 `Drive Old`를 탭합니다.
3. **Source folder** 아래에서 **Change**를 탭하고 복사할 폴더를 엽니다. 그 안의 모든 항목이 함께 복사됩니다.
4. **Continue**를 탭합니다.

<img src="/support/images/en/captures/ios/sync-new-job-source-ios-dark-01.png" alt="RcloneView Mobile의 New Sync job 5단계 중 1단계 Choose a source 화면. My Device와 데모 클라우드 세 개가 있는 목록에서 하나가 선택되어 있고, 소스 폴더 /Photos 옆에 Change 버튼이 있음" class="img-phone img-center" />

이제 5단계 중 2단계에 있어야 합니다. 이 글의 스크린샷은 데모 서버를 보여 주며, 실제 목록에는 두 Drive 이름이 표시됩니다.

### 3단계 — 대상 폴더 선택하기

1. **Choose a destination** 아래에서 `Drive New`를 탭합니다. 소스 계정은 "Same as source — not selectable"이라는 문구와 함께 흐리게 표시되므로 실수로 선택할 수 없습니다.
2. **Destination folder** 아래에서 **Change**를 탭하고 새 폴더를 만듭니다(예: `From old account`). 폴더를 따로 두면 복사본이 기존 파일과 섞이지 않습니다.
3. **Full path** 줄을 확인한 다음 **Continue**를 탭합니다.

<img src="/support/images/en/captures/ios/sync-new-job-destination-ios-dark-01.png" alt="RcloneView Mobile의 New Sync job 5단계 중 2단계 Choose a destination 화면. 소스 클라우드는 선택할 수 없도록 흐리게 표시되고, 다른 클라우드가 선택되어 있으며, 대상 폴더의 전체 경로가 표시됨" class="img-phone img-center" />

이제 3단계인 **Choose the operation** 화면이 보여야 합니다.

### 4단계 — Sync가 아니라 Backup 선택하기

1. SAFE 표시와 "Same as rclone copy"라는 설명이 있는 **Backup**을 탭합니다.
2. **Continue**를 탭합니다.

<img src="/support/images/en/captures/ios/sync-new-job-operation-ios-dark-01.png" alt="RcloneView Mobile의 5단계 중 3단계 Choose the operation 화면. SAFE로 표시된 Backup이 선택되어 있고, CAUTION으로 표시된 Sync는 소스에 없는 파일이 대상에서 삭제된다고 경고함" class="img-phone img-center" />

| | Backup | Sync |
|---|---|---|
| 소스에 새로 생긴 파일 | 복사됨 | 복사됨 |
| 변경된 파일 | 대상을 덮어씀 | 대상을 덮어씀 |
| 대상에만 있는 파일 | 유지됨 | **삭제됨** |

**Sync**는 대상 폴더를 소스와 똑같이 만듭니다. 다른 파일이 들어 있는 폴더를 대상으로 지정하면 그 파일들을 제거합니다. 계정 간에 한 번만 복사할 때는 필요하지 않습니다.

### 5단계 — 실행 시점 정하기

1. **When to run?** 아래에서 "Manual only"를 선택합니다.
2. 마지막 화면에서 작업 이름을 정하고 **Wi-Fi only**는 켠 채로 둡니다.
3. 요약을 읽고 **Create job**을 탭합니다.

이제 **Sync** 탭에 작업이 보여야 합니다.

## 미리 본 다음 실행하기

### 6단계 — 복사하기 전에 목록 확인하기

1. 작업을 열고 **Preview changes**를 사용합니다. 아무것도 복사하지 않는 시험 실행입니다.
2. ADD, UPDATE, DELETE를 살펴봅니다. 새 폴더로 가는 **Backup**이라면 모든 항목이 ADD에 있고 DELETE는 비어 있어야 합니다.
3. 목록이 맞으면 작업을 실행합니다. 나중에 **Run now**로 시작할 수도 있습니다.
4. 복사가 오래 걸린다면 휴대폰을 충전기에 연결하고 앱을 열어 두세요.

이제 파일 수가 포함된 진행 상황과 **Stop** 버튼이 보여야 합니다.

"클라우드에서 클라우드로"는 파일을 직접 휴대폰에 저장했다가 다시 업로드할 필요가 없다는 뜻입니다. 휴대폰이 쉬고 있다는 뜻은 아닙니다. 데이터가 한 계정에서 내려와 다른 계정으로 올라가면서 휴대폰의 인터넷 연결을 거친다고 생각하세요. 그래서 **Wi-Fi only**를 켜 두는 것이 좋습니다.

## 제대로 되었는지 확인하기

1. 실행이 끝나면 결과를 확인합니다. Transferred 수는 미리 보기와 일치하고 Failed는 0이어야 합니다.
2. **Home**에서 `Drive New`를 열고 `From old account`로 들어가 파일 몇 개를 열어 봅니다.
3. **Preview changes**를 한 번 더 사용합니다. 소스에 변경이 없었다면 ADD는 비어 있거나 아직 복사할 항목만 표시되어야 합니다.
4. 이 확인을 마칠 때까지 `Drive Old`의 원본은 그대로 두세요.

**RcloneView Mobile 받기** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Google Docs, Sheets, Slides는 어떻게 되나요

이 문서들은 일반 파일이 아니어서 원래 모습 그대로 도착하지 않습니다. 2026년 12월 기준 [rclone의 Google Drive 페이지](https://rclone.org/drive/)에 따르면 rclone은 기본적으로 이 문서들을 `.docx`, `.xlsx`, `.pptx`로 내보내며, 업로드할 때 다시 변환하지 않습니다. 새 계정에는 Office 파일이 생깁니다. Google Docs 형식으로 남아야 하는 문서는 다른 계정과 공유한 뒤 [그 계정에서 사본을 만드세요](https://support.google.com/docs/answer/49114).

## PLUS 없이 파일 몇 개만 옮기기

**Copy**와 **Move**는 파일 브라우저에서 한 클라우드 안에서만 작동하므로 계정을 넘나들 수 없습니다. 파일이 몇 개뿐이라면:

1. `Drive Old`에서 파일의 "⋯" 메뉴를 열고 **Download**를 탭합니다.
2. `Drive New`에서 업로드를 시작하고 **Files**를 선택한 다음 다운로드한 파일을 고릅니다.

휴대폰 공간을 차지하지만 무료입니다.

## iPhone과 Android

| | iPhone | Android |
|---|---|---|
| 직접 시작한 실행 도중 앱을 벗어날 때 | iOS 26 이상에서는 Live Activity로 표시되며 계속됨(iOS가 종료할 수도 있음). iOS 26 미만에서는 약 30초 | 백그라운드에서 계속됨 |
| 반복 실행을 원할 때 "Run automatically"(PLUS) | iOS가 시점을 정하며 정확한 시각은 없음. 한 시간 안에 실행하지 못하면 탭해서 실행하는 알림을 받음 | "Alarms & reminders"를 허용하면 설정한 시각에 실행됨 |
| **Download** 저장 위치 | Files 앱 > RcloneView | Download/RcloneView |
| PLUS 이용 방법 | 앱 내 구매 | 라이선스 키 또는 RcloneView Desktop에서 QR 가져오기 |

"Notify me"는 두 플랫폼 모두에서 알림일 뿐이며, 탭해야 작업이 시작됩니다.

## 실패할 때

| 증상 | 원인 | 해결 방법 |
|---|---|---|
| 두 항목에 같은 파일이 보임 | Google 페이지가 첫 번째 계정으로 다시 로그인함 | 두 번째 항목을 "⋯" 메뉴에서 삭제하고(파일은 클라우드에 그대로 남음) 1단계를 반복 |
| "Sync is a PLUS feature" | 앱이 무료 상태임 | PLUS를 활성화하거나 다운로드 후 업로드하는 방법을 사용 |
| 복사가 느리거나 Google이 속도 제한을 알림 | 공유 클라이언트 ID가 혼잡하거나 작은 파일이 많음 | 기다렸다가 작업을 다시 실행하거나, 나만의 클라이언트 ID를 쓰는 리모트를 가져오기([느린 이유](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview)) |
| 아주 큰 복사가 중간에 멈춤 | Google Workspace 제한에 따라 사용자당 [24시간에 업로드와 복사를 합쳐 750GB](https://support.google.com/a/answer/172541)까지 허용됨(2026년 12월 기준). 또는 새 계정이 가득 참 | 남은 공간을 확인하고 다음 날 작업을 다시 실행. 이미 복사된 파일은 건너뜀 |
| "Re-authenticate"가 표시됨 | 해당 계정의 로그인이 만료됨 | 탭하고 같은 계정으로 로그인 |

## 무료 기능과 PLUS가 필요한 기능

- 직접 또는 QR로 두 Google 계정 추가: 무료
- 탐색, 다운로드, 업로드: 무료
- **Backup**, **Sync**, **Preview changes**를 포함한 Sync 작업: PLUS

iPhone: 앱 내 구매로 PLUS를 구입합니다. Android: 라이선스 키를 사용하거나 RcloneView Desktop에서 QR로 가져옵니다. [가격](https://rcloneview.com/src/pricing.html)을 확인하세요.

## 다음 단계

예전 계정을 완전히 떠난다면 [학교 Google Drive를 개인 계정으로 옮기기](https://rcloneview.com/support/blog/graduating-move-school-google-drive-to-personal-account-rcloneview)를 따라 해 보세요. 그 글의 확인 사항은 곧 잃게 될 모든 계정에 적용됩니다. RcloneView Desktop도 사용한다면 QR 하나로 모든 리모트를 휴대폰으로 가져올 수 있고, PLUS 라이선스 하나로 두 앱을 모두 쓸 수 있습니다.

**RcloneView Mobile 받기** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**출처:** [rclone Google Drive 백엔드](https://rclone.org/drive/) · [Google: 저장용량 및 업로드 한도](https://support.google.com/a/answer/172541) · [rclone 포럼: Google Drive 클라이언트 ID 공지](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**관련 가이드:**

- [나만의 Google Drive 클라이언트 ID 사용하기](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [졸업하시나요? 학교 Google Drive를 개인 계정으로 옮기기](https://rcloneview.com/support/blog/graduating-move-school-google-drive-to-personal-account-rcloneview)
- [컴퓨터에서 두 Google Drive 계정 동기화하기](https://rcloneview.com/support/blog/sync-two-google-drive-accounts-rcloneview)
- [Copy, Sync, Move 비교: 파일을 삭제하는 것은?](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)

<CloudSupportGrid />
