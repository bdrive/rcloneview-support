---
slug: gopro-subscription-alternative-back-up-clips-from-phone-to-your-cloud-rcloneview
title: "GoPro 구독 대안: 휴대폰에 있는 클립을 내 클라우드에 백업하기 — Google Drive, OneDrive 또는 Backblaze B2"
authors:
  - kai
description: "GoPro 구독 대안: RcloneView Mobile이 휴대폰에 있는 액션캠 클립을 Google Drive, OneDrive 또는 Backblaze B2에 백업하고 확인합니다."
keywords:
  - GoPro 구독 대안 휴대폰에 있는 클립을 내 클라우드에 백업
  - GoPro 구독 대안
  - 휴대폰의 GoPro 클립을 Google Drive에 백업
  - 액션캠 영상을 OneDrive에 백업
  - 휴대폰 영상을 Backblaze B2에 백업
  - 구독 없이 액션 카메라 영상 백업
  - Android iPhone 내 클라우드 자동 영상 백업
  - RcloneView Mobile Media Backup 영상
  - 클라우드에서 휴대폰 영상 백업 확인
tags:
  - RcloneView
  - mobile
  - backup
  - google-drive
  - backblaze-b2
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# GoPro 구독 대안: 휴대폰에 있는 클립을 내 클라우드에 백업하기 — Google Drive, OneDrive 또는 Backblaze B2

:::tip[빠른 답변]

