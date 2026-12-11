---
slug: back-up-android-photos-to-onedrive-free-up-space-rcloneview
title: "Android 사진을 OneDrive에 백업한 뒤 휴대폰 공간을 안전하게 확보하기 — 확인된 사본만 삭제됩니다"
authors:
  - casey
description: "RcloneView Mobile로 Android 사진을 OneDrive에 백업하고, 모든 항목을 확인한 뒤 휴대폰 공간을 안전하게 확보하세요. OneDrive 사본과 일치하는 사진만 삭제됩니다."
keywords:
  - Android 사진을 OneDrive에 백업한 뒤 휴대폰 공간을 안전하게 확보하기
  - Android 사진 OneDrive 백업
  - Android 백업 후 휴대폰 공간 확보
  - 백업된 사진을 휴대폰에서 안전하게 삭제
  - Android 사진 백업 OneDrive 앱
  - RcloneView Mobile Free up space
  - RcloneView Mobile Media Backup OneDrive
  - Android 11 사진 공간 확보
  - 휴대폰 저장공간 가득 참 사진 OneDrive
tags:
  - RcloneView
  - mobile
  - android
  - onedrive
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Android 사진을 OneDrive에 백업한 뒤 휴대폰 공간을 안전하게 확보하기 — 확인된 사본만 삭제됩니다

:::tip[빠른 답변]

- RcloneView Mobile의 **Media Backup**(PLUS)은 Android의 사진과 동영상을 OneDrive 폴더로 복사합니다. 이어서 **Free up space**(PLUS)가 OneDrive 사본과 일치하는 항목만 휴대폰에서 지우고, 30일 동안 휴지통에 보관합니다.
- 모두 휴대폰에서 하는 일곱 단계입니다: PLUS 활성화, OneDrive 추가, 백업 실행, 무결성 검사 실행, 그리고 공간 검사와 삭제. Free up space는 Android 11 이상이 필요합니다.
- OneDrive 추가와 탐색은 무료입니다. Media Backup과 Free up space는 PLUS이며, Android에서는 라이선스 키 또는 RcloneView Desktop에서 QR 가져오기로 활성화합니다.

:::

휴대폰 저장공간이 거의 찼다고 뜨고, 대부분이 카메라 사진이며, Microsoft 365로 이미 OneDrive 요금을 내고 있습니다. 사진을 먼저 OneDrive에 올리고 그다음 휴대폰에서 지우고 싶습니다. 서버를 운영할 필요도, 클라우드에 올라가지 않은 사진을 지울 위험도 없이요.

<!-- truncate -->

## 시작하기 전에

- Android 휴대폰. Media Backup(PLUS)은 Android 7.0 이상에서 실행되고, Free up space(PLUS)는 Android 11 이상이 필요합니다.
- 카메라 사진을 담을 공간이 있는 OneDrive 계정(개인 또는 회사)과 그 로그인 정보.
- 두 기능 모두를 위한 PLUS 라이선스. 앱에는 인앱 체험판이 없습니다.
- 첫 실행을 위한 시간과 전원: 라이브러리 전체를 업로드하므로 Wi-Fi에서 충전기를 꽂은 채 시작하세요.

RcloneView Mobile은 지원하는 68개 클라우드 중 하나인 OneDrive와 직접 통신합니다. 휴대폰과 Microsoft 사이에서 실행되는 것이 없고, 만들어야 할 RcloneView 계정도 없습니다.

## 설정하기

### 1단계 — 앱 설치와 PLUS 활성화

1. Google Play에서 **RcloneView: Photo Backup**을 설치합니다.
2. **Settings**를 열고 License Management에서 **Register license**를 탭합니다. 이메일과 16자리 키를 입력합니다.

이제 **Settings**에 "Using RcloneView for free"가 아니라 "Lifetime License" 또는 "Subscription · until \{date\}"가 보여야 합니다. RcloneView Desktop에 이미 PLUS가 있다면 2단계의 QR 가져오기가 라이선스도 함께 가져오므로 이 단계는 건너뛰어도 됩니다.

### 2단계 — OneDrive 추가

두 가지 방법 중 하나를 고르세요:

1. **휴대폰에서:** **Add manually**를 탭하고 "Add a cloud"에서 `OneDrive`를 검색한 다음, 앱 안에서 열리는 페이지에서 Microsoft에 로그인합니다.
2. **RcloneView Desktop에서:** 데스크톱에 OneDrive가 이미 리모트로 있다면([추가 방법](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)), 데스크톱의 **Remote** 탭에서 **Send to Mobile**을 클릭합니다. 휴대폰에서 **Import from Desktop** → **Start QR Scan**을 탭하고 6자리 PIN을 입력한 뒤 **Import**를 탭합니다. QR은 60초 후 만료됩니다.

