---
slug: android-auto-sync-phone-folder-to-cloud-schedule-rcloneview
title: "Android 폴더를 일정에 맞춰 클라우드에 자동으로 동기화하기 — OneDrive, Google Drive 또는 내 NAS"
authors:
  - steve
description: "Android 폴더를 일정에 맞춰 클라우드에 자동으로 동기화하세요. RcloneView Mobile에서 OneDrive, Google Drive 또는 NAS로 보내는 매일·매주 작업을 설정하는 방법입니다."
keywords:
  - Android 폴더를 일정에 맞춰 클라우드에 자동으로 동기화하기
  - Android 폴더 클라우드 동기화
  - Android 폴더 OneDrive 자동 동기화
  - Android 폴더 Google Drive 자동 동기화
  - 휴대폰 폴더 Synology NAS 동기화
  - Android 폴더 예약 동기화
  - Android 폴더 매일 자동 백업
  - Android에서 rclone 동기화
  - Android 알람 및 리마인더 권한
  - RcloneView Mobile Sync 작업
tags:
  - RcloneView
  - android
  - mobile
  - cloud-sync
  - automation
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Android 폴더를 일정에 맞춰 클라우드에 자동으로 동기화하기 — OneDrive, Google Drive 또는 내 NAS

:::tip[빠른 답변]

- RcloneView Mobile에서 **My device**의 폴더를 클라우드로 보내는 Sync 작업(PLUS)을 만들고, **When to run?** 항목을 **Run automatically**(PLUS)로 설정한 뒤 매일 또는 매주 원하는 시각을 고릅니다.
- 여섯 단계입니다. Android에서 세 가지를 허용해야 합니다: "All files access", "Alarms & reminders", 그리고 "Restricted"가 아닌 배터리 사용 설정.
- 클라우드 연결과 수동 업로드는 무료입니다. Sync 작업과 그 일정에는 PLUS가 필요합니다.
- 앱 받기: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile)

:::

음성 녹음, 스캔한 영수증, 앱에서 내보낸 파일이 Android 휴대폰의 한 폴더에 쌓입니다. 사진이 아니라서 갤러리 백업은 이 파일들을 건너뜁니다. 서버를 운영하지 않고, 매번 기억하지 않아도 그 폴더가 매일 밤 내 클라우드로 올라가기를 원합니다.

<!-- truncate -->

## 시작하기 전에

- Android 7.0 이상을 쓰는 Android 휴대폰과 RcloneView Mobile 1.2.0 이상.
- OneDrive 또는 Google Drive 계정, 또는 SMB, SFTP, WebDAV를 제공하는 NAS.
- PLUS 라이선스. RcloneView Desktop 라이선스와 같은 라이선스입니다.
- 폴더 이름. 예: `Recordings` 또는 `Documents/Receipts`.
- 휴대폰이 보통 켜진 채 집에서 충전 중인 시각. 이 글의 예시는 22:00을 씁니다.

