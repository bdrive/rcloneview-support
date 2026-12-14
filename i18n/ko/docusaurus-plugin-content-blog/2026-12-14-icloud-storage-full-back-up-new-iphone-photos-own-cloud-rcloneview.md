---
slug: icloud-storage-full-back-up-new-iphone-photos-own-cloud-rcloneview
title: "iCloud 저장 공간이 가득 찼나요? 새 iPhone 사진을 대신 내 클라우드에 백업하기 — Google Drive, OneDrive 또는 Backblaze B2"
authors:
  - kai
description: "iCloud 저장 공간이 가득 찼나요? iCloud 용량을 더 사는 대신 RcloneView Mobile로 새 iPhone 사진을 Google Drive, OneDrive 또는 Backblaze B2에 계속 백업하세요."
keywords:
  - iCloud 저장 공간 가득 참 새 iPhone 사진을 내 클라우드에 백업
  - iCloud 저장 공간 가득 참 사진 업로드 안 됨
  - iCloud 대신 iPhone 사진을 Google Drive에 백업
  - iPhone 사진을 OneDrive에 자동 백업
  - iPhone 사진 Backblaze B2 백업
  - iCloud 저장 공간 추가 구매 대안
  - RcloneView Mobile Media Backup iPhone
  - 백업 후 iCloud와 iPhone 공간 확보
  - iCloud+ 없이 iPhone 사진 백업
tags:
  - RcloneView
  - mobile
  - ios
  - backup
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# iCloud 저장 공간이 가득 찼나요? 새 iPhone 사진을 대신 내 클라우드에 백업하기 — Google Drive, OneDrive 또는 Backblaze B2

:::tip[빠른 답변]

- iCloud가 가득 차면 새 사진이 iCloud 사진에 업로드되지 않습니다. RcloneView Mobile의 **Media Backup**(PLUS)을 이미 쓰고 있는 클라우드(Google Drive, OneDrive 또는 Backblaze B2 버킷 등)로 지정하면, 새 사진과 동영상이 모두 그곳으로 갑니다.
- iPhone에서 6단계, 컴퓨터도 터미널도 필요 없습니다. 나중에 **Delete backed-up photos from phone**(PLUS)으로 클라우드 사본과 일치하는 사진만 지울 수 있습니다.
- 두 기능 모두 PLUS가 필요합니다(앱 내 체험판 없음). 앱 받기: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

iPhone이 계속 iCloud 저장 공간이 가득 찼다고 알리는데, 사진 때문에 월 요금을 또 올리고 싶지는 않습니다. 그런데 이미 다른 곳에 저장 공간 비용을 내고 있습니다. Microsoft 365 요금제의 OneDrive, 여유 공간이 남은 Google Drive, 또는 Backblaze B2 버킷입니다. 목표는 간단합니다. 앞으로 새 사진은 컴퓨터를 거치지 않고 안전하게 그 클라우드에 저장되어야 합니다.

<!-- truncate -->

## 지금 새 사진이 위험한 이유