이제 **Home** 탭의 "My clouds" 아래에 OneDrive가 보여야 합니다. 한 번 열어 로그인이 되는지 확인하세요.

### 3단계 — OneDrive 폴더 선택

1. **Media Backup** 탭을 열고 소개 화면을 넘긴 뒤 사진과 동영상 접근을 허용합니다.
2. "Where do we back up?"에서 OneDrive 리모트를 선택합니다.
3. `Pictures/phone-backup` 같은 백업 폴더를 지정해, 다른 기기가 OneDrive에 올리는 것과 백업을 분리합니다.

이제 OneDrive가 선택되고 미리보기에 전체 경로가 보여야 합니다.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile의 Where do we back up? 화면: 데모 리모트 Home NAS WebDAV가 선택되어 있고, 다른 데모 리모트가 나열되며, 백업 폴더 media-backup과 대상 경로 미리보기가 표시됨" class="img-phone img-center" />

스크린샷은 iPhone에서 데모 리모트로 찍은 것이며, 여러분의 목록에는 OneDrive가 보입니다. 휴대폰 한 대는 한 곳의 대상으로만 백업합니다.

### 4단계 — 레이아웃과 규칙을 고르고 시작

1. "Folder layout"에서 **Year / Month folders**(권장)를 그대로 둡니다.
2. "Backup rules"에서 **Only on Wi-Fi**는 켠 채로, **Minimum battery**는 30%로 둡니다. **Photos**와 **Videos**도 켜 둡니다.
3. **Start backup**을 탭합니다.

이제 "Looking through your media"에 이어 업로드 카운터가 보여야 합니다. 파일은 원래 형식 그대로 올라갑니다. HEIC는 HEIC로 남고, RAW+JPG 쌍은 둘 다 올라갑니다.

앱은 백그라운드에서 계속 실행되게 두세요. Android는 포그라운드 서비스로 앱을 계속 실행하지만, 일부 제조사의 배터리 절약 기능이 이를 멈출 수 있습니다. 앱이 안내하면 앱의 배터리 사용을 **Unrestricted**로 설정하세요.

## 제대로 됐는지 확인

이 확인을 통과하기 전에는 공간을 확보하지 마세요.

1. **Media Backup** 탭에서 카운터가 오류 0개로 모두 완료될 때까지 기다립니다.
2. "Check backup integrity"에서 **Run check now**를 탭합니다. 앱이 휴대폰의 미디어와 OneDrive 사본을 비교하고 빠진 항목을 다시 업로드합니다.
3. **Home** 탭에서 OneDrive를 열고 이번 달 폴더로 들어가 봅니다.

이제 "All items verified (\{count\})"가 보여야 합니다. "Missing files detected"는 검사가 빠진 항목을 찾아 업로드 중이라는 뜻이니, 끝나면 다시 실행하세요.

<img src="/support/images/en/captures/ios/media-backup-done-ios-dark-01.png" alt="RcloneView Mobile Media Backup 완료: DONE 48/48 items, Done 48, Pending 0, Errors 0, 백업 규칙과 Check backup integrity 카드" class="img-phone img-center" />

**Monthly auto check**도 켜 두면 비교가 자동으로 반복됩니다.

