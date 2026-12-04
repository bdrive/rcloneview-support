---
slug: google-photos-alternative-android-backup-own-cloud-no-server-rcloneview
title: "서버 없는 Google Photos 대안: Android 사진을 내 클라우드에 백업하기 — Backblaze B2, OneDrive 또는 내 NAS"
authors:
  - alex
description: "서버 없는 Google Photos 대안: RcloneView Mobile이 Android 사진과 동영상을 Backblaze B2, OneDrive 또는 Synology NAS에 자동으로 백업합니다."
keywords:
  - 서버 없는 Google Photos 대안
  - Android 사진을 내 클라우드에 백업
  - Android 사진 Backblaze B2 백업
  - Android 사진 Synology NAS 백업
  - Android 사진 OneDrive 백업
  - Docker 없는 셀프 호스팅 사진 백업
  - Android 자동 사진 백업 앱
  - RcloneView Mobile Media Backup
  - 사진 백업 무결성 확인
  - RcloneView Photo Backup
tags:
  - RcloneView
  - mobile
  - android
  - backup
  - backblaze-b2
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 서버 없는 Google Photos 대안: Android 사진을 내 클라우드에 백업하기 — Backblaze B2, OneDrive 또는 내 NAS

:::tip[빠른 답변]

- RcloneView Mobile을 설치하고 Backblaze B2, OneDrive 또는 NAS를 추가한 뒤 **Media Backup**(PLUS)을 켜세요. 휴대폰의 새 사진·동영상과 기존 사진·동영상이 선택한 폴더로 업로드됩니다. 호스팅할 것도, Docker도, 계정도 필요 없습니다.
- 앱에서 7단계입니다. 클라우드 로그인 정보나 키를 준비하고, 첫 실행은 Wi-Fi에서 하세요.
- 클라우드 추가와 파일 탐색은 무료입니다. Media Backup, Check backup integrity, Free up space는 PLUS입니다(Android: 라이선스 키 또는 RcloneView Desktop에서 QR 가져오기).
- **RcloneView Mobile 받기** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

휴대폰은 Google 저장 공간이 가득 찼다고 계속 알리고, 흔한 탈출구는 Immich 같은 셀프 호스팅 갤러리인데, 이는 직접 설치하고 계속 운영해야 하는 서버가 필요합니다. 여러분이 원하는 것은 더 작은 것입니다. Android 휴대폰의 모든 사진과 동영상을 이미 관리하고 있는 스토리지, 즉 Backblaze B2 버킷이든, 어차피 비용을 내는 OneDrive 요금제든, 벽장 속 Synology NAS든 그곳으로 자동 복사하는 것입니다.

<!-- truncate -->

## 시작하기 전에

- Android 7.0 이상의 Android 휴대폰. 선택 사항인 마지막 단계 Free up space(PLUS)는 Android 11+가 필요합니다.
- 대상 하나와 그 로그인 정보:
  - **Backblaze B2:** Application Key ID와 Application Key([얻는 방법](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)).
  - **OneDrive:** Microsoft 계정. 로그인은 앱 안의 브라우저에서 진행됩니다.
  - **Synology NAS:** SFTP 또는 WebDAV 활성화와 사용자 및 비밀번호([SFTP 설정](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)).
- PLUS 라이선스: Media Backup(PLUS)에는 라이선스가 필요하며, RcloneView Mobile에는 앱 내 체험이 없습니다.
- 휴대폰에 이미 있는 모든 것을 업로드하는 첫 실행을 위해 Wi-Fi와 충전된 휴대폰.

