---
slug: upload-phone-files-to-nas-or-s3-manually-free-rcloneview
title: "휴대폰의 사진과 파일을 NAS 또는 S3 버킷에 업로드하기(무료) — RcloneView Mobile 단계별 안내"
authors:
  - steve
description: "RcloneView Mobile로 휴대폰의 사진과 파일을 NAS나 S3 버킷에 무료로 업로드하세요. 스토리지를 추가하고, 파일을 고르고, Transfers에서 확인합니다."
keywords:
  - 휴대폰의 사진과 파일을 NAS 또는 S3 버킷에 업로드(무료)
  - 휴대폰 사진을 NAS에 업로드
  - iPhone 파일을 S3 버킷에 업로드
  - S3 버킷 업로드 Android 앱
  - WebDAV로 Synology NAS에 휴대폰 사진 업로드
  - 휴대폰에서 Wasabi로 사진 업로드
  - 무료 S3 업로드 앱 iPhone Android
  - RcloneView Mobile 업로드
  - 휴대폰에서 NAS로 파일 전송 앱
tags:
  - RcloneView
  - mobile
  - nas
  - s3
  - photography
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 휴대폰의 사진과 파일을 NAS 또는 S3 버킷에 업로드하기(무료) — RcloneView Mobile 단계별 안내

:::tip[빠른 답변]

- NAS(WebDAV, SFTP 또는 SMB)나 S3 버킷(Amazon S3, Wasabi 및 기타 S3 호환 스토리지)을 RcloneView Mobile에 추가하고, 대상 폴더를 연 뒤 업로드를 탭해 **Photos & videos**, **Take photo** 또는 **Files**를 고르세요.
- 다섯 단계입니다. NAS 주소·사용자·비밀번호, 또는 버킷의 액세스 키·시크릿 키·엔드포인트를 준비하세요. 계정도, 중간 서버도 없습니다.
- 수동 업로드와 **Retry**가 있는 **Transfers** 탭은 Free입니다. 카메라 롤 전체의 자동 백업은 Media Backup(PLUS)입니다.

:::

현장에서 촬영하고 휴대폰에서 고른 컷들이 있습니다. 사진 몇 장, 클립 몇 개, 카메라에서 Files 앱으로 옮겨 온 RAW 파일일 수도 있습니다. 그 원본을 집의 NAS와 외부의 S3 버킷, 직접 관리하는 두 곳에 두고 싶고, 옮기기만 하려고 구독 앱을 쓰고 싶지는 않습니다.

<!-- truncate -->

## 시작하기 전에

- iOS 15.0 이상의 iPhone, 또는 Android 7.0 이상의 Android 휴대폰.
- **NAS용:** 휴대폰에서 접근할 수 있는 파일 서비스와, 공유 폴더에 쓰기 권한이 있는 사용자. Synology라면 [WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server) 패키지, SFTP 또는 SMB를 쓸 수 있습니다.
- **버킷용:** 버킷에 쓸 수 있는 액세스 키 ID와 시크릿 액세스 키, 그리고 버킷의 리전과 엔드포인트.
- 첫 설정에 약 5분. 그 뒤로는 업로드마다 탭 세 번입니다.

## 설정하기

### 1단계 — RcloneView Mobile 설치

1. Google Play 또는 App Store에서 **RcloneView: Photo Backup**을 설치합니다.
2. 앱을 엽니다. 가입 절차는 없습니다. 온보딩 화면에 **Import**, **Add manually**, **Maybe later**가 나옵니다.

이제 온보딩 화면 "Your desktop, in your hand."가 보여야 합니다.

이미 RcloneView Desktop에 NAS와 버킷이 등록되어 있나요? **Import**를 탭한 다음, 컴퓨터의 **Remote** 탭에서 **Send to Mobile**을 클릭하고 QR을 스캔한 뒤 6자리 PIN을 입력하세요. QR은 60초 후 만료됩니다. 두 리모트가 한 번에 들어오며, 4단계로 건너뛰면 됩니다.

### 2단계 — NAS 추가

1. **Add manually**를 탭합니다. **Add a cloud** 선택기는 앱이 지원하는 68개 클라우드를 다루며 "Frequently used", "Object Storage", "File Servers", "Cloud Drives", "Wrappers" 그룹으로 열립니다.
2. "File Servers"에서 NAS가 제공하는 프로토콜을 탭합니다. 여기서는 WebDAV를 사용합니다.
3. 양식을 채웁니다.
   - **Remote name:** `My NAS`
   - **Url:** `https://`와 WebDAV Server 패키지에서 설정한 포트를 포함한 NAS 주소, `https://nas.example.com:port` 형식
   - **User**와 **Pass:** 공유 폴더에 쓸 수 있는 NAS 사용자