- 카메라 앱에서 클립을 휴대폰 사진 보관함에 저장한 다음, RcloneView Mobile의 **Media Backup**(PLUS)이 새 사진과 영상을 모두 Google Drive, OneDrive 또는 Backblaze B2의 폴더로 복사하게 하세요.
- 휴대폰에서 다섯 단계: PLUS 활성화, 클라우드 추가, 폴더·레이아웃·규칙 선택. **Check backup integrity**(PLUS)로 모든 클립이 도착했는지 확인합니다.
- 클라우드 추가와 탐색은 무료입니다. iPhone: 인앱 구매. Android: 라이선스 키 또는 RcloneView Desktop에서 QR 가져오기. [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

액션캠으로 촬영하고, 카메라 앱으로 잘 나온 클립을 휴대폰으로 옮기는데, 유일한 다른 사본은 해지를 고민 중인 구독 클라우드에 있습니다. 이미 비용을 내고 있거나 직접 관리하는 스토리지에 클립을 두고 싶고, 4K 파일 중간에 끊기는 호텔이나 캠핑장 Wi-Fi에서도 업로드되길 원합니다.

<!-- truncate -->

## 시작하기 전에

- **클립이 휴대폰 사진 보관함에 있어야 합니다.** Media Backup(PLUS)은 iPhone의 사진 앱과 Android의 갤러리를 읽습니다. GoPro Quik 앱(또는 DJI 앱)에서 각 클립을 그곳에 저장하거나 내보내세요. RcloneView는 카메라나 GoPro 클라우드에 연결하지 않으며 그곳에서 가져올 수 없습니다.
- **구독을 해지하나요?** 해지하기 전에 GoPro의 약관을 확인해 그들 클라우드에 저장된 영상이 어떻게 되는지 알아 두세요.
- iOS 15 이상 또는 Android 7.0 이상의 **휴대폰**.
- **클라우드 계정:** Google Drive, OneDrive 또는 **Application Key ID**와 **Application Key**가 있는 Backblaze B2 버킷([Backblaze: 앱 키 만들기](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)).
- **PLUS 라이선스.** Media Backup에 필요하며, 앱에는 인앱 체험이 없습니다.

## 설정하기

### 1단계 — 앱 설치 및 PLUS 활성화

1. Google Play 또는 App Store에서 **RcloneView: Photo Backup**을 설치합니다.
2. iPhone: 앱에서 PLUS를 구매합니다("Plus Yearly" 또는 "Plus Lifetime"). Android: **Settings** › License Management를 열고 **Register license**(이메일과 16자리 키) 또는 **Import QR from desktop**을 사용합니다.

이제 **Settings**에 "Using RcloneView for free" 대신 라이선스가 표시되어야 합니다.

### 2단계 — 클라우드 추가

1. 온보딩 화면에서 **Add manually**를 탭하거나 **Home**에서 **Add a cloud** 선택기를 엽니다.
2. **Google Drive 또는 OneDrive:** 검색창에 이름을 입력하고 선택한 뒤 인앱 브라우저에서 로그인합니다.
3. **Backblaze B2:** `b2`를 검색해 선택하고 Key ID를 `account`에, Application Key를 `key`에 입력합니다([rclone B2](https://rclone.org/b2/)).
4. 리모트 이름을 예를 들어 `ClipsB2`로 정하고 저장합니다.

이제 **Home** 탭의 "My clouds" 아래에 클라우드가 보여야 합니다. 앱은 중간 서버 없이 68개 클라우드에 직접 연결합니다. RcloneView Desktop에서 이미 설정했나요? 대신 **Import**를 탭하고 **Send to Mobile** QR을 스캔한 뒤 6자리 PIN을 입력하세요. 다시 로그인할 필요가 없습니다.

휴대폰의 Google Drive는 rclone의 공유 OAuth 클라이언트로 로그인하므로 그 로그인이 얼마나 오래 안정적으로 유지될지는 약속할 수 없습니다. 신경 쓰지 않아도 되는 아카이브를 원한다면 B2는 키를 사용합니다.

### 3단계 — 대상 폴더 선택

1. **Media Backup** 탭을 열고 소개 화면을 지나 사진과 영상 접근을 허용합니다.
2. "Where do we back up?"에서 클라우드를 선택하고 폴더를 입력합니다. 예: `action-cam`.

이제 클라우드와 폴더가 선택된 것이 보여야 합니다. 휴대폰당 백업 대상은 하나이므로 보관하려는 클라우드를 고르세요.

### 4단계 — 폴더 레이아웃 선택

1. "Folder layout"에서 **Year / Month folders**를 그대로 둡니다.

이제 요약에 레이아웃이 표시되어야 합니다. 7월 여행은 `2026/07`에 저장됩니다.

### 5단계 — 규칙 설정 후 시작

1. "Backup rules"에서 **Only on Wi-Fi**를 켜 둔 채로(기본값) 두면 4K 클립이 모바일 데이터를 쓰지 않습니다.
2. **Minimum battery**는 30%로 둡니다.
3. **Videos**는 켜 둡니다. 클립만 원하면 **Photos**를 끄세요. 스크린샷은 기본적으로 꺼져 있습니다.
4. **Start backup**을 탭합니다.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="RcloneView Mobile의 Backup rules 화면: Only on Wi-Fi 켜짐, Minimum battery 30%, Photos와 Videos 켜짐, Screenshots 꺼짐, Start backup 버튼" class="img-phone img-center" />

이제 앱이 보관함을 검사하는 동안 "Looking through your media"가 표시되고, 이어서 업로드 수가 보여야 합니다. 새 클립과 기존 클립이 원본 형식 그대로 업로드됩니다.

## 여행지 Wi-Fi로 큰 클립 업로드하기

- **업로드 실패:** Media Backup은 실패마다 이유를 쉬운 말로 보여 주고 **Retry**를 제공합니다. 더 나은 Wi-Fi에 연결되면 탭하세요.
- **일시 정지:** Wi-Fi나 충전을 기다리는 중에도 언제든 백업을 일시 정지할 수 있습니다.
- **멈춤:** 하루 동안 진행이 없으면 "Backup hasn't progressed for a day" 알림을 받습니다.
- **Android:** 백업이 백그라운드에서 계속 실행됩니다. 제조사의 배터리 관리자가 중지시키면 앱의 배터리 사용을 **Unrestricted**로 설정하세요.
- **iPhone:** 앱이 백그라운드에서 작동할 시점은 iOS가 결정하므로 대부분의 업로드는 앱이 열려 있을 때 이루어집니다. 여행 중에는 휴대폰을 밤새 충전하는 동안 Wi-Fi에서 앱을 열어 두세요.

<img src="/support/images/en/captures/ios/media-backup-done-ios-dark-01.png" alt="RcloneView Mobile의 Media backup 화면: DONE 48 of 48 items, Year / Month 폴더와 Photos + Videos가 설정된 대상 폴더, Done 48, Pending 0, Errors 0, 백업 규칙, Check backup integrity 카드" class="img-phone img-center" />

스크린샷은 데모 WebDAV 대상을 사용합니다. 실제 화면에는 여러분의 클라우드와 폴더가 표시됩니다. **Done**, **Pending**, **Errors**로 아직 대기 중인 클립이 있는지 한눈에 알 수 있습니다.

**RcloneView Mobile 받기** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## 제대로 됐는지 확인

1. **Home** 탭에서 클라우드를 열고 `action-cam/2026/…`으로 들어가세요. 클립이 있어야 합니다.
2. **Media Backup** 탭에서 **Check backup integrity**(PLUS)를 탭한 다음 **Run check now**를 탭합니다. 앱이 휴대폰의 미디어와 클라우드를 비교합니다.
3. **Monthly auto check**를 켭니다.

<img src="/support/images/en/captures/ios/backup-integrity-check-ios-dark-01.png" alt="무결성 검사 후 All items verified (48) 메시지가 표시된 RcloneView Mobile의 Media backup 화면" class="img-phone img-center" />

이제 "All items verified (N)"가 보여야 합니다. "Missing files detected"는 일부 클립이 도착하지 않았다는 뜻이며, 검사가 그 클립을 다시 업로드합니다.

## iPhone과 Android

| | Android | iPhone |
|---|---|---|
| 백그라운드 백업 | 계속 실행됨. 배터리 사용을 **Unrestricted**로 설정 | 기회가 될 때만 실행. 대부분의 업로드는 앱이 열려 있을 때 |
| 사진 접근 | 위치 데이터가 포함된 원본을 읽음 | 제한된 접근을 허용했다면 "Only the photos you selected will be backed up" |
| PLUS 얻기 | 라이선스 키 또는 RcloneView Desktop에서 QR 가져오기 | 인앱 구매, 라이선스 키 또는 QR 가져오기 |

## 실패할 때

| 증상 | 원인 | 해결 |
|---|---|---|
| 클립이 백업에 나타나지 않음 | 아직 카메라 앱에만 있고 사진 보관함에는 없음 | 휴대폰의 사진 앱이나 갤러리에 저장한 뒤 다음 검사를 기다림 |
| "Media backup is a PLUS feature" | 휴대폰에 PLUS 라이선스가 없음 | PLUS 활성화(1단계) |
| 업로드가 몇 시간째 대기 중 | **Only on Wi-Fi**가 켜져 있는데 휴대폰이 모바일 데이터 사용 중이거나 배터리가 30% 미만 | Wi-Fi에 연결하고 충전. iPhone에서는 앱을 열어 둠 |
| Media Backup에 실패 항목이 있음 | 업로드 중 Wi-Fi가 끊김 | 안정적인 연결에서 **Retry** 탭 |
| Google Drive 업로드가 로그인 메시지와 함께 멈춤 | 로그인이 만료됨 | 리모트에서 **Re-authenticate** 탭 |

## FAQ

**휴대폰에서 클립을 삭제하면 클라우드에서도 삭제되나요?** 아니요. Media Backup은 복사만 합니다: "We never delete cloud files".

**나중에 휴대폰에서 클립을 지울 수 있나요?** 네, Media Backup 안의 **Free up space**(PLUS)로 가능합니다. 클라우드 사본과 일치하는 항목만 제거하며, 30일 동안 휴대폰 휴지통에 남습니다. iCloud 사진이 켜져 있으면 삭제가 iCloud에도 반영됩니다. Android에서는 Android 11+가 필요합니다.

## 무료 기능과 PLUS가 필요한 기능

- Google Drive, OneDrive 또는 B2 추가, 데스크톱에서 QR 가져오기, 탐색과 전송: 무료
- Media Backup: PLUS
- Check backup integrity: PLUS
- Free up space: PLUS(Android에서는 Android 11+)

iPhone: 인앱 구매로 PLUS를 구입합니다. Android: 라이선스 키 또는 RcloneView Desktop에서 QR 가져오기. [가격](https://rcloneview.com/src/pricing.html)을 확인하세요.

## 다음 단계

컴퓨터에서도 편집하나요? RcloneView Desktop은 QR 하나로 모든 리모트를 휴대폰에 보내며, PLUS 라이선스 하나로 두 앱을 모두 사용할 수 있습니다. [RcloneView Mobile: 휴대폰 백업, 스트리밍, 동기화](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)를 참고하세요.

**RcloneView Mobile 받기** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**출처:** [rclone B2](https://rclone.org/b2/) · [Backblaze: 앱 키 만들기](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)

---

**관련 가이드:**

- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [사진을 잃지 않고 iPhone 저장 공간 확보: 클라우드에서 확인된 것만 삭제](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview)
- [Android 사진을 OneDrive에 백업한 뒤 휴대폰 공간을 안전하게 확보](https://rcloneview.com/support/blog/back-up-android-photos-to-onedrive-free-up-space-rcloneview)
- [원본 영상을 다운로드하지 않고 영상 편집자의 Google Drive로 보내기](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)

<CloudSupportGrid />
