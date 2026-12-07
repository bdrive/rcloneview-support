---
slug: back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview
title: "Android 사진을 Synology NAS에 자동 백업하기 (Synology Photos 없이) — SMB, SFTP 또는 WebDAV로"
authors:
  - casey
description: "RcloneView Mobile로 SMB, SFTP 또는 WebDAV를 통해 Android 사진을 Synology NAS에 자동 백업하세요. Synology Photos 없이 공유 폴더와 앱만 있으면 됩니다."
keywords:
  - Android 사진을 Synology NAS에 자동 백업 (Synology Photos 불필요)
  - Android 사진 Synology NAS 백업
  - Synology Photos 없이 Android 사진 백업
  - SMB로 Android 사진 백업
  - SFTP로 Android 사진 백업
  - WebDAV로 Android 사진 백업
  - Synology NAS 사진 백업 Android 앱
  - RcloneView Mobile Media Backup NAS
  - 휴대폰을 집 NAS에 자동 백업
tags:
  - RcloneView
  - mobile
  - android
  - synology
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Android 사진을 Synology NAS에 자동 백업하기 (Synology Photos 없이) — SMB, SFTP 또는 WebDAV로

:::tip[빠른 답변]

- RcloneView Mobile은 SMB, SFTP 또는 WebDAV로 Synology의 공유 폴더에 바로 연결하고, **Media Backup**(PLUS)이 새 사진과 기존 사진·동영상을 백그라운드에서 그곳으로 복사합니다. NAS에는 파일 서비스 외에 아무것도 설치하지 않습니다.
- 여섯 단계: DSM에서 사용자와 폴더 준비, PLUS 활성화, NAS 추가, 그리고 폴더·레이아웃·규칙 선택. NAS 주소, 사용자, 비밀번호를 준비하세요.
- NAS 추가와 탐색은 무료입니다. Media Backup은 PLUS이며, Android에서는 라이선스 키 또는 RcloneView Desktop에서 QR 가져오기로 활성화합니다.

:::

Synology에는 이미 가족 문서와 예전 노트북 백업이 있고, 사진 관리 패키지를 설치하지 않고 휴대폰의 카메라 롤도 그곳에 두고 싶습니다. 휴대폰이 집 Wi-Fi에 연결되어 있는 동안 Android 휴대폰의 모든 새 사진과 동영상이 알아서 NAS 폴더로 복사되어야 합니다.

<!-- truncate -->

## 시작하기 전에

- Android 7.0 이상의 Android 휴대폰.
- 홈 네트워크에 있는 Synology NAS와 그 로컬 주소(예: `192.168.1.20`) 또는 호스트 이름.
- 하나의 공유 폴더에 쓸 수 있는 DSM 사용자. 전용 사용자와 `phone-backup` 같은 폴더를 두면 백업이 다른 데이터와 분리됩니다.
- DSM에서 켠 파일 서비스 하나: SMB, SFTP 또는 WebDAV(아래 표 참고).
- PLUS 라이선스: Media Backup(PLUS)에는 라이선스가 필요하며, 앱에는 인앱 체험판이 없습니다.
- 첫 실행은 카메라 롤 전체를 업로드합니다. 휴대폰을 충전하면서 Wi-Fi에서 시작하세요.

백업은 공유 폴더에 일반 파일을 씁니다. NAS에 Synology Photos나 다른 패키지가 필요하지 않습니다.

## 휴대폰이 NAS에 연결하는 방식 선택

RcloneView Mobile은 68개 클라우드에 포함된 rclone의 프로토콜 백엔드를 통해 NAS에 연결합니다. NAS에서 이미 제공하는 것을 고르세요.