4. **Save and verify**를 탭합니다.

<img src="/support/images/en/captures/ios/add-cloud-webdav-form-ios-dark-01.png" alt="RcloneView Mobile의 Add WebDAV 양식: Remote name My NAS, Url https://nas.example.com/webdav, User demo, 빈 Pass 칸, Advanced settings와 Save and verify 버튼" class="img-phone img-center" />

이제 **Home** 탭의 "My clouds" 아래에 `My NAS`가 보여야 합니다. 비밀번호는 iOS Keychain 또는 Android Keystore에 저장되며, 앱은 휴대폰에 rclone.conf 파일을 두지 않습니다.

SFTP의 경우 양식은 rclone의 `host`, `user`, `pass`를 묻고, SMB의 경우 공유 이름이 경로의 첫 번째 폴더입니다([rclone SFTP](https://rclone.org/sftp/), [rclone SMB](https://rclone.org/smb/)).

### 3단계 — S3 버킷 추가

1. **Add a cloud** 선택기를 다시 열고 검색 상자에 `S3`를 입력하거나, "Object Storage" 아래를 찾아봅니다.
2. 사용하는 프로바이더의 카드를 탭합니다. 예: Amazon S3 또는 Wasabi.
3. 양식에 나오는 필드를 채웁니다. 이 필드들은 rclone의 S3 옵션입니다([rclone S3](https://rclone.org/s3/)): `access_key_id`, `secret_access_key`, `region`, 그리고 Wasabi라면 버킷 리전의 `endpoint`. 2026년 12월 기준 Wasabi의 [서비스 URL 목록](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions)은 US East 1에 `s3.wasabisys.com`을 제시합니다.
4. 이름을 붙이고(예: `Offsite Bucket`) 저장합니다.

이제 **Home** 탭에서 `My NAS` 옆에 `Offsite Bucket`이 보여야 합니다. 열면 버킷들이 최상위 폴더로 나타납니다.

### 4단계 — 대상 폴더 열기

1. **Home**에서 `My NAS`를 탭하고 이번 촬영용 폴더로 이동합니다. 예: `Photos/2026 Summer`.
2. 아직 없다면 **New folder**를 사용합니다.

<img src="/support/images/en/captures/ios/file-browser-photos-list-ios-dark-01.png" alt="RcloneView Mobile 파일 브라우저의 Home NAS WebDAV, Photos, 2026 Summer 폴더에 IMG_2041부터 IMG_2049까지의 jpg 파일이 크기와 날짜, 업로드 버튼과 함께 표시됨" class="img-phone img-center" />

이제 폴더 내용이 크기와 날짜와 함께 보여야 합니다. 스크린샷은 Home NAS WebDAV라는 데모 리모트를 사용합니다.

### 5단계 — 파일 업로드

1. 업로드 버튼을 탭합니다. 대상 폴더와 세 가지 소스가 있는 시트가 나타납니다.
2. 소스를 고릅니다.
   - **Photos & videos** — 사진 보관함에서 사진과 클립을 고릅니다.
   - **Take photo** — 지금 촬영해서 이 폴더로 바로 업로드합니다.
   - **Files** — Files 앱(iPhone)이나 파일 선택기(Android)에서 문서나 RAW 파일을 고릅니다.

<img src="/support/images/en/captures/ios/upload-source-sheet-ios-dark-01.png" alt="대상이 Home NAS WebDAV, Documents인 RcloneView Mobile 업로드 시트와 Photos and videos, Take photo, Files 옵션" class="img-phone img-center" />

3. 파일을 선택하고 확인합니다.

이제 **Transfers** 탭에서 업로드가 "Preparing"과 "In progress"에, 이어서 "Recently completed"에 보여야 합니다. 폴더에 같은 이름이 이미 있으면 **Add numbers and continue**로 두 파일을 모두 유지합니다.

### 두 번째 사본 만들기

`Offsite Bucket`으로 4단계와 5단계를 반복합니다. 휴대폰에서 한 번 더 업로드하세요. 파일 브라우저의 **Move**와 **Copy**는 한 클라우드 안에서만 작동하므로 NAS 폴더를 버킷으로 복사할 수 없습니다.

**RcloneView Mobile 받기** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## 제대로 되었는지 확인

1. `My NAS`와 촬영 폴더를 엽니다. 모든 파일이 크기와 날짜와 함께 나열되어야 합니다.
2. **Transfers** 탭을 엽니다. "Failed" 아래에 아무것도 남아 있지 않아야 합니다. **Transfer history**는 앱을 닫은 뒤에도 기록을 보관합니다.
3. 편집자와 공유할 파일은 탭한 뒤 **Get info**와 **Copy path**를 선택합니다.

## iPhone과 Android

| | iPhone | Android |
|---|---|---|
| 업로드 소스 | **Photos & videos**, **Take photo**, **Files** | 동일 |
| 앱의 "My device" | 앱 자체 폴더만: Files > On My iPhone > RcloneView | "All files access"를 허용하면 공유 저장소 전체 |
| **Download** 저장 위치 | Files 앱 > RcloneView | Download/RcloneView |
| PLUS 얻기 | 인앱 구매 | 라이선스 키, 또는 RcloneView Desktop에서 QR 가져오기 |

## 실패할 때

| 증상 | 원인 | 해결 |
|---|---|---|
| NAS에서 **Save and verify**가 실패 | URL, 포트, 사용자 또는 비밀번호가 틀렸거나 WebDAV/SFTP/SMB 서비스가 꺼져 있음 | 같은 주소를 같은 사용자로 컴퓨터에서 열어 보고, 양식을 고친 뒤 다시 확인 |
| 집 밖에서 업로드가 "Failed"로 감 | NAS 주소가 집 네트워크에서만 작동함 | 집 Wi-Fi로 돌아오면 **Retry all**을 탭 |
| 버킷이 비어 있거나 열 때 오류 | `region` 또는 `endpoint`가 틀렸거나 키에 쓰기 권한이 없음 | 프로바이더의 리전 목록에서 엔드포인트를 복사하고 키 권한을 확인 |
| "Re-authenticate"가 나타남 | 클라우드 로그인이 만료됨 | 탭해서 다시 로그인하세요. 리모트 설정은 유지됩니다 |
| "Media backup is a PLUS feature" | Free에서 **Media Backup**(PLUS) 탭을 열었음 | 파일 브라우저의 수동 업로드는 계속 Free입니다. Media Backup(PLUS)에는 PLUS 라이선스가 필요합니다 |

## 더 나아가기

수동 업로드는 엄선한 촬영분에 적합합니다. 새 사진과 동영상이 모두 저절로 휴대폰을 떠나게 하려면 **Media Backup**(PLUS)을 쓰세요. 카메라 롤의 새 항목과 기존 항목을 선택한 한 폴더로 복사하고, 클라우드 파일은 절대 삭제하지 않으며, RAW+JPG 쌍은 두 파일 모두 백업합니다. 그다음 **Sync** 탭의 Sync 작업(PLUS)으로 그 폴더를 NAS에서 버킷으로, 클라우드 간에 복사할 수 있습니다.

## 무료 기능과 PLUS가 필요한 기능

- NAS 또는 S3 버킷 추가, RcloneView Desktop에서 QR 가져오기: Free.
- 한 클라우드 안에서 탐색, 업로드, 다운로드, **New folder**, 이름 바꾸기, 이동, 복사: Free.
- **Transfers** 탭, **Retry**, **Transfer history**: Free.
- Media Backup과 Sync 작업: PLUS.

iPhone: 인앱 구매로 PLUS를 구입합니다. Android: 라이선스 키, 또는 RcloneView Desktop에서 QR 가져오기로 활성화합니다. [가격](https://rcloneview.com/src/pricing.html)을 참고하세요.

## 다음 단계

촬영분이 NAS와 버킷에 모두 올라갔다면, [RcloneView Mobile: 내 클라우드로 휴대폰 백업, 스트리밍, 동기화](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)에서 같은 두 리모트로 앱이 할 수 있는 다른 일을 확인하세요. 이미 RcloneView Desktop을 쓰고 있나요? QR 하나로 모든 리모트를 휴대폰에 가져올 수 있고, PLUS 라이선스 하나로 두 앱을 모두 쓸 수 있습니다.

**RcloneView Mobile 받기** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**출처:** [rclone S3](https://rclone.org/s3/) · [rclone SFTP](https://rclone.org/sftp/) · [rclone SMB](https://rclone.org/smb/) · [Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server) · [Wasabi 서비스 URL](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions)

---

**관련 가이드:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [AWS S3 및 S3 호환 스토리지](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3)
- [Android 사진을 Synology NAS에 자동 백업하기](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)
- [RcloneView Mobile: 내 클라우드로 휴대폰 백업, 스트리밍, 동기화](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [집에서 하는 3-2-1 백업: NAS와 클라우드 하나](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