카메라 사진에는 Media Backup(PLUS)을 대신 쓰세요. 사진과 동영상용으로 만들어져 폴더 작업이 필요 없습니다: [Android 사진을 OneDrive에 백업하기](https://rcloneview.com/support/blog/back-up-android-photos-to-onedrive-free-up-space-rcloneview).

## 설정하기

### 1단계 — 앱 설치와 PLUS 활성화

1. [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile)에서 **RcloneView: Photo Backup**을 설치합니다. RcloneView Mobile의 스토어 이름입니다.
2. **Settings**를 열고 License Management에서 **Register license**를 탭합니다. 이메일과 16자리 키를 입력합니다.
3. RcloneView Desktop에 이미 PLUS가 있다면 대신 **Import QR from desktop**을 사용하세요. 라이선스와 클라우드 연결이 함께 들어오므로 2단계를 건너뛸 수 있습니다.

이제 **Settings**에 라이선스 상태가 보여야 합니다.

### 2단계 — 클라우드 추가

1. **Home** 탭에서 **+** 버튼을 탭해 **Add a cloud**를 엽니다.
2. 폴더를 보낼 곳을 고릅니다:
   - **OneDrive 또는 Google Drive:** 카드를 탭하고 이름을 정한 뒤, 앱 안에서 열리는 페이지에서 로그인합니다.
   - **NAS:** "File Servers" 아래에서 SMB, SFTP 또는 WebDAV를 탭하고 주소, 사용자, 비밀번호를 입력합니다. 각 항목의 뜻은 [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)와 [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)에서 설명합니다.

이제 "My clouds" 아래에 클라우드가 보여야 합니다. 한 번 탭해서 폴더가 열리는지 확인하세요.

### 3단계 — 앱에 폴더 접근 권한 주기

1. **Home**에서 **My device**를 탭합니다.
2. 앱이 "All files access"를 요청하면 Android 설정 화면으로 이동해 RcloneView에 대해 켭니다.
3. 돌아와서 폴더를 찾습니다.

이제 Documents, Download 같은 폴더를 포함한 휴대폰의 공유 저장공간이 보여야 합니다. 이 권한이 없으면 작업이 휴대폰의 폴더를 읽을 수 없습니다.

## 예약 작업 만들기

### 4단계 — 소스, 대상, 작업 방식 선택

1. **Sync** 탭을 열고 **+** 버튼을 탭합니다. **New Sync job**(PLUS) 화면이 열립니다.
2. **소스 선택:** **My device**를 탭하고 폴더를 엽니다. 예: `Recordings`.
3. **대상 선택:** 클라우드를 탭하고 이 작업용으로 만든 폴더를 엽니다. 예: `Phone/Recordings`.
4. **작업 방식 선택:** **Backup**을 고릅니다.

두 방식은 삭제를 다르게 처리합니다:

| | Backup | Sync |
|---|---|---|
| 휴대폰의 새 파일과 변경된 파일 | 클라우드로 복사 | 클라우드로 복사 |
| 휴대폰에서 삭제한 파일 | 클라우드에 남음 | **클라우드에서 삭제됨** |
| 이럴 때 선택 | 나중에 휴대폰을 비우고 파일은 보관하고 싶을 때 | 클라우드 폴더가 휴대폰과 정확히 같아야 할 때 |

자동 작업은 지켜보는 사람이 없으므로 **Backup**이 더 안전한 선택입니다. 둘 다 소스에서 대상으로 한 방향으로만 진행됩니다. 앱에는 양방향 동기화가 없습니다.

### 5단계 — 일정 설정

1. **When to run?** 화면에서 **Run automatically**(PLUS)를 탭합니다. "Notify me"는 탭해서 실행하는 알림일 뿐입니다.
2. **Daily** 또는 **Weekly**를 고르고 시각을 정합니다.
3. **Continue**를 탭합니다.

<img src="/support/images/en/captures/ios/sync-new-job-schedule-ios-dark-01.png" alt="RcloneView Mobile의 New Sync job 5단계 중 4단계 When to run 화면. Manual only, Notify me, Run automatically 중 Run automatically가 선택되어 있고 Daily와 22:00으로 설정됨" class="img-phone img-center" />

4. **Conditions + name**에서 `Recordings nightly` 같은 작업 이름을 입력합니다.
5. 모바일 데이터를 쓰지 않도록 **Wi-Fi only**를 켜 둡니다. 그 시각에 휴대폰을 충전한다면 **Only when charging**도 켭니다.
6. **Summary**에서 작업 방식, 소스, 대상, 시각을 확인합니다. **Create job**을 탭합니다.

<img src="/support/images/en/captures/ios/sync-new-job-conditions-ios-dark-01.png" alt="RcloneView Mobile 5단계 중 5단계 Conditions + name 화면. 작업 이름, 켜진 Wi-Fi only, 꺼진 Only when charging, 그리고 Backup과 Auto, Daily at 22:00을 보여 주는 요약" class="img-phone img-center" />

이제 **Sync** 탭에 작업이 보여야 합니다. 스크린샷은 iPhone에서 데모 서버를 소스와 대상으로 두고 찍은 것이며, 여러분의 화면에는 **My device**와 내 클라우드가 표시됩니다.

### 6단계 — Android가 제시간에 시작하도록 허용

아래 두 설정에 따라 작업이 스스로 시작될지, 아무 반응이 없을지가 정해집니다.

1. **Alarms & reminders.** RcloneView에 허용하세요. 2026년 12월 기준 Android 문서는 이 스위치의 위치를 [Settings > Apps > Special app access > Alarms & reminders](https://developer.android.com/about/versions/14/changes/schedule-exact-alarms)로 안내합니다. Android 12에서 도입되었고, Android 14부터는 새로 설치한 앱 대부분에서 기본으로 꺼져 있습니다. 허용하지 않으면 자동 실행 대신 **Run**이 있는 알림을 받습니다.
2. **배터리 사용.** 앱의 배터리 설정을 열고 **Restricted**가 아닌지 확인하세요. 2026년 12월 기준 [Android 문서](https://developer.android.com/topic/performance/background-optimization)에 따르면 이 설정은 "앱이 백그라운드에서 실행되는 것을 완전히 막습니다".

메뉴 이름은 휴대폰 제조사마다 다릅니다. 화면을 찾을 수 없으면 휴대폰 설정에서 이름으로 검색하세요.

## 제대로 되었는지 확인하기

22:00까지 기다렸다가 확인할 필요는 없습니다.

1. **Sync** 탭에서 작업을 열고 **Preview changes**를 사용합니다. ADD, UPDATE, DELETE 탭에 일어날 일이 나열됩니다. **Backup**이라면 DELETE는 비어 있어야 합니다.
2. 지금 작업을 실행합니다. 앱에서 나가도 작업은 계속됩니다.
3. **Home**에서 대상 폴더를 열고 파일이 있는지 봅니다.
4. 다음 날 아침 **Run history**를 엽니다. 밤에 실행된 기록이 Success 아래에 있어야 하고, 결과 알림도 와 있어야 합니다.

<img src="/support/images/en/captures/ios/sync-jobs-list-ios-dark-01.png" alt="RcloneView Mobile의 Sync 탭. Next auto run이 22:00이고 작업 두 개 중 하나는 Backup에 Auto, Daily at 22:00, 다른 하나는 Sync에 Manual로 표시됨" class="img-phone img-center" />

**Sync** 탭 맨 위의 "Next auto run" 카드는 다음에 시작할 작업과 시각을 보여 줍니다.

**RcloneView Mobile 받기** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## 제한을 고려해 계획하기

- **놓친 실행은 보충되지 않습니다.** 22:00에 휴대폰이 꺼져 있었다면 작업은 다음 예약 시각까지 기다립니다. 기다릴 수 없으면 직접 실행하세요.
- **하루 6시간.** 2026년 12월 기준 [Android 15 이상](https://developer.android.com/develop/background-work/services/fgs/timeout)은 이런 백그라운드 전송을 24시간 중 6시간까지 허용합니다. 그 뒤 앱은 "Stopped at the system's daily limit (6 hours)"라고 알립니다. 아주 큰 첫 복사는 직접 실행하고, 필요하면 며칠 저녁에 나눠 하세요. 이미 도착했고 바뀌지 않은 파일은 다음에 건너뜁니다.
- **폴더 전체가 전송됩니다.** 휴대폰 앱에는 필터가 없으므로, 원하는 파일만 들어 있는 폴더를 작업에 지정하세요.

## 실패할 때

| 증상 | 원인 | 해결 |
|---|---|---|
| **Run**이 있는 알림만 뜨고 아무것도 실행되지 않음 | "Alarms & reminders"가 허용되지 않음 | 켜기(6단계) |
| 예약 시각에 아무 일도 일어나지 않음 | 배터리 사용이 "Restricted"이거나 휴대폰이 꺼져 있었음 | 배터리 설정을 바꾸고 작업을 한 번 직접 실행 |
| 소스 폴더를 읽을 수 없음 | "All files access"가 꺼져 있음 | 켜고(3단계) 다시 실행 |
| "Stopped at the system's daily limit (6 hours)" | 하루에 옮기기에는 데이터가 너무 많음 | 다음 날 다시 실행하거나 폴더를 두 작업으로 나누기 |
| 집 밖에서 NAS 작업이 실패함 | NAS 주소가 집 네트워크에서만 작동함 | 집에 있는 시각으로 정하기 |
| 클라우드에 "Re-authenticate"가 표시됨 | 로그인이 만료됨 | 탭해서 다시 로그인 |

## 자주 묻는 질문

**iPhone에서도 똑같이 작동하나요?** 아니요. iPhone에서는 자동 작업의 실행 시점을 iOS가 정하므로 정확한 시각이 없고, 한 시간 안에 실행하지 못하면 탭해서 실행하는 알림을 받습니다. iPhone의 "My device"는 앱 자체 폴더뿐입니다.

**한 작업으로 폴더를 두 클라우드에 보낼 수 있나요?** 같은 소스로 클라우드마다 하나씩 작업 두 개를 만들고 시각을 다르게 정하세요.

**파일이 여러분의 서버를 거치나요?** 아니요. 68개 클라우드 중 무엇을 쓰든 앱은 내 클라우드나 NAS와 직접 통신하며, RcloneView 계정도 없습니다.

## 무료 기능과 PLUS가 필요한 기능

- 직접 또는 RcloneView Desktop의 QR로 클라우드 추가: 무료.
- **My device**와 클라우드 탐색, 수동 업로드: 무료.
- **Transfers** 탭과 **Retry**: 무료.
- Sync 작업, **Preview changes**, **Run automatically**: PLUS.
- Media Backup: PLUS.

Android에서는 라이선스 키 또는 RcloneView Desktop에서 QR 가져오기로 PLUS를 활성화합니다. iPhone에서는 인앱 구매입니다. [요금 안내](https://rcloneview.com/src/pricing.html)를 참고하세요.

## 다음 단계

이제 폴더 하나가 매일 밤 휴대폰에서 클라우드로 올라갑니다. 사진도 [Android 사진을 Synology NAS에 자동 백업하기](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)로 똑같이 해 보세요. RcloneView Desktop도 쓴다면 QR 하나로 모든 리모트를 휴대폰으로 가져올 수 있고, PLUS 라이선스 하나로 두 앱을 모두 씁니다.

**RcloneView Mobile 받기** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**출처:** [Android: 정확한 알람 예약은 기본적으로 거부됨](https://developer.android.com/about/versions/14/changes/schedule-exact-alarms) · [Android: 백그라운드 최적화](https://developer.android.com/topic/performance/background-optimization) · [Android: 포그라운드 서비스 시간 제한](https://developer.android.com/develop/background-work/services/fgs/timeout)

---

**관련 가이드:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [RcloneView로 간편하게 연결하는 Synology NAS](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [Android 사진을 Synology NAS에 자동 백업하기(Synology Photos 불필요)](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)
- [휴대폰의 사진과 파일을 NAS 또는 S3 버킷에 업로드하기(무료)](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [Copy, Sync, Move 비교: 파일을 삭제하는 것은? (클라우드 백업 기초)](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)

<CloudSupportGrid />
