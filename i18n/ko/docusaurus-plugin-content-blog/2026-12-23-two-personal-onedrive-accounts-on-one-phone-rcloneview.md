---
slug: two-personal-onedrive-accounts-on-one-phone-rcloneview
title: "로그아웃 없이 휴대폰 한 대에서 개인 OneDrive 계정 두 개 열기 — RcloneView Mobile 사용"
authors:
  - casey
description: "로그아웃 없이 휴대폰 한 대에서 개인 OneDrive 계정 두 개를 여세요. RcloneView Mobile에 각 계정을 별도의 클라우드로 추가하며, iPhone과 Android에서 무료입니다."
keywords:
  - "로그아웃 없이 휴대폰 한 대에서 개인 OneDrive 계정 두 개 열기"
  - "휴대폰 한 대에 개인 OneDrive 계정 두 개"
  - "Android 두 번째 개인 OneDrive 계정"
  - "iPhone 여러 OneDrive 계정"
  - "OneDrive 앱 개인 계정 하나만"
  - "로그아웃 없이 OneDrive 계정 전환"
  - "휴대폰 한 대에 Microsoft 계정 두 개"
  - "앱 하나에 Google Drive 계정 두 개"
  - "RcloneView Mobile OneDrive"
tags:
  - RcloneView
  - mobile
  - onedrive
  - multi-cloud
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 로그아웃 없이 휴대폰 한 대에서 개인 OneDrive 계정 두 개 열기 — RcloneView Mobile 사용

:::tip[빠른 답변]

- OneDrive 앱은 개인 계정을 한 번에 하나만 받습니다. RcloneView Mobile에서는 Microsoft 계정을 각각 별도의 클라우드로 추가하면 둘 다 로그인된 상태로 **Home** 탭에 남습니다.
- 네 단계입니다. 두 이메일 주소와 비밀번호, 그리고 Microsoft 보안 코드를 받는 휴대폰이나 앱을 준비하세요.
- 두 계정 추가, 탐색, 업로드, 다운로드는 Free입니다. 한 계정에서 다른 계정으로 바로 복사하는 것은 Sync 작업(PLUS)입니다.
- 앱 받기: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

한 OneDrive에는 오래된 Hotmail 주소로 모아 둔 가족사진이 있습니다. 다른 하나는 지금 쓰는 Outlook.com 계정과 함께 생겼습니다. "다른 쪽"의 파일이 필요할 때마다 로그아웃하고, 로그인하고, 보안 코드를 기다린 다음, 돌아오려고 그 과정을 전부 다시 합니다.

<!-- truncate -->

## OneDrive 앱이 로그아웃을 요구하는 이유

앱의 제한이지 계정의 문제가 아닙니다. 2026년 12월 기준 Microsoft의 [Android](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-android)와 [iPhone](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-ios) 안내 페이지는 모두 OneDrive 앱에 "개인 계정은 하나만" 추가할 수 있다고 말합니다. 다른 개인 계정을 열려면 현재 계정에서 로그아웃해야 합니다.

두 계정이 개인 계정 하나와 회사 또는 학교 계정 하나라면 이 가이드는 필요 없습니다. OneDrive 앱은 그 둘을 함께 보관하고 전환할 수 있습니다.

RcloneView Mobile은 OneDrive 앱이나 계정을 바꾸지 않습니다. OneDrive에 직접 연결하고 각 로그인을 별도의 클라우드로 저장하므로, 개인 계정 두 개는 목록의 항목 두 개가 됩니다. OneDrive 앱도 그대로 설치해 둘 수 있습니다.

## 시작하기 전에

- iOS 15.0 이상의 iPhone, 또는 Android 7.0 이상의 Android 휴대폰.
- 두 Microsoft 계정의 이메일 주소와 비밀번호.
- 두 계정을 구별할 방법. 예: 한쪽에만 있는 폴더.

## 설정하기

### 1단계 — 앱 설치

1. Google Play 또는 App Store에서 **RcloneView: Photo Backup**을 설치합니다. RcloneView Mobile의 스토어 이름입니다.
2. 앱을 열고 **Add manually**를 탭합니다. 따로 만들 RcloneView 계정은 없습니다.

