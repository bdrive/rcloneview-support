---
slug: stop-paying-for-google-one-back-up-phone-photos-elsewhere-rcloneview
title: "Google 저장공간이 가득 찼나요? 새 휴대폰 사진을 다른 클라우드에 계속 백업하기 — OneDrive, Dropbox, pCloud"
authors:
  - steve
description: "Google 저장공간이 가득 찼나요? RcloneView Mobile의 Media Backup으로 새 휴대폰 사진을 OneDrive, Dropbox, pCloud에 계속 백업하세요. iPhone과 Android, 단계별 안내."
keywords:
  - 'Google 저장공간이 가득 찼을 때 새 휴대폰 사진을 다른 클라우드에 백업'
  - Google 저장공간 가득 참 휴대폰 사진
  - Google 포토 대신 OneDrive에 휴대폰 사진 백업
  - iPhone 사진을 Dropbox에 자동 백업
  - Android 사진을 pCloud에 백업
  - Google One 없이 가족 사진 백업
  - 다른 클라우드로 사진 자동 백업
  - RcloneView Mobile Media Backup
  - RcloneView Photo Backup 앱
tags:
  - RcloneView
  - mobile
  - backup
  - onedrive
  - dropbox
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google 저장공간이 가득 찼나요? 새 휴대폰 사진을 다른 클라우드에 계속 백업하기 — OneDrive, Dropbox, pCloud

:::tip[빠른 답변]

- 휴대폰 사진 백업을 이미 공간이 있는 클라우드로 돌리세요. RcloneView Mobile의 **Media Backup**(PLUS)은 휴대폰의 사진과 동영상을 OneDrive, Dropbox, pCloud 폴더에 업로드하고, 새로 찍은 것도 계속 추가합니다.
- iPhone이나 Android 앱에서 여섯 단계, 그다음 Google 포토의 백업을 꺼서 새 사진이 Google 할당량에 포함되지 않게 합니다. OneDrive, Dropbox, pCloud 로그인 정보를 준비하세요.
- 클라우드 추가와 파일 탐색은 무료입니다. Media Backup은 PLUS입니다: iPhone은 인앱 구매, Android는 라이선스 키 또는 RcloneView Desktop에서 QR 가져오기.
- **RcloneView Mobile 받기** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

