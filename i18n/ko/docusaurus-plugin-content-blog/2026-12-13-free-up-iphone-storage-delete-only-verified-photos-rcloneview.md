---
slug: free-up-iphone-storage-delete-only-verified-photos-rcloneview
title: "사진을 잃지 않고 iPhone 저장 공간 확보하기: 클라우드에서 확인된 것만 삭제 — RcloneView Mobile로"
authors:
  - steve
description: "사진을 잃지 않고 iPhone 저장 공간을 확보하세요. RcloneView Mobile은 OneDrive, Dropbox 또는 S3에 백업한 뒤, 클라우드 사본과 대조해 확인된 사진만 삭제합니다."
keywords:
  - 사진을 잃지 않고 iPhone 저장 공간 확보
  - 백업 후 iPhone 사진 안전하게 삭제
  - iPhone 저장 공간 가득 참 사진 OneDrive 백업
  - iPhone 사진을 Dropbox에 백업하고 삭제
  - iPhone에서 삭제 전 사진 백업 확인
  - RcloneView Mobile Free up space iPhone
  - iCloud 구독 없이 iPhone 사진 백업
  - 내 클라우드로 가족 사진 백업
  - 최근 삭제된 항목 30일 iPhone 백업
tags:
  - RcloneView
  - mobile
  - ios
  - backup
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 사진을 잃지 않고 iPhone 저장 공간 확보하기: 클라우드에서 확인된 것만 삭제 — RcloneView Mobile로

:::tip[빠른 답변]

- **Media Backup** (PLUS)으로 카메라 롤을 OneDrive, Dropbox 또는 S3 버킷에 백업한 다음 **Delete backed-up photos from phone** (PLUS)을 실행하세요. 클라우드 사본과 일치하는 항목만 삭제하며, 삭제된 항목은 30일 동안 "최근 삭제된 항목"에 보관됩니다.
- iPhone에서 6단계, 컴퓨터 불필요. 먼저 iCloud 사진이 켜져 있는지 확인하세요. 켜져 있으면 iPhone에서 삭제할 때 iCloud에서도 삭제됩니다.
- 두 기능 모두 PLUS가 필요합니다. 앱에서 구입하거나 RcloneView Desktop에서 가져오세요. 받기: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

iPhone에 "저장 공간이 거의 가득 참"이 뜨는데, 그 대부분은 아이들의 5년치 사진입니다. 생일, 첫걸음, 4K로 찍은 학예회. 그 사진들을 가족용 Microsoft 365 요금제의 OneDrive나 업무용 Dropbox처럼 이미 비용을 내는 클라우드에 넣고 휴대폰에서는 지우고 싶습니다. 단, 삭제한 사진이 사실은 업로드되지 않았던 일이 절대 없어야 합니다.

<!-- truncate -->

## 시작하기 전에