이제 **Add a cloud** 선택기가 보여야 합니다.

### 2단계 — 첫 번째 OneDrive 계정 추가

1. 검색 상자에 `OneDrive`를 입력하거나 "Frequently used"를 옆으로 넘깁니다.
2. OneDrive를 탭합니다. 어느 계정인지 알 수 있는 이름을 붙입니다. 예: `OneDrive Family`.
3. 앱 안의 브라우저에서 열리는 Microsoft 로그인 페이지로 진행합니다. 첫 번째 계정으로 로그인하고 권한을 수락합니다.

<img src="/support/images/en/captures/ios/add-cloud-picker-ios-dark-01.png" alt="RcloneView Mobile의 Add a cloud 선택기: 검색 상자, Import from Desktop, Google Drive·Amazon S3·WebDAV·SFTP의 Frequently used 카드, Object Storage 목록" class="img-phone img-center" />

이제 **Home** 탭의 "My clouds" 아래에 `OneDrive Family`가 보여야 합니다.

### 3단계 — 두 번째 계정 추가

1. **Home**에서 **+** 버튼을 탭해 **Add a cloud**를 다시 엽니다.
2. OneDrive를 한 번 더 선택하고 다른 이름을 붙입니다. 예: `OneDrive Personal`.
3. 로그인 페이지에서 무언가를 수락하기 전에 어떤 계정이 표시되는지 확인합니다. 첫 번째 계정이 나오면 다른 계정 사용을 선택하고 두 번째 이메일 주소를 입력합니다.

이제 "My clouds" 아래에 OneDrive 항목 두 개가 보여야 합니다. 두 번째를 추가해도 첫 번째는 로그아웃되지 않았습니다.

### 4단계 — 둘 다 열기

1. `OneDrive Family`를 탭하고 그 계정에만 있는 폴더를 찾습니다.
2. **Home**으로 돌아가 `OneDrive Personal`을 탭하고 그 계정의 폴더를 확인합니다.

<img src="/support/images/en/captures/ios/home-cloud-list-ios-dark-01.png" alt="RcloneView Mobile의 Home 탭: 맨 위에 My device, My clouds 아래에 데모 항목 네 개(Home NAS WebDAV, SFTP Server, S3 Archive, Encrypted NAS)와 더하기 버튼" class="img-phone img-center" />

스크린샷은 데모 클라우드를 보여 줍니다. 여러분의 화면에는 같은 자리에 두 OneDrive 이름이 나오며, 계정 전환은 다른 이름을 탭하는 것으로 끝납니다.

**RcloneView Mobile 받기** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## 제대로 되었는지 확인

1. 앱을 완전히 닫았다가 다시 엽니다. 두 항목 모두 비밀번호 없이 열려야 합니다.
2. 한 계정에 작은 테스트 파일을 업로드합니다. 폴더를 열고 업로드 버튼을 탭한 뒤 **Photos & videos**, **Take photo** 또는 **Files**를 고릅니다.
3. **Transfers** 탭을 엽니다. 파일이 "Recently completed" 아래에 나타나야 합니다.
4. 파일이 그 계정에 있고 다른 계정에는 없는지 확인합니다.

## 한 계정의 파일을 다른 계정으로 옮기기

파일 브라우저의 **Move**와 **Copy**는 한 클라우드 안에서 작동합니다. 두 계정은 두 개의 클라우드로 취급되므로 다음 중 하나를 고르세요.

- **파일 몇 개, Free:** 첫 번째 계정에서 파일의 "⋯" 메뉴를 열고 **Download**를 탭합니다. 그런 다음 두 번째 계정을 열고 업로드 버튼을 탭한 뒤 **Files**를 선택해 방금 저장한 파일을 고릅니다. 휴대폰을 거치므로 저장 공간이 필요하고 데이터도 두 번 씁니다.
- **폴더 전체, Sync 작업(PLUS)으로:** **Sync** 탭에서 한 OneDrive를 소스로, 다른 하나를 대상으로 하는 **New Sync job**을 만듭니다. 대상에서 절대 삭제하지 않는 **Backup**을 선택하고, 실행하기 전에 **Preview changes**를 사용하세요. 파일을 먼저 휴대폰에 저장할 필요가 없습니다.