**RcloneView Mobile 받기**("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## 휴대폰 공간 확보

### 5단계 — 공간 검사 실행

1. **Media Backup** 탭에서 **Delete backed-up photos from phone**을 엽니다.
2. **Start check**를 탭합니다.

앱은 각 사진과 동영상을 OneDrive 사본과 다시 대조합니다. 클라우드의 해시, 크기, 업로드 때 기록한 체크섬으로 확인하며, 통과한 항목만 삭제 대상으로 제시합니다.

### 6단계 — 삭제될 항목 검토

1. 요약을 읽습니다: 삭제할 수 있는 항목 수와 차지하는 공간.
2. 제외된 항목과 그 이유를 살펴봅니다. 예: "Edited — the original wasn't backed up", "Saved with another original (such as RAW) that wasn't backed up". 이 항목들은 휴대폰에 남습니다.

<img src="/support/images/en/captures/ios/free-up-space-review-ios-dark-01.png" alt="RcloneView Mobile 공간 확보 검토 화면: 48 items can be removed, 약 136 MB, 확인 줄 Verified by cloud hash 0 · by size 48, 선택된 사진의 월별 격자와 Remove 48 (136 MB) 버튼" class="img-phone img-center" />

"Verified by cloud hash … · by size …" 줄은 각 항목이 어떻게 대조되었는지 알려 줍니다. 스크린샷(iPhone에서 촬영)은 해시를 제공하지 않는 데모 서버에서 찍은 것이라, 48개 항목 모두 크기로 대조되었습니다.

### 7단계 — 삭제하고 안전망 유지

1. `Remove {count} ({size})`를 탭합니다.

이제 휴대폰의 여유 공간이 늘어나야 합니다. 삭제된 항목은 Android 시스템 휴지통과 앱 자체의 **Trash**로 이동하며 30일 동안 복구할 수 있습니다. OneDrive 사본은 절대 건드리지 않습니다.

## iPhone과 Android

| | Android | iPhone |
|---|---|---|
| Free up space | Android 11 이상 | 사용 가능. iCloud 사진이 켜져 있으면 삭제가 다른 Apple 기기에도 반영됨 |
| 삭제된 항목의 위치 | 시스템 휴지통과 앱 내 **Trash**, 30일 | "최근 삭제된 항목", 30일 |
| 백그라운드 백업 | 포그라운드 서비스. 배터리 사용 **Unrestricted** | 앱 실행 시점은 iOS가 결정. 대부분의 업로드는 앱이 열려 있을 때 진행 |
| PLUS 얻기 | 라이선스 키, 또는 RcloneView Desktop에서 QR 가져오기 | 인앱 구매, 라이선스 키 또는 QR 가져오기 |

## 실패할 때

| 증상 | 원인 | 해결 |
|---|---|---|
| "Media backup is a PLUS feature" | 휴대폰에 PLUS 라이선스가 없음 | **Register license**를 사용하거나 RcloneView Desktop에서 QR을 가져옵니다 |
| 회사 OneDrive 로그인이 관리자 승인을 요구함 | 조직이 승인되지 않은 앱을 차단함. 앱은 rclone의 공유 client ID로 로그인함 | 관리자에게 승인을 요청하세요([OneDrive for Business 연결 시 "Need admin approval"](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)의 Path A) |
| 몇 주간 잘 되다가 항목이 실패함 | OneDrive 로그인이 만료됨 | 해당 클라우드에서 "Re-authenticate"를 사용한 뒤 **Retry** |
| 화면이 꺼지면 업로드가 멈춤 | 배터리 관리가 앱을 일시 중지함 | 배터리 사용을 **Unrestricted**로 설정 |
| 삭제 대상이 예상보다 적음 | 클라우드 사본과 일치하지 않았거나 편집된 항목 | 제외 이유를 읽고 **Run check now**를 실행한 뒤 다시 검사 |

## 자주 묻는 질문

**휴대폰에서 사진을 지우면 OneDrive에서도 지워지나요?** 아니요. Free up space는 휴대폰만 건드리며, Media Backup은 클라우드 파일을 절대 삭제하지 않습니다.

**휴대폰에 두고 싶던 사진을 지웠어요. 되살릴 수 있나요?** 네, 30일 동안 시스템 휴지통이나 앱 내 **Trash**에서 복구할 수 있습니다. 그 후에는 앱의 파일 브라우저에서 OneDrive로부터 다운로드하세요.

**셀프 호스팅 사진 앱처럼 서버를 설치해야 하나요?** 아니요. 앱은 OneDrive에 바로 연결합니다. 홈 서버는 선택 사항이지 필수가 아닙니다.

## 무료 기능과 PLUS가 필요한 기능

- OneDrive 추가, 데스크톱에서 QR 가져오기, 탐색과 다운로드: 무료.
- Media Backup과 Check backup integrity: PLUS.
- Free up space: PLUS(Android 11+).

iPhone: PLUS를 인앱 구매로 삽니다. Android: 라이선스 키 또는 RcloneView Desktop에서 QR 가져오기로 활성화합니다. [요금 안내](https://rcloneview.com/src/pricing.html)를 확인하세요.

## 다음 단계

카메라 사진이 OneDrive에 안전하게 보관되었다면, [RcloneView Mobile: 내 클라우드로 휴대폰 백업, 스트리밍, 동기화](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)에서 앱이 그 클라우드로 할 수 있는 다른 일을 알아보세요. 이미 RcloneView Desktop을 쓰고 있나요? QR 한 번으로 모든 리모트를 가져올 수 있고, PLUS 라이선스 하나로 두 앱을 모두 쓸 수 있습니다.

**RcloneView Mobile 받기**("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

---

**관련 가이드:**

- [자동 로그인(OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [RcloneView Mobile: 내 클라우드로 휴대폰 백업, 스트리밍, 동기화](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Google 저장공간이 가득 찼나요? 새 휴대폰 사진을 다른 클라우드에 계속 백업하기 — OneDrive, Dropbox 또는 pCloud](https://rcloneview.com/support/blog/stop-paying-for-google-one-back-up-phone-photos-elsewhere-rcloneview)
- [집에서 하는 3-2-1 백업: NAS와 클라우드 하나를 데스크톱에서 설정](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