| 프로토콜 | DSM에서 켜기 | 앱 양식이 요구하는 항목 |
|---|---|---|
| SMB | SMB 서비스([Synology: Windows/macOS 파일 서비스](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/file_winmacnfs_winmac)). 컴퓨터에서 이미 NAS 공유 폴더를 열 수 있다면 켜져 있는 것입니다 | `host`, `user`, `pass`. 공유 이름은 경로의 첫 번째 폴더입니다([rclone SMB](https://rclone.org/smb/)) |
| SFTP | SFTP 서비스([Synology: SFTP](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/file_ftp_sftp)) | `host`, `user`, `pass`, 그리고 변경했다면 `port`([rclone SFTP](https://rclone.org/sftp/)) |
| WebDAV | WebDAV Server 패키지([Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server)) | **Url**, **User**, **Pass**([rclone WebDAV](https://rclone.org/webdav/)) |

`192.168.1.20` 같은 로컬 주소는 홈 네트워크에서만 NAS에 연결됩니다. 다른 곳에서 업로드하면 실패하고 **Retry**를 기다리는데, 매일 저녁 집에 돌아오는 휴대폰에는 잘 맞습니다.

## 설정하기

### 1단계 — NAS에서 사용자와 폴더 준비

1. DSM에서 백업용 공유 폴더를 만듭니다. 예: `phone-backup`.
2. DSM 사용자에게 해당 폴더의 읽기/쓰기 권한을 줍니다.
3. 위에서 고른 파일 서비스를 켭니다.

이제 컴퓨터에서 그 사용자의 비밀번호로 `phone-backup`을 열 수 있어야 합니다.

### 2단계 — 앱 설치와 PLUS 활성화

1. Google Play에서 **RcloneView: Photo Backup**을 설치합니다.
2. **Settings**에서 License Management를 열고 **Register license**(이메일과 16자리 키)를 사용합니다. 컴퓨터의 RcloneView Desktop에 이미 PLUS가 있다면 **Import QR from desktop**이 리모트와 함께 라이선스도 가져옵니다.

이제 **Settings**에서 "Using RcloneView for free"가 아니라 라이선스가 보여야 합니다.

### 3단계 — NAS 추가

1. 온보딩 화면에서 **Add manually**를 누르거나, 나중에 **Add a cloud** 선택기를 엽니다.
2. "File Servers" 아래를 보거나 검색창에 `WebDAV`, `SFTP` 또는 `SMB`를 입력합니다.
3. 리모트 이름(예: `My NAS`)을 정하고 표의 항목을 입력합니다. WebDAV의 **Url**은 NAS 주소에 WebDAV Server 포트와 `https://`를 붙인 것입니다.
4. **Save and verify**를 누릅니다.

이제 **Home** 탭의 "My clouds" 아래에 `My NAS`가 보입니다. 열어서 `phone-backup`까지 들어가 사용자가 폴더를 볼 수 있는지 확인하세요.

<img src="/support/images/en/captures/ios/add-cloud-webdav-form-ios-dark-01.png" alt="RcloneView Mobile의 Add WebDAV 양식. 리모트 이름 My NAS, Url https://nas.example.com/webdav, 사용자 demo, 비어 있는 Pass 칸, Advanced settings와 Save and verify 버튼이 보임" class="img-phone img-center" />

스크린샷의 주소는 예시입니다. 비밀번호는 Android Keystore에 저장됩니다.

이미 RcloneView Desktop에 NAS가 있나요? 대신 **Import**를 선택하고 **Send to Mobile** QR을 스캔한 뒤 6자리 PIN을 입력하세요. 주소와 비밀번호를 입력할 필요가 없습니다.

### 4단계 — Media Backup을 NAS 폴더로 지정

1. **Media Backup** 탭을 누르고 소개 화면을 넘긴 뒤 사진과 동영상 접근을 허용합니다.
2. "Where do we back up?"에서 `My NAS`를 선택합니다.
3. 공유 폴더 안의 백업 폴더를 지정합니다. 예: `phone-backup/media-backup`(SMB에서는 공유 이름이 먼저 옵니다).

이제 NAS가 선택되고 미리보기에 전체 대상 경로가 보입니다.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile의 Where do we back up? 화면. Home NAS WebDAV 리모트가 선택되어 있고 SFTP Server, S3 Archive, Encrypted NAS도 표시되며, 백업 폴더 media-backup과 경로 미리보기가 보임" class="img-phone img-center" />

스크린샷에는 Home NAS WebDAV라는 데모 리모트가 사용되었습니다. 여러분의 목록에는 `My NAS`가 보입니다. 휴대폰의 백업 대상은 하나입니다. 여기서 NAS를 고르고, 두 번째 사본이 필요하면 NAS에서 다시 복사하세요(더 나아가기 참고).

### 5단계 — 폴더 레이아웃 선택

1. "Folder layout"에서 **Year / Month folders**를 그대로 둡니다.

이제 요약에 레이아웃이 보이며, NAS에는 `2026/12` 형식의 폴더가 생깁니다.

### 6단계 — 백업 규칙을 정하고 시작

1. "Backup rules"에서 **Only on Wi-Fi**를 켠 상태로, **Minimum battery**는 30%로 둡니다.
2. **Photos**와 **Videos**를 켜 두고, 원하면 스크린샷도 켭니다.
3. **Start backup**을 누릅니다.

이제 앱이 라이브러리를 살펴보는 동안 "Looking through your media"가 보이고, 이어서 업로드 개수가 표시됩니다.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="RcloneView Mobile의 Backup rules 화면. Only on Wi-Fi 켜짐, Minimum battery 30%, Photos와 Videos 켜짐, Screenshots 꺼짐, Start backup 버튼이 보임" class="img-phone img-center" />

파일은 원본 형식 그대로 NAS에 저장됩니다. HEIC는 변환되지 않고, RAW+JPG 쌍은 둘 다 업로드됩니다.

## 백그라운드에서 계속 실행하기

Android에서는 앱을 나간 뒤에도 Media Backup이 포그라운드 서비스로 실행됩니다. 그래도 제조사의 배터리 관리가 이를 멈출 수 있으므로, 앱이 안내하는 대로 앱의 배터리 사용을 **Unrestricted**로 설정하세요. 하루 동안 진행이 없으면 "Backup hasn't progressed for a day" 알림을 받습니다.

## 제대로 되었는지 확인

1. **Home** 탭에서 `My NAS`를 열고 `Year / Month` 폴더로 들어갑니다. 최신 사진이 있어야 합니다.
2. **Media Backup** 탭의 "Check backup integrity"에서 **Run check now**를 누릅니다. 앱이 휴대폰의 미디어와 NAS 사본을 비교합니다.
3. **Monthly auto check**를 켜면 비교가 알아서 반복됩니다.

이제 `All items verified ({count})`가 보여야 합니다. "Missing files detected"는 일부 항목이 도착하지 않았다는 뜻이며, 검사가 이를 다시 업로드합니다.

**RcloneView Mobile 받기** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone과 Android

| | Android | iPhone |
|---|---|---|
| 백그라운드 백업 | 포그라운드 서비스. 배터리 사용을 **Unrestricted**로 설정 | iOS가 앱 실행 시점을 정하므로 대부분의 업로드는 앱이 열려 있을 때 이루어짐 |
| 사진 접근 | 위치 데이터를 포함한 원본을 읽음 | 제한된 접근을 허용했다면 "Only the photos you selected will be backed up" |
| PLUS 받기 | 라이선스 키 또는 RcloneView Desktop에서 QR 가져오기 | 인앱 구매, 라이선스 키 또는 QR 가져오기 |

## 더 나아가기

- **Free up space**(PLUS, Media Backup 안)는 각 사진이 NAS 사본과 일치할 때만 휴대폰에서 삭제합니다. Android 11+가 필요합니다. **Start check**를 누른 다음 `Remove {count} ({size})`를 누르세요. 삭제된 항목은 시스템 휴지통과 앱의 **Trash**에 30일 동안 남아 있습니다.
- **외부 사본:** **Sync** 탭의 Sync 작업(PLUS)으로 NAS의 `phone-backup`을 Backblaze B2 같은 클라우드로 복사할 수 있습니다. 대상에서 아무것도 삭제되지 않도록 작업 유형으로 **Backup**을 고르세요.

## 실패할 때

| 증상 | 원인 | 해결 |
|---|---|---|
| **Save and verify** 실패 | 주소, 포트 또는 비밀번호가 틀렸거나 파일 서비스가 꺼져 있음 | DSM에서 서비스를 확인하고 같은 사용자로 컴퓨터에서 로그인해 보기 |
| 외출 중 업로드 실패 | NAS 주소가 홈 네트워크 주소임 | 집에서 **Retry**를 누르거나, **Only on Wi-Fi**를 켜 두고 따라잡게 두기 |
| 화면이 꺼지면 업로드가 멈춤 | 배터리 관리가 앱을 일시 중지함 | 배터리 사용을 **Unrestricted**로 설정 |
| "Media backup is a PLUS feature" | 휴대폰에 PLUS 라이선스가 없음 | **Register license** 또는 RcloneView Desktop에서 QR 가져오기 |
| 일부 항목에 실패 사유가 표시됨 | 사용자에게 폴더 쓰기 권한이 없음 | DSM 사용자에게 공유 폴더 읽기/쓰기 권한을 준 뒤 **Retry** 누르기 |

## FAQ

**휴대폰에서 사진을 지우면 NAS에서도 사라지나요?** 아니요. Media Backup은 복사만 합니다("We never delete cloud files").

**Live Photos는 보존되나요?** 정지 이미지만 백업됩니다.

## 무료 기능과 PLUS가 필요한 기능

- NAS 추가, 데스크톱에서 QR 가져오기, 파일 탐색: 무료.
- Media Backup과 Check backup integrity: PLUS.
- Free up space: PLUS(Android 11+).
- Sync 탭의 Sync 작업: PLUS.

iPhone: 인앱 구매로 PLUS를 구입합니다. Android: 라이선스 키 또는 RcloneView Desktop에서 QR 가져오기로 활성화합니다. [가격](https://rcloneview.com/src/pricing.html)을 참고하세요.

## 다음 단계

사진이 NAS에 모였다면 집 밖에도 사본을 두세요. [집에서 하는 3-2-1 백업: NAS와 클라우드 하나](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)에서 컴퓨터로 설정할 수 있습니다.

**RcloneView Mobile 받기** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**출처:** [rclone SMB](https://rclone.org/smb/) · [rclone SFTP](https://rclone.org/sftp/) · [rclone WebDAV](https://rclone.org/webdav/) · [Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server)

---

**관련 가이드:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [집에서 하는 3-2-1 백업: NAS와 클라우드 하나, 데스크톱에서 설정](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [RcloneView Mobile: 내 클라우드로 휴대폰을 백업, 스트리밍, 동기화](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Synology → 클라우드를 쉽게: RcloneView로 오프사이트 백업과 동기화](https://rcloneview.com/support/blog/synology-to-cloud-backup-with-rcloneview)

<CloudSupportGrid />