## iPhone과 Android

| | iPhone | Android |
|---|---|---|
| **Download** 저장 위치 | Files 앱 > RcloneView | Download/RcloneView |
| 앱의 "My device" | 앱 자체 폴더만 | "All files access"를 허용하면 공유 저장소 전체 |
| 로그인 정보 보관 위치 | iOS Keychain | Android Keystore |
| PLUS 얻기 | 인앱 구매 | 라이선스 키, 또는 RcloneView Desktop에서 QR 가져오기 |

## 실패할 때

| 증상 | 원인 | 해결 |
|---|---|---|
| 두 항목에 같은 파일이 보임 | 로그인 페이지가 첫 번째 계정을 다시 사용함 | **Home**에서 "⋯" 메뉴를 열고 두 번째 항목을 **Delete**한 뒤 3단계를 반복합니다. 연결만 제거되며 클라우드의 파일은 그대로입니다 |
| 한 계정에 "Re-authenticate"가 나타남 | 그 로그인이 만료됨 | 탭해서 같은 계정으로 로그인합니다. 다른 계정에는 영향이 없습니다 |
| 이름으로 파일을 찾을 수 없음 | 앱에는 클라우드 안 검색 기능이 없음 | 폴더를 열고 **Name** 또는 **Date**로 정렬합니다 |
| "Sync is a PLUS feature" | Free에서 **Sync** 탭을 열었음 | 파일 몇 개라면 **Download** 후 업로드합니다 |

## FAQ

**세 번째 계정도 추가할 수 있나요?** 네. 다른 이름으로 3단계를 반복하세요.

**Google Drive나 Dropbox 계정 두 개도 되나요?** 네. **Add a cloud**에서 계정마다 한 번씩 Google Drive나 Dropbox를 고르세요. 앱은 68개 클라우드를 지원하며, 서로 다른 서비스가 같은 목록에 놓입니다.

**내 파일이 RcloneView 서버를 거치나요?** 아니요. 앱은 중간 서버 없이 OneDrive와 직접 통신합니다.

## 무료 기능과 PLUS가 필요한 기능

- 두 OneDrive 계정을 추가하고 목록에서 나란히 열기: Free.
- 업로드, **Download**, 이름 바꾸기, 삭제, 한 계정 안에서의 이동 또는 복사: Free.
- **Transfers** 탭: Free.
- 두 계정 간의 Sync 작업: PLUS.

iPhone: 인앱 구매로 PLUS를 구입합니다. Android: 라이선스 키, 또는 RcloneView Desktop에서 QR 가져오기로 활성화합니다. [가격](https://rcloneview.com/src/pricing.html)을 참고하세요.

## 다음 단계

휴대폰에 두 계정이 모두 있다면 컴퓨터에서도 똑같이 해 보세요: [PC에서 두 번째 개인 OneDrive 열기](https://rcloneview.com/support/blog/you-are-already-syncing-a-personal-onedrive-on-this-computer-two-accounts-rcloneview). 둘 다 이미 RcloneView Desktop에 있다면 다시 로그인하는 대신 QR 하나로 모든 리모트를 휴대폰에 가져올 수 있고, PLUS 라이선스 하나로 두 앱을 모두 쓸 수 있습니다.

**RcloneView Mobile 받기** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**출처:** [Microsoft 지원: Android에서 OneDrive 사용](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-android) · [Microsoft 지원: iOS에서 OneDrive 사용](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-ios)

---

**관련 가이드:**

- [자동 로그인(OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- ["You are already syncing a personal OneDrive on this computer" — 그래도 두 번째 개인 OneDrive 열기](https://rcloneview.com/support/blog/you-are-already-syncing-a-personal-onedrive-on-this-computer-two-accounts-rcloneview)
- [휴대폰의 사진과 파일을 NAS 또는 S3 버킷에 업로드하기(무료)](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [RcloneView Mobile: 내 클라우드로 휴대폰 백업, 스트리밍, 동기화](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)

<CloudSupportGrid />