2026년 12월 기준 Apple의 [iCloud 저장 공간 관리](https://support.apple.com/en-us/108922) 페이지에 따르면, iCloud 저장 공간이 부족해지면 기기가 iCloud에 백업되지 않고 새 사진과 동영상이 iCloud 사진에 업로드되지 않습니다. 오늘 찍은 사진은 다른 무언가가 복사해 주기 전까지 휴대폰에만 있습니다.

RcloneView Mobile이 이 빈틈을 메웁니다. 중간 서버도, 만들어야 할 계정도 없이 68개 클라우드와 직접 통신하는 rclone 기반 앱입니다. 이 글은 앞으로 iPhone에 있는 사진과 동영상의 백업을 설정합니다. 이미 iCloud에만 있는 라이브러리를 내보내지는 않습니다.

## 시작하기 전에

- iOS 15.0 이상의 iPhone, Wi-Fi, 충전기. 첫 실행은 휴대폰에 있는 모든 것을 업로드하므로 시간이 걸립니다.
- 여유 공간이 있는 백업 대상 하나:
  - **Google Drive** 또는 **OneDrive**: 앱 안에서 열리는 페이지에서 로그인합니다.
  - **Backblaze B2**: Backblaze 계정의 Application Key ID와 Application Key가 필요합니다. 저희 [Backblaze B2 가이드](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)에서 만드는 위치를 확인하세요.
- PLUS 라이선스: iPhone에서 앱 내 구입, 이미 가진 라이선스 키, 또는 RcloneView Desktop에서 가져올 때 함께 오는 라이선스.

## 설정하기

### 1단계 — 앱 설치 및 PLUS 활성화

1. App Store에서 **RcloneView: Photo Backup**을 설치합니다.
2. 앱에서 **Plus Yearly** 또는 **Plus Lifetime**을 구입하거나, 이미 가진 라이선스 키를 등록합니다.

이제 **Settings**의 계정 영역에 "Using RcloneView for free" 대신 라이선스 유형이 표시됩니다.

### 2단계 — 사진을 보관할 클라우드 연결

1. **Home** 탭에서 **Add manually**를 선택하고 클라우드를 검색합니다("Search — S3, SFTP, Drive…").
2. Google Drive나 OneDrive는 로그인하고 액세스를 허용합니다. Backblaze B2는 키 ID와 애플리케이션 키를 붙여 넣습니다.
3. 컴퓨터에 이미 설정해 두었나요? RcloneView Desktop에서 **Send to Mobile**을 클릭한 다음, iPhone에서 **Import from Desktop** → **Start QR Scan**을 탭하고 6자리 PIN을 입력합니다. 데스크톱 PLUS 라이선스도 함께 가져옵니다.

이제 "My clouds" 아래에 클라우드가 표시됩니다. 한 번 열어 폴더가 로드되는지 확인하세요.

Google Drive 참고: 앱은 rclone의 공용 Google 클라이언트로 로그인하는데, 2026년 12월 기준 [rclone의 Google Drive 문서](https://rclone.org/drive/#making-your-own-client-id)에 따르면 그 공용 클라이언트는 폐지될 예정입니다. 따라서 Google 로그인이 오래 유지될 것이라고 기대하지 마세요. OneDrive나 B2라면 이 문제를 피할 수 있습니다.

### 3단계 — Media Backup 열기

1. **Media Backup**(PLUS) 탭을 탭합니다.
2. 첫 화면을 읽고 **Start backup**을 탭한 다음 사진 접근을 허용합니다.

<img src="/support/images/en/captures/ios/media-backup-intro-ios-dark-01.png" alt="iPhone의 RcloneView Mobile Media Backup 탭: Keep your photos and videos safe, 어떤 클라우드든, Wi-Fi 전용 업로드, 클라우드 파일을 지우지 않음 카드와 Start backup 버튼" class="img-phone img-center" />

제한된 접근만 허용하면 앱에 "Only the photos you selected will be backed up"이 표시됩니다. 더 포함하려면 **Change selection**을 탭하세요.

### 4단계 — 사진을 보낼 위치 선택

1. "Where do we back up?"에서 2단계의 클라우드를 탭합니다.
2. 백업 폴더를 입력합니다. 예: `media-backup` 또는 `Photos/iPhone`.
3. 하단의 경로 미리보기를 확인한 뒤 계속합니다.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile의 Where do we back up? 화면. 연결된 클라우드 목록에서 하나가 선택되어 있고, 백업 폴더는 media-backup, 대상 경로 미리보기" class="img-phone img-center" />

이 목록에는 내 클라우드가 표시됩니다. 스크린샷은 데모 서버를 보여 줍니다. 백업 작업 하나에 대상은 하나이므로 가장 신뢰하는 클라우드를 고르세요.

### 5단계 — 폴더 구조와 규칙 설정

1. "Folder layout"에서 **Year / Month folders**(기본값)를 유지하면 매달 폴더가 따로 생깁니다.
2. "Backup rules"에서 특별한 이유가 없다면 **Only on Wi-Fi**는 켜 두고 **Minimum battery**는 30%로 둡니다.
3. 사진과 동영상이 포함됩니다. 스크린샷도 원할 때만 켜세요.
4. **Start backup**을 탭합니다.

이제 "Looking through your media"가 표시되고, 파일이 업로드되면서 개수가 올라갑니다. HEIC 파일은 변환되지 않고 HEIC 그대로 올라갑니다. Live Photo는 정지 이미지만 업로드됩니다.

### 6단계 — 첫 실행이 끝날 때까지 기다리기

iPhone에서는 앱이 백그라운드에서 작업할 시점을 iOS가 정하므로, 백그라운드 백업은 가끔씩만 이루어집니다. 첫 업로드 동안에는 RcloneView Mobile을 열어 둔 채 충전기에 연결해 두세요. 그 후에는 앱이 시간을 얻을 때마다 새 사진이 따라 올라갑니다.

개수가 더 이상 올라가지 않으면 백업 설정으로 스크롤해 **Run check now**를 탭합니다. "All items verified (\{count\})"가 표시되어야 합니다. "Missing files detected"는 아직 클라우드에 없는 항목을 찾아 다시 업로드한다는 뜻입니다. 앱을 Wi-Fi에서 열어 두고 나중에 다시 확인하세요.

**RcloneView Mobile 받기**("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iCloud와 iPhone의 공간 확보하기

백업만으로 위험은 사라지지만 iCloud 공간이 돌아오지는 않습니다. Apple의 [저장 공간 페이지](https://support.apple.com/en-us/108922)에 따르면, iCloud 사진이 켜져 있으면 한 기기에서 사진을 삭제할 때 같은 Apple 계정으로 로그인된 모든 기기에서 삭제되며, 최근 삭제된 항목은 iCloud 저장 공간에 포함되지 않습니다. 그래서 다음 단계는 iCloud와 휴대폰의 공간을 동시에 확보합니다. 그 Apple 계정을 함께 쓰는 사람이 있다면 먼저 확인하세요.

1. 백업 설정에서 **Delete backed-up photos from phone**(PLUS)을 탭합니다.
2. **Start check**를 탭합니다. 각 항목을 클라우드 사본과 비교하고, 정확히 일치하는 항목만 제안합니다.
3. 결과와 제외된 항목의 이유를 검토한 뒤 `Remove {count} ({size})`를 탭합니다.

<img src="/support/images/en/captures/ios/free-up-space-review-ios-dark-01.png" alt="iPhone의 RcloneView Mobile 검사 결과: 48개 항목 삭제 가능, 약 136 MB, 월별로 묶여 모두 선택된 사진, Remove 48 (136 MB) 버튼" class="img-phone img-center" />

"Original is only in iCloud"에 주의하세요. 그 사진들의 전체 원본은 iPhone에 없으므로 앱이 건드리지 않습니다. 삭제된 항목은 보통 사진 앱의 최근 삭제된 항목 앨범에 30일 동안 남고, 클라우드 사본은 절대 건드리지 않습니다. 같은 Apple 페이지의 예외가 하나 있습니다. iCloud 저장 공간 한도를 초과한 상태에서는 삭제한 사진과 동영상이 즉시 제거되고 최근 삭제된 항목으로 가지 않으므로, Remove를 탭하기 전에 결과 화면을 꼼꼼히 확인하세요.

## iPhone과 Android

| | iPhone | Android |
|---|---|---|
| 백그라운드 백업 | 기회가 될 때: iOS가 시점을 정함 | 계속 실행되는 포그라운드 서비스 |
| Delete backed-up photos from phone | 사용 가능 | Android 11 이상 |
| PLUS 활성화 | 앱 내 구입, 라이선스 키 또는 Desktop에서 QR 가져오기 | 라이선스 키 또는 RcloneView Desktop에서 QR 가져오기 |

## 문제가 생기면

| 증상 | 원인 | 해결 |
|---|---|---|
| "Media backup is a PLUS feature" | 이 iPhone에서 PLUS가 활성화되지 않음 | 앱에서 구입하거나, 키를 등록하거나, Desktop에서 가져오기 |
| 밤새 개수가 거의 늘지 않음 | 앱이 닫혀 있어 iOS가 잠깐만 실행함 | 충전기와 Wi-Fi에 연결한 채 앱을 열어 두기 |
| "Backup hasn't progressed for a day" | Wi-Fi나 배터리를 기다리는 중이거나, 항목이 계속 실패함 | 백업 규칙을 확인하고, 표시된 이유를 읽은 뒤 **Retry** 탭 |
| Google Drive가 다시 로그인하라고 함 | Google 로그인이 만료됨 | 클라우드에서 **Re-authenticate** 탭 |
| 대부분의 사진에 "Original is only in iCloud"가 표시됨 | 전체 원본이 iPhone이 아니라 iCloud에 있음 | 정상: 그 사진들은 휴대폰과 iCloud에 그대로 남음 |

## 자주 묻는 질문

**기존 iCloud 라이브러리를 Google Drive로 복사하나요?** 아니요. iPhone에 있는 사진과 동영상을 백업합니다. 원본이 iCloud에만 있는 항목은 정리 단계에서 삭제되지 않습니다.

**Google Drive와 OneDrive에 동시에 백업할 수 있나요?** 아니요. 백업 작업 하나에 대상은 하나입니다. Media Backup용 클라우드를 하나 고르세요.

## 무료 기능과 PLUS가 필요한 기능

- Google Drive, OneDrive 또는 Backblaze B2 추가, 파일 탐색, 업로드, 다운로드: 무료
- Desktop에서 QR로 가져오기: 무료
- 무결성 검사를 포함한 Media Backup: PLUS
- Delete backed-up photos from phone: PLUS

iPhone에서는 앱에서 PLUS를 구입하고, Android에서는 라이선스 키 또는 RcloneView Desktop에서 QR 가져오기로 활성화합니다. [가격](https://rcloneview.com/src/pricing.html)을 확인하세요.

## 다음 단계

백업이 실행되면 [사진을 잃지 않고 iPhone 저장 공간 확보하기](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview)에서 정리 단계를 더 자세히 살펴보세요. RcloneView Desktop도 쓴다면 QR 하나로 모든 리모트를 가져올 수 있고, PLUS 라이선스 하나로 두 앱을 모두 사용할 수 있습니다.

**RcloneView Mobile 받기**("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**출처:** [Apple 지원 — Apple 기기에서 iCloud 저장 공간 관리하기](https://support.apple.com/en-us/108922) · [rclone: Google Drive — Making your own client_id](https://rclone.org/drive/#making-your-own-client-id)

---

**관련 가이드:**

- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [사진을 잃지 않고 iPhone 저장 공간 확보하기: 클라우드에서 확인된 것만 삭제](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview)
- [RcloneView Mobile: 내 클라우드로 휴대폰을 백업, 스트리밍, 동기화](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [집에서 하는 3-2-1 백업: NAS와 클라우드 하나를 데스크톱에서 설정](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