- iOS 15.0 이상의 iPhone과 충전기. 첫 백업은 라이브러리 전체를 업로드합니다.
- 사진을 담을 여유 공간이 있는 클라우드. RcloneView Mobile은 68개 클라우드에 직접 연결하며, 이 가이드에서는 OneDrive, Dropbox 또는 Amazon S3 버킷을 예로 듭니다. 이 작업의 대상으로는 Google Photos를 쓸 수 없습니다. Free up space (PLUS)가 Google Photos 대상에서는 제공되지 않기 때문입니다.
- PLUS 라이선스. 앱 내 체험판은 없습니다.
- **iCloud 사진 설정.** 2026년 12월 기준, Apple은 iCloud 사진이 켜져 있으면 한 기기에서 삭제한 사진이 같은 Apple 계정으로 로그인한 모든 기기에서 삭제된다고 안내합니다([Apple 지원](https://support.apple.com/en-us/108922)). 이제 다른 클라우드가 이 사진들의 보관처라면 괜찮습니다. iCloud 사본을 남기고 싶다면 결정할 때까지 아무것도 삭제하지 마세요.

## 설정하기

### 1단계 — iPhone에서 PLUS 받기

1. App Store에서 **RcloneView: Photo Backup**을 설치합니다.
2. PLUS를 활성화할 방법을 하나 고릅니다. 앱 내 구입으로 **Plus Yearly** 또는 **Plus Lifetime**을 구입하거나, 기존 라이선스 키를 등록하거나, RcloneView Desktop에서 QR 가져오기로 라이선스를 함께 가져옵니다(2단계).

이제 **Settings**의 계정 영역에 "Using RcloneView for free"가 아니라 내 라이선스가 보입니다. 다른 iPhone에서 PLUS를 구입한 적이 있다면 **Restore Purchases**를 사용하세요.

### 2단계 — 가족 클라우드 연결

1. **Home** 탭에서 **Add manually**로 클라우드를 추가합니다. OneDrive나 Dropbox를 검색하고 앱 안에서 열리는 페이지에서 로그인합니다. S3 버킷이라면 액세스 키, 시크릿 키, 리전을 입력합니다.
2. 또는 컴퓨터의 RcloneView Desktop에 이미 클라우드가 설정되어 있다면, 그곳에서 **Send to Mobile**을 클릭한 다음 iPhone에서 **Import from Desktop** → **Start QR Scan**을 누르고 6자리 PIN을 입력합니다. QR은 60초 동안 유효합니다.

이제 "My clouds" 아래에 클라우드가 보입니다. 한 번 눌러 폴더가 열리는지 확인하세요.

### 3단계 — Media Backup 시작

1. **Media Backup** (PLUS) 탭을 열고 사진 접근을 허용합니다. 제한된 접근을 선택하면 앱이 "Only the photos you selected will be backed up"이라고 알려 줍니다. 범위를 넓히려면 **Change selection**을 누르세요.
2. "Where do we back up?"에서 클라우드와 폴더(예: `Family/iPhone-Mum`)를 고릅니다.
3. 기본 폴더 구성인 **Year / Month folders**를 그대로 둡니다.
4. "Backup rules"에서 **Only on Wi-Fi**는 기본으로 켜져 있고 **Minimum battery**는 기본 30%입니다. 사진과 동영상이 포함되며, 스크린샷은 켜지 않으면 제외됩니다.
5. **Start backup**을 누릅니다.

이제 "Looking through your media"가 표시된 뒤 항목 수가 올라갑니다. HEIC 사진은 변환 없이 HEIC로 업로드됩니다. Live Photo는 정지 이미지만 백업됩니다.

iPhone에서는 앱이 백그라운드에서 언제 작업할지 iOS가 결정하므로, 업로드는 대부분 앱이 열려 있을 때 진행됩니다. 첫 실행은 충전기에 연결하고 Wi-Fi에 둔 채 밤새 앱을 열어 두세요.

### 4단계 — 모든 항목이 클라우드에 도착했는지 확인

1. **Media Backup** 탭에서 백업 설정까지 아래로 스크롤합니다.
2. 무결성 검사 아래의 **Run check now**를 누릅니다. iPhone의 사진과 클라우드의 사본을 비교하고 빠진 것을 업로드합니다.
3. **Monthly auto check**를 켜서 비교가 자동으로 반복되게 합니다.

<img src="/support/images/en/captures/ios/backup-settings-ios-dark-02.png" alt="iPhone의 RcloneView Mobile 백업 설정: Year / Month로 설정된 Folder structure, Monthly auto check 스위치, Run check now, Delete backed-up photos from phone, Disable backup" class="img-phone img-center" />

이제 "All items verified (\{count\})"가 보입니다. "Missing files detected"가 표시되면 업로드가 끝나도록 둔 뒤 검사를 다시 실행하세요.

## 공간 확보하기

### 5단계 — 삭제 전에 검사 실행

1. 같은 설정 목록에서 **Delete backed-up photos from phone**을 누릅니다.
2. 시작 화면을 읽습니다. 백업된 항목 몇 개를 검사하는지, 각 항목을 클라우드 사본과 비교한다는 것, 클라우드는 건드리지 않는다는 것이 표시됩니다.
3. **Start check**를 누릅니다.

<img src="/support/images/en/captures/ios/free-up-space-intro-ios-dark-01.png" alt="RcloneView Mobile의 Delete backed-up photos from phone 시작 화면: 백업된 항목 48개를 클라우드 사본과 대조하고, 클라우드는 그대로 두며, 삭제된 항목은 30일 동안 복원할 수 있다는 안내와 Start check 버튼" class="img-phone img-center" />

내부적으로 각 항목은 클라우드의 해시, 크기, 업로드 시 기록된 체크섬으로 클라우드와 다시 대조됩니다. 정확히 일치하는 항목만 제시됩니다.

### 6단계 — 검토한 다음 삭제

1. 요약을 확인합니다. 항목 수와 차지하는 공간이 월별로 묶여 표시됩니다.
2. 제외된 항목과 그 이유를 확인합니다. "Original is only in iCloud"는 iPhone에 전체 원본이 없어 앱이 삭제 대상으로 제시하지 않는다는 뜻입니다. "Edited — the original wasn't backed up"은 편집한 사진을 휴대폰에 남겨 둡니다. Live Photos는 기본으로 제외되며, 포함하면 움직이는 부분이 사라집니다.
3. `Remove {count} ({size})`를 누릅니다.

<img src="/support/images/en/captures/ios/free-up-space-review-ios-dark-01.png" alt="RcloneView Mobile의 검사 결과: 삭제할 수 있는 항목 48개, 약 136 MB, 월별로 묶인 사진이 모두 선택되어 있고 Remove 48 (136 MB) 버튼이 있음" class="img-phone img-center" />

## 제대로 되었는지 확인

1. iOS 설정 앱에서 iPhone의 여유 공간을 다시 확인합니다.
2. 사진 앱의 **최근 삭제된 항목** 앨범을 엽니다. 삭제된 항목은 30일 동안 그곳에 있습니다.
3. RcloneView Mobile의 **Home** 탭에서 클라우드를 열고 이번 달 폴더로 들어갑니다. 사본이 모두 있습니다. Free up space는 클라우드 파일을 절대 삭제하지 않습니다.

**RcloneView Mobile 받기** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone과 Android

| | iPhone | Android |
|---|---|---|
| Free up space | 사용 가능 | Android 11 이상 |
| 삭제된 항목의 위치 | 사진 앱 "최근 삭제된 항목", 30일 | 시스템 휴지통과 앱 자체 **Trash**, 30일 |
| 백그라운드 백업 | iOS가 허용할 때, 주로 앱이 열려 있을 때 | 포그라운드 서비스로 계속 실행 |
| PLUS 받기 | 앱 내 구입, 라이선스 키, 또는 Desktop에서 QR 가져오기 | 라이선스 키, 또는 RcloneView Desktop에서 QR 가져오기 |

## 실패할 때

| 증상 | 원인 | 해결 |
|---|---|---|
| "Media backup is a PLUS feature" | 이 iPhone에 PLUS가 없음 | 앱에서 구입하거나, **Restore Purchases**를 쓰거나, Desktop에서 가져오기 |
| 밤새 백업이 거의 진행되지 않음 | 앱이 닫혀 있었음. iOS는 백그라운드에서 가끔씩만 실행함 | 충전기와 Wi-Fi에 연결한 채 앱을 열어 두기 |
| "Backup hasn't progressed for a day" | 백업이 Wi-Fi나 배터리를 기다리는 중이거나, 항목이 계속 실패함 | 백업 규칙을 확인하고 실패 이유를 읽은 뒤 **Retry** 누르기 |
| 많은 사진이 "Original is only in iCloud"로 표시됨 | 원본이 iPhone이 아니라 iCloud에 있음 | 고칠 것 없음. 이 항목들은 삭제되지 않으므로 잃는 것도 없음 |
| 예상보다 적은 항목이 제시됨 | 일부가 아직 클라우드 사본과 일치하지 않음 | **Run check now** 후 다시 **Start check** |

## FAQ

**클라우드에서도 사진이 삭제되나요?** 아니요. 백업은 복사만 하며, 공간을 확보할 때 클라우드 사본은 절대 건드리지 않습니다.

**배우자의 iPhone이 같은 iCloud 계정을 씁니다. 어떻게 되나요?** iCloud 사진이 켜져 있으면 삭제된 사진은 그 Apple 계정의 모든 기기에서 사라지므로, 먼저 합의하세요.

**특정 앨범만 고를 수 있나요?** 앨범별 선택은 없습니다. 제한된 사진 접근을 쓰면 선택한 사진만 백업됩니다.

## 무료 기능과 PLUS가 필요한 기능

- OneDrive, Dropbox 또는 S3 추가, Desktop에서 QR 가져오기, 탐색 및 다운로드: 무료
- 무결성 검사를 포함한 Media Backup: PLUS
- Delete backed-up photos from phone (Free up space): PLUS

iPhone에서 PLUS는 앱 내 구입이고, Android에서는 라이선스 키 또는 RcloneView Desktop에서 QR 가져오기로 활성화합니다. [가격](https://rcloneview.com/src/pricing.html)을 확인하세요.

## 다음 단계

클라우드 사본도 안전하게 지키세요. [집에서 하는 3-2-1 백업](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)에서 컴퓨터로 NAS에 두 번째 사본을 두는 방법을 보여 줍니다. RcloneView Desktop도 쓴다면 QR 하나로 모든 리모트를 가져올 수 있고, PLUS 라이선스 하나로 두 앱을 모두 쓸 수 있습니다.

**RcloneView Mobile 받기** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**출처:** [Apple 지원 — iCloud 사진이 켜져 있을 때 사진 삭제하기](https://support.apple.com/en-us/108922)

---

**관련 가이드:**

- [자동 로그인 (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [RcloneView Mobile: 내 클라우드로 휴대폰을 백업, 스트리밍, 동기화하기](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Google 저장 공간이 가득 찼나요? 새 휴대폰 사진을 다른 클라우드에 계속 백업하기](https://rcloneview.com/support/blog/stop-paying-for-google-one-back-up-phone-photos-elsewhere-rcloneview)
- [집에서 하는 3-2-1 백업: NAS와 클라우드 하나, 데스크톱에서 설정](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