이 방법이 하지 않는 일: 휴대폰에 저장된 사진과 동영상을 백업합니다. Google Photos에만 있는 사진은 건드리지 않으며, 서드파티 앱은 Google API로 그것을 꺼낼 수 없습니다. 2025년 3월 31일부터 Google Photos Library API는 연결한 앱이 직접 업로드한 미디어만 관리합니다(2026년 12월 기준, [Google 공지](https://developers.google.com/photos/support/updates)). 그런 사진을 내보내려면 Google Takeout을 쓰세요([Takeout + RcloneView 가이드](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)). 이 가이드는 Google Photos 리모트를 연결하지 않습니다.

## 설정하기

### 1단계 — 앱 설치 및 PLUS 활성화

1. Google Play에서 **RcloneView: Photo Backup**을 설치합니다.
2. PLUS를 활성화합니다. Android에서는 앱 안에서 구매할 수 없습니다. **Register license**(이메일과 16자리 키)를 쓰거나, RcloneView Desktop에 이미 PLUS 라이선스가 있다면 **Import QR from desktop**을 쓰세요.

이제 **Settings**에서 라이선스 상태가 보여야 합니다.

### 2단계 — 클라우드 추가

1. 온보딩 화면에서 **Add manually**를 선택합니다(리모트가 이미 RcloneView Desktop에 있다면 **Import**).
2. "Add a cloud"의 검색 상자에 공급자를 입력합니다. 예: "B2", "OneDrive", "SFTP".
3. 양식을 채웁니다. B2는 키 쌍을 묻고, OneDrive는 로그인 페이지를 열며, SFTP나 WebDAV는 NAS 주소, 사용자, 비밀번호를 묻습니다.

이제 **Home** 탭의 "My clouds" 아래에 클라우드가 보여야 합니다. 한 번 열어 폴더를 탐색해 로그인이 작동하는지 확인하세요. 자격 증명은 Android Keystore에 보관됩니다.

### 3단계 — Media Backup 열기 및 사진 접근 허용

1. **Media Backup** 탭을 누릅니다.
2. 소개를 따라가고 Android가 물으면 사진과 동영상 접근을 허용합니다.

이제 설정이 "Where do we back up?"에서 시작되는 것이 보여야 합니다. Media Backup은 위치 정보가 그대로 있는 원본을 읽습니다.

### 4단계 — 백업할 위치 선택

1. "Where do we back up?"에서 2단계의 클라우드를 고릅니다.
2. 백업 폴더를 정하고(예: `media-backup`) 경로 미리보기를 확인합니다.

이제 선택한 클라우드가 강조되고 그 아래에 전체 대상 경로가 보여야 합니다.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile Media Backup: Where do we back up? 화면, Home NAS WebDAV가 선택되어 있고 SFTP Server, S3 Archive, Encrypted NAS가 나열되며 백업 폴더 media-backup과 경로 미리보기가 표시됨" class="img-phone img-center" />

휴대폰 한 대는 대상 한 곳에 백업합니다. 두 번째 사본을 원한다면 여기서는 클라우드 한 곳에 백업하고, 그곳에서 다시 복사하세요. 예를 들어 앱의 **Sync** 탭에서 클라우드 간 Sync 작업(PLUS)을 쓸 수 있습니다.

### 5단계 — 폴더 구조 선택

1. "Folder layout"에서 **Year / Month folders**(기본값), **Year / Month / Day folders** 또는 **Flat folder**를 선택합니다.

이제 요약에 선택한 구조가 보여야 합니다. Year / Month는 몇 년 뒤에도 NAS나 B2 버킷을 쉽게 둘러볼 수 있게 해 줍니다.

### 6단계 — 백업 규칙 설정

1. "Backup rules"에서 모바일 데이터가 무제한이 아니라면 **Only on Wi-Fi**를 켜 둡니다(기본값).
2. **Minimum battery**는 30%로 두거나 더 높입니다.
3. 포함할 항목을 고릅니다. **Photos**와 **Videos**는 켜져 있고, 스크린샷은 기본적으로 꺼져 있습니다.

이제 마지막 단계 전에 규칙 요약이 보여야 합니다.

### 7단계 — 백업 시작

1. **Start backup**을 누릅니다.
2. "Looking through your media"가 라이브러리를 살펴보는 동안 기다리면 업로드가 시작됩니다.

이제 완료 항목, 대기 0, 오류 0으로 끝나는 진행 카운트가 보여야 합니다.

<img src="/support/images/en/captures/ios/media-backup-done-ios-dark-01.png" alt="RcloneView Mobile Media Backup 완료: DONE 48/48 items, Done 48, Pending 0, Errors 0과 백업 규칙, Check backup integrity 카드" class="img-phone img-center" />

파일은 원본 형식 그대로 업로드됩니다. HEIC는 HEIC로 남고, RAW+JPG 쌍은 둘 다 보관됩니다. 앱은 클라우드 파일을 절대 삭제하지 않습니다.

## Android에서 계속 실행되게 하기

Android는 Media Backup을 포그라운드 서비스로 실행하므로 앱을 닫아도 계속 작동합니다. 그래도 제조사의 배터리 절약 기능이 멈출 수 있습니다. 앱의 배터리 설정을 열고 배터리 사용량을 앱이 직접 권하는 설정인 **Unrestricted**로 바꾸세요. 하루 동안 업로드가 멈추면 앱이 "Backup hasn't progressed for a day"로 알려 줍니다.

## 제대로 되었는지 확인하기

1. **Media Backup** 탭에서 휴대폰의 미디어와 클라우드 사본을 비교하는 "Check backup integrity"(PLUS)를 찾아 **Run check now**를 누릅니다.
2. 결과를 기다립니다.

이제 개수와 함께 "All items verified"가 보여야 합니다. 결과가 "Missing files detected"라면 점검이 누락된 항목을 대신 다시 업로드합니다. **Monthly auto check**를 켜면 이 점검이 자동으로 실행됩니다.

<img src="/support/images/en/captures/ios/backup-integrity-check-ios-dark-01.png" alt="Check backup integrity 후의 RcloneView Mobile: 아래쪽 스낵바에 All items verified (48)가 표시됨" class="img-phone img-center" />

**Home** 탭에서 클라우드를 열고 `Year/Month` 폴더를 둘러보며 파일을 확인할 수도 있습니다.

**RcloneView Mobile 받기** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone과 Android

| | Android | iPhone |
|---|---|---|
| 백그라운드 백업 | 포그라운드 서비스, 배터리 사용량을 "Unrestricted"로 설정 | iOS가 앱 실행 시점을 정하므로 대부분의 업로드는 앱이 열려 있을 때 진행됨 |
| Free up space | Android 11+ | 사용 가능 |
| PLUS 얻기 | 라이선스 키 또는 데스크톱에서 QR 가져오기 | 앱 내 구매, 라이선스 키 또는 QR 가져오기 |

## 더 나아가기: 휴대폰 공간 확보

백업이 확인되면 **Free up space**가 클라우드 사본과 일치하는 항목만 휴대폰에서 제거합니다("Only items that match their cloud copy are removed"). **Start check**를 누르고 목록을 검토한 다음 `Remove {count} ({size})`를 누르세요. 각 항목은 먼저 클라우드와 다시 대조되며, Android에서 제거된 사진은 시스템 휴지통과 앱의 **Trash**에 30일 동안 남습니다. 클라우드 사본은 절대 건드리지 않습니다. Google Photos가 대상이면 사용할 수 없습니다.

## 실패할 때

| 증상 | 원인 | 해결 |
|---|---|---|
| 화면이 꺼지면 백업이 멈춤 | 배터리 절약 기능이 앱을 제한함 | 배터리 사용량을 **Unrestricted**로 설정 |
| "Backup hasn't progressed for a day" | Wi-Fi 없음 또는 배터리가 최소값 미만 | Wi-Fi에 연결하고 충전하거나 **Backup rules** 조정 |
| 항목에 실패 이유가 표시됨 | 로그인 만료 또는 대상에 연결할 수 없음 | **Retry**를 누르고, 로그인이 만료되었다면 클라우드를 다시 인증 |
| "Media backup is a PLUS feature" | 이 휴대폰에 PLUS 라이선스가 없음 | **Register license** 또는 RcloneView Desktop에서 QR 가져오기 |
| "Missing files detected" | 일부 업로드가 클라우드에 도달하지 못함 | 무결성 점검이 다시 업로드하게 한 뒤 다시 실행 |

## 자주 묻는 질문

**서버가 필요한가요?** 아니요. Immich는 서버가 필요하지만, RcloneView Mobile은 68개 클라우드와 함께 작동하며 중간 서버나 계정 없이 클라우드나 NAS와 직접 통신합니다.

**이미 Google Photos에 있는 것도 옮겨 주나요?** 아니요. 휴대폰에 있는 새 미디어와 기존 미디어를 백업합니다. Google Photos에만 있는 사진은 Google Takeout을 쓰세요.

**일부 사진을 건너뛸 수 있나요?** 네. 항목에 **Exclude from backup**을 표시하면 "Excluded" 필터 아래에 나타납니다.

## 무료 기능과 PLUS가 필요한 기능

- 클라우드 추가, 데스크톱에서 QR 가져오기, 탐색과 전송: 무료.
- Media Backup: PLUS.
- Check backup integrity: PLUS(Media Backup의 일부).
- Free up space: PLUS(Android에서는 Android 11+).

iPhone: 앱 내 구매로 PLUS를 구입합니다. Android: 라이선스 키 또는 RcloneView Desktop에서 QR 가져오기로 활성화합니다. [가격](https://rcloneview.com/src/pricing.html)을 확인하세요.

## 다음 단계

이미 컴퓨터에서 RcloneView를 쓰고 있나요? 휴대폰에서 키를 입력하는 대신 QR 하나(**Send to Mobile**)로 RcloneView Desktop의 모든 리모트를 가져올 수 있고, PLUS 라이선스 하나로 두 앱을 모두 쓸 수 있습니다. 스트리밍과 동기화까지 포함한 개요는 [RcloneView Mobile: 휴대폰을 백업, 스트리밍, 동기화하기](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)를 읽어 보세요.

**RcloneView Mobile 받기** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

---

**관련 가이드:**

- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [RcloneView Mobile: 내 클라우드로 휴대폰을 백업, 스트리밍, 동기화하기](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Google Photos를 외장 드라이브나 NAS에 백업하는 방법 — Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)
- [Synology → 클라우드를 쉽게: RcloneView로 오프사이트 백업과 동기화](https://rcloneview.com/support/blog/synology-to-cloud-backup-with-rcloneview)

<CloudSupportGrid />