"저장공간 가득 참" 배너가 계속 뜨고, 그 원인은 아이들 사진입니다. 모든 Google 계정의 무료 저장공간은 Gmail, Google Drive, Google 포토가 함께 씁니다([Google One 고객센터](https://support.google.com/googleone/answer/9312312), 2026년 12월 기준). 그래서 학예회 영상 하나하나가 이메일 공간까지 잡아먹습니다. 이미 Microsoft 365 가족 요금제나 Dropbox, pCloud 계정에 돈을 내고 있으니, 새 사진은 그쪽으로 가면 좋겠습니다.

<!-- truncate -->

## 바뀌는 것과 바뀌지 않는 것

- **휴대폰에 있는 사진과 동영상이 대상입니다**: 이미 있는 것과 새로 찍는 모든 것.
- **기존 Google 포토 라이브러리는 옮기지 않습니다.** 서드파티 앱은 Google API로 그것을 읽을 수 없습니다. 2025년 3월 31일부터 Google Photos Library API는 앱이 직접 업로드한 미디어만 관리합니다([Google Photos APIs updates](https://developers.google.com/photos/support/updates), 2026년 12월 기준). Google 포토에 이미 있는 모든 것의 사본은 Google Takeout으로 받으세요. [Google Takeout + RcloneView로 Google 포토 백업하기](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)를 참고하세요.

## 시작하기 전에

- iOS 15 이상 또는 Android 7.0 이상 휴대폰.
- 사진을 담을 공간이 있는 OneDrive, Dropbox, pCloud 계정과 비밀번호.
- PLUS 라이선스: Media Backup(PLUS)에 필요하며, 앱에는 인앱 체험이 없습니다.
- 첫 실행을 위한 Wi-Fi와 충전기: 휴대폰에 이미 있는 것을 모두 업로드합니다.

## 설정하기

### 1단계 — 앱 설치와 PLUS 준비

1. App Store나 Google Play에서 **RcloneView: Photo Backup**을 설치합니다.
2. PLUS를 준비합니다:
   - **iPhone:** 앱에서 구매합니다("Plus Yearly" 또는 "Plus Lifetime"). 구매하면 라이선스 키가 이메일로도 발송되며, RcloneView Desktop에서도 쓸 수 있습니다.
   - **Android:** 이메일과 16자리 키로 **Register license**를 사용하거나, RcloneView Desktop에서 QR을 가져옵니다.

이제 **Settings**에 "Using RcloneView for free" 대신 "Lifetime License"나 "Subscription · until \{date\}" 같은 라이선스가 보여야 합니다.

### 2단계 — OneDrive, Dropbox, pCloud 추가

1. 첫 화면에서 **Add manually**를 탭합니다(클라우드가 이미 RcloneView Desktop에 있다면 **Import**).
2. "Add a cloud"의 검색창에 `OneDrive`, `Dropbox`, `pCloud`를 입력하고 선택합니다.
3. 앱 안에서 열리는 페이지에서 로그인하고 접근을 허용합니다.

이제 **Home** 탭의 "My clouds"에 클라우드가 보여야 합니다. 탭해서 폴더를 한 번 열어 로그인이 되는지 확인하세요.

### 3단계 — Media Backup 열기와 사진 접근 허용

1. **Media Backup** 탭을 탭하고 안내를 따릅니다.
2. 휴대폰이 묻으면 사진과 동영상 접근을 허용합니다.

<img src="/support/images/en/captures/ios/media-backup-intro-ios-dark-01.png" alt="RcloneView Mobile Media Backup 첫 화면: Keep your photos and videos safe, 어떤 클라우드든·Wi-Fi 전용·클라우드 파일을 지우지 않음 카드와 Start backup 버튼" class="img-phone img-center" />

iPhone에서 일부 사진만 허용하면 앱이 "Only the photos you selected will be backed up"이라고 알려 줍니다. 가족 사진 보관용이라면 전체 접근을 허용하거나, 나중에 "Change selection"을 탭하세요.

이제 다음 화면이 "Where do we back up?"을 물어야 합니다.

### 4단계 — 클라우드와 폴더 선택

1. "Where do we back up?"에서 2단계의 클라우드를 탭합니다.
2. 백업 폴더를 정합니다. 부모 두 사람이 같은 OneDrive나 Dropbox에 백업한다면 휴대폰마다 `photos-mom`, `photos-dad`처럼 폴더를 따로 주세요.
3. 미리보기 줄에서 전체 경로를 확인합니다.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile의 Where do we back up? 화면: SFTP Server, S3 Archive, Encrypted NAS 중 Home NAS WebDAV 선택, 백업 폴더로 media-backup 입력, 경로 미리보기" class="img-phone img-center" />

스크린샷은 데모 서버를 보여 줍니다. 여러분의 클라우드도 같은 목록에 나타납니다.

휴대폰마다 백업 대상은 하나입니다.

### 5단계 — 폴더 구성 고르기

1. "Folder layout"에서 기본값인 **Year / Month folders**를 그대로 둡니다.

연도와 월 폴더로 나누면 "2026년 크리스마스"를 몇 년 뒤에도 쉽게 찾을 수 있습니다.

### 6단계 — 규칙 설정 후 시작

1. "Backup rules"에서 **Only on Wi-Fi**를 켜 두면 해외 여행 중에 데이터 요금이 나가지 않습니다.
2. **Minimum battery**는 30%로 둡니다.
3. **Photos**와 **Videos**는 켜 둡니다. 스크린샷은 기본적으로 꺼져 있으니 원할 때만 켜세요.
4. **Start backup**을 탭합니다.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="RcloneView Mobile Backup rules 화면: Only on Wi-Fi 켜짐, Minimum battery 30%, Photos와 Videos 켜짐, Screenshots 꺼짐, Start backup 버튼" class="img-phone img-center" />

이제 앱이 스캔하는 동안 "Looking through your media"가 보이고, 이어서 업로드 개수가 나타나야 합니다. 사진은 원본 형식으로 올라갑니다: HEIC는 HEIC 그대로, RAW+JPG 쌍은 둘 다 업로드됩니다.

### 7단계 — Google 포토가 Google 저장공간을 채우지 않게 하기

공백이 생기지 않도록, "제대로 됐는지 확인"의 무결성 검사에서 모든 항목이 확인된 뒤에만 하세요.

1. Google 포토 앱을 열고 프로필 사진을 탭합니다.
2. **Photos settings** › **Backup**을 탭하고 **Backup**을 끕니다([Google 포토 고객센터](https://support.google.com/photos/answer/6193313), Android 기준 단계, 2026년 12월 기준).

이제 Google 포토에서 **Backup** 스위치가 꺼져 있어야 하며, 새 사진은 다른 클라우드로만 갑니다.

## 제대로 됐는지 확인

1. **Media Backup** 탭의 "Check backup integrity"에서 **Run check now**를 탭합니다. 휴대폰의 미디어와 클라우드의 사본을 비교합니다.
2. "All items verified (\{count\})"가 나올 때까지 기다립니다. "Missing files detected"가 나오면 앱이 빠진 것을 다시 업로드합니다. 그 후 다시 검사하세요.
3. **Monthly auto check**를 켭니다.
4. **Home** 탭이나 컴퓨터에서 클라우드를 열고 `Year/Month` 폴더 안을 확인합니다.

**RcloneView Mobile 받기** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone과 Android

| | iPhone | Android |
|---|---|---|
| 백그라운드 업로드 | 앱이 백그라운드에서 실행될 시점은 iOS가 정하므로, 업로드는 대부분 앱이 열려 있을 때 일어납니다. 가끔 Wi-Fi에서 앱을 열어 주세요 | 포그라운드 서비스로 실행됩니다. 제조사의 배터리 절약 기능이 멈추지 않도록 앱의 배터리 사용을 "Unrestricted"로 설정하세요 |
| Live Photos | 정지 이미지만 백업됩니다 | — |
| PLUS 받기 | 인앱 구매 | 라이선스 키, 또는 RcloneView Desktop에서 QR 가져오기 |
| Free up space (PLUS) | 사용 가능 | Android 11 이상 |

## 더 나아가기: 휴대폰 공간도 비우기

모든 항목이 확인되었다는 결과가 나오면, **Free up space**(PLUS, Media Backup 안)가 클라우드 사본과 일치하는 항목만 휴대폰에서 지웁니다. **Start check**를 탭한 다음 `Remove {count} ({size})` 버튼을 탭하세요. 지운 항목은 30일 동안 iPhone에서는 "Recently Deleted"에, Android에서는 시스템 휴지통과 앱의 **Trash**에 남습니다. OneDrive, Dropbox, pCloud의 사본은 절대 건드리지 않습니다. iCloud 사진이 켜진 iPhone에서는 사진을 지우면 iCloud와 다른 Apple 기기에서도 지워집니다.

## 실패할 때

| 증상 | 원인 | 해결 |
|---|---|---|
| "Media backup is a PLUS feature" | 이 휴대폰에 PLUS 라이선스가 없음 | 앱에서 PLUS 구매(iPhone), 또는 **Register license** / 데스크톱에서 QR 가져오기(Android) |
| "Backup hasn't progressed for a day" | Wi-Fi가 없거나 배터리가 **Minimum battery**보다 낮음 | Wi-Fi에 연결하고 충전하거나, "Backup rules"를 조정 |
| 앱을 닫으면 업로드가 멈춤(Android) | 배터리 절약 기능이 앱을 제한함 | 배터리 사용을 "Unrestricted"로 설정 |
| iPhone에서 업로드가 아주 느림 | iOS가 앱의 백그라운드 실행을 가끔만 허용함 | 첫 실행이 끝날 때까지 Wi-Fi와 충전 상태에서 앱을 열어 둠 |
| 로그인 메시지와 함께 항목이 실패 | OneDrive, Dropbox, pCloud 로그인이 만료됨 | 클라우드에서 "Re-authenticate"를 사용한 뒤 **Retry**를 탭 |

## FAQ

**이렇게 하면 Google 계정 공간이 비워지나요?** 그 자체로는 아닙니다. Google 포토 백업을 끄면 새 사진이 더해지지 않을 뿐입니다. 공간은 Google 포토에서 항목을 지워야 돌아오므로, 먼저 Takeout 사본을 받아 두세요.

**68개 클라우드와 쓸 수 있나요, 아니면 이 세 개뿐인가요?** RcloneView Mobile은 68개 클라우드와 함께 작동합니다. OneDrive, Dropbox, pCloud는 가족들이 흔히 고르는 선택일 뿐입니다.

## 무료 기능과 PLUS가 필요한 기능

- OneDrive, Dropbox, pCloud 추가, 탐색, 파일 업로드와 다운로드: 무료.
- Media Backup(사진과 동영상 자동 백업): PLUS.
- Check backup integrity: PLUS, Media Backup의 일부.
- Free up space: PLUS(Android에서는 Android 11 이상).

iPhone: 앱에서 PLUS 구매. Android: 라이선스 키 또는 RcloneView Desktop에서 QR 가져오기로 활성화. [가격](https://rcloneview.com/src/pricing.html)을 참고하세요.

## 다음 단계

Google 포토에 몇 년치 사진이 이미 있나요? [Google Takeout + RcloneView로 Google 포토 백업하기](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)를 따라 Google Takeout으로 한 번 내보내고 같은 클라우드에 복사하세요. 컴퓨터에서 RcloneView를 쓴다면 휴대폰마다 다시 로그인하는 대신 QR 하나(**Send to Mobile**)로 모든 리모트를 가져올 수 있고, PLUS 라이선스 하나로 두 앱을 모두 쓸 수 있습니다.

**RcloneView Mobile 받기** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**출처:** [Google One 고객센터: Google 저장용량 작동 방식](https://support.google.com/googleone/answer/9312312) · [Google 포토 고객센터: 사진 및 동영상 백업](https://support.google.com/photos/answer/6193313) · [Google Photos APIs: 업데이트](https://developers.google.com/photos/support/updates)

---

**관련 가이드:**

- [RcloneView 라이선스 종류](https://rcloneview.com/support/howto/rcloneview-basic/free-license-vs-plus-license)
- [RcloneView Mobile: 내 클라우드로 휴대폰 백업, 스트리밍, 동기화](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Google 포토를 외장 드라이브나 NAS에 백업하는 방법 — Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)
- [클라우드 저장공간이 가득 찼나요? 여러 클라우드의 공간을 비우는 5가지 방법](https://rcloneview.com/support/blog/cloud-storage-full-free-up-space-multiple-clouds-rcloneview)

<CloudSupportGrid />
