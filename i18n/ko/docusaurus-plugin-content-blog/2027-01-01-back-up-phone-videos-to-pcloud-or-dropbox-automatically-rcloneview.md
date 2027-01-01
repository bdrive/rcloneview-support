---
slug: back-up-phone-videos-to-pcloud-or-dropbox-automatically-rcloneview
title: "휴대폰 영상을 Wi-Fi에서만 pCloud 또는 Dropbox에 자동 백업하기 — RcloneView Mobile로"
authors:
  - alex
description: "휴대폰 영상을 Wi-Fi에서만 pCloud 또는 Dropbox에 자동으로 백업하세요. RcloneView Mobile Media Backup을 5단계로 설정하고 모든 클립이 도착했는지 확인합니다."
keywords:
  - 휴대폰 영상을 Wi-Fi에서만 pCloud 또는 Dropbox에 자동 백업
  - 휴대폰 영상을 pCloud에 백업
  - 휴대폰 영상을 Dropbox에 백업
  - Wi-Fi 전용 자동 영상 백업
  - iPhone 영상을 Dropbox에 자동 업로드
  - Android 영상을 pCloud에 백업
  - 휴대폰 영상 원본 화질 백업
  - 프리랜서 휴대폰 촬영 영상 백업
  - RcloneView Mobile Media Backup
tags:
  - RcloneView
  - mobile
  - backup
  - pcloud
  - dropbox
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 휴대폰 영상을 Wi-Fi에서만 pCloud 또는 Dropbox에 자동 백업하기 — RcloneView Mobile로

:::tip[빠른 답변]

- RcloneView Mobile에서 **Media Backup**(PLUS)을 켜고, 대상으로 pCloud 또는 Dropbox를 선택한 다음, **Only on Wi-Fi**를 켜 둡니다. 기본값이 켜짐입니다.
- 휴대폰에서 5단계면 됩니다. pCloud 또는 Dropbox 로그인 정보와 PLUS 라이선스를 준비하세요. 컴퓨터는 필요 없습니다.
- 클라우드 추가, 탐색, 클립 수동 업로드는 무료입니다. iPhone에서는 백그라운드 업로드가 실행될 시점을 iOS가 결정하므로 대부분 앱이 열려 있을 때 업로드됩니다.
- 앱 받기: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

업무용으로 휴대폰 촬영을 합니다. 비하인드 클립, 제품 컷, 고객 채널에 올릴 짧은 인터뷰. 파일은 크고, 모바일 요금제로 올릴 만한 것이 아니며, 옮겨야겠다고 떠올릴 때까지 휴대폰에 남아 있습니다. 이미 쓰고 있는 pCloud나 Dropbox 계정에 모든 클립이 원본 화질 그대로, 신경 쓰지 않아도 저장되길 원합니다.

<!-- truncate -->

## 시작하기 전에

- iOS 15 이상 또는 Android 7.0 이상의 **휴대폰**.
- 영상을 담을 공간이 있는 **pCloud 또는 Dropbox 계정**. 첫 실행에는 새 영상뿐 아니라 이미 휴대폰에 있는 영상도 포함되므로, 보관함 크기와 클라우드의 여유 공간을 비교하세요.
- **PLUS 라이선스.** 스스로 업로드하는 기능이 바로 Media Backup(PLUS)입니다.
- **한 가지 결정: pCloud인가 Dropbox인가?** 앱의 백업 대상은 하나이므로 아카이브를 둘 계정을 고르세요. 다른 클라우드에 두 번째 사본을 두는 것도 가능하며, 아래에서 다룹니다.

Dropbox를 선택했고 Dropbox 데스크톱 앱이 계정 전체를 동기화한다면, 새 영상이 컴퓨터 드라이브에도 저장될 수 있습니다. Dropbox의 [선택적 동기화](https://help.dropbox.com/sync/selective-sync-overview)로 백업 폴더를 제외할 수 있습니다(2027년 1월 기준).

## 설정하기

### 1단계 — 앱 설치 및 PLUS 활성화

1. Google Play 또는 App Store에서 **RcloneView: Photo Backup**을 설치합니다.
2. iPhone: 앱에서 PLUS를 구매합니다. Android: **Settings** › License Management에서 이메일과 라이선스 키로 **Register license**를 사용하거나 **Import QR from desktop**을 사용합니다.

이제 **Settings**에 라이선스 상태가 보여야 합니다.

### 2단계 — pCloud 또는 Dropbox 추가

1. 첫 화면에서 **Add manually**를 탭해 **Add a cloud** 선택기를 엽니다.
2. 검색창에 `pCloud` 또는 `Dropbox`를 입력하고 탭합니다.
3. 알아보기 쉬운 이름을 지정합니다. 예: `Client Dropbox`.
4. 앱 안에서 열리는 페이지에서 로그인하고 접근을 허용합니다.

이제 **Home** 탭의 "My clouds" 아래에 클라우드가 보여야 합니다. 한 번 탭해서 폴더가 로드되는지, 맞는 계정인지 확인하세요.

### 3단계 — 영상을 저장할 위치 선택

1. **Media Backup** 탭을 엽니다. 소개 화면을 지나 사진과 영상 접근을 허용합니다.
2. "Where do we back up?"에서 pCloud 또는 Dropbox 항목을 탭합니다.
3. **Backup folder path**에 `phone-videos` 같은 폴더를 입력하거나, **Browse folders**를 탭해 폴더를 고릅니다.
4. 입력란 아래의 미리보기 줄을 확인한 다음 **Continue**를 탭합니다.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile의 Where do we back up? 화면: 데모 클라우드 네 개 중 하나가 선택되어 있고 Backup folder path 입력란, Browse folders 버튼, 경로 미리보기, Continue 버튼이 표시됨" class="img-phone img-center" />

스크린샷에는 데모 클라우드가 나열되어 있습니다. 실제 화면에는 2단계에서 정한 이름이 표시됩니다. 이제 "Folder layout"이 보여야 합니다.

### 4단계 — 폴더 레이아웃 선택

1. 권장 설정인 **Year / Month folders**를 그대로 두거나, 매일 다른 고객을 위해 촬영한다면 **Year / Month / Day folders**를 선택합니다.
2. **Continue**를 탭합니다.

이제 "Backup rules"가 보여야 합니다.

### 5단계 — Wi-Fi 전용과 영상을 설정하고 시작

1. **Only on Wi-Fi**를 켜 둡니다. 그러면 휴대폰이 모바일 데이터를 쓰는 동안 업로드가 대기합니다.
2. **Minimum battery**를 확인합니다. 기본값은 30%이며, 설정한 수준 아래로 내려가면 백업이 일시 정지됩니다. 충전기 없이 하루 종일 촬영한다면 값을 올리세요.
3. "Media types"에서 **Videos**를 켜 둡니다. 이 클라우드에 영상만 두려면 **Photos**를 끄세요.
4. **Screenshots**는 기본값대로 꺼 둡니다.
5. **Start backup**을 탭합니다.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="RcloneView Mobile의 Backup rules 화면: Only on Wi-Fi 켜짐, Minimum battery 30%, Photos와 Videos 켜짐, Screenshots 꺼짐, Start backup 버튼" class="img-phone img-center" />

이제 앱이 보관함을 읽는 동안 "Looking through your media"가 보이고, 이어서 업로드가 시작되어야 합니다.

<img src="/support/images/en/captures/ios/media-backup-running-ios-dark-01.png" alt="백업 중인 RcloneView Mobile의 Media backup 화면: 진행률 표시줄, Pause와 Open destination 버튼, 대상 폴더, Done, Pending, Errors 카운터, 체크 표시된 Only on Wi-Fi 규칙" class="img-phone img-center" />

**Pending**은 아직 대기 중인 항목 수입니다. **Pause**는 다시 시작할 때까지 업로드를 멈추므로, 영상 통화에 대역폭이 필요할 때 유용합니다. 첫 실행이 가장 오래 걸립니다. 저녁에 집 Wi-Fi에서 휴대폰을 충전하며 앱을 열어 둔 채로 시작하세요.

## 제대로 됐는지 확인

1. **Pending**과 **Errors**가 모두 0이 되면 **Open destination**을 탭하거나 **Home** 탭에서 클라우드를 엽니다.
2. 현재 연도와 월의 폴더로 이동합니다. 가장 최근 클립이 있어야 합니다.
3. 다시 **Media Backup** 탭에서 **Check backup integrity**(PLUS)를 실행합니다. 휴대폰의 미디어와 클라우드를 비교합니다.

이제 개수와 함께 "All items verified"가 보여야 합니다. 대신 "Missing files detected"가 보이면 앱이 누락된 항목을 다시 업로드합니다.

**RcloneView Mobile 받기** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## 다른 클라우드에 두 번째 사본 두기

고객 작업물은 두 계정에 있을 때 더 안전합니다. Media Backup의 대상은 하나이지만, Sync 작업(PLUS)으로 백업 폴더를 다른 클라우드에 복사할 수 있습니다:

1. 2단계처럼 두 번째 클라우드를 추가합니다.
2. **Sync** 탭에서 **New Sync job**을 시작합니다. 소스로 `phone-videos` 폴더를, 대상으로 다른 클라우드의 폴더를 선택합니다.
3. "Choose the operation"에서 **Backup**을 고릅니다. 대상에서 아무것도 삭제하지 않습니다. **Sync**는 삭제할 수 있습니다.
4. 실행 시점을 정하고 **Wi-Fi only**를 켠 다음 작업 이름을 지정합니다.
5. **Preview changes**로 무엇이 복사될지 확인한 뒤 승인합니다.

이제 **Sync** 탭에 작업이 보이고, 각 실행이 "Run history"에 나열되어야 합니다. 앱에는 중간 서버가 없으므로 영상은 휴대폰의 연결을 거쳐 전송됩니다. 그래서 여기서도 **Wi-Fi only**가 중요합니다. iPhone에서는 실행 중에 앱을 열어 두세요. iOS 26 이상에서는 앱에서 시작한 실행이 앱을 나간 뒤에도 계속될 수 있지만, 이전 버전에서는 약 30초 뒤에 멈춥니다.

## iPhone과 Android

| | iPhone | Android |
|---|---|---|
| 백그라운드 업로드 | 시점은 iOS가 결정. 대부분의 업로드는 앱이 열려 있을 때 | 휴대폰의 배터리 관리자가 중지시키지 않는 한 계속 실행 |
| 설정할 것 | Wi-Fi에서, 되도록 충전 중에 앱을 정기적으로 열기 | 앱의 배터리 사용을 **Unrestricted**로 설정 |
| 제한된 사진 접근 | 선택한 영상만 백업됨. 더 추가하려면 **Change selection** 사용 | — |
| PLUS 얻기 | 인앱 구매 | 라이선스 키 또는 RcloneView Desktop에서 QR 가져오기 |

## 실패할 때

| 증상 | 원인 | 해결 |
|---|---|---|
| 집 밖에서 아무것도 업로드되지 않음 | **Only on Wi-Fi**가 켜져 있고 휴대폰이 모바일 데이터 사용 중 | 정상입니다. 휴대폰이 Wi-Fi에 연결되고 다른 규칙이 충족되면 계속됨 |
| Wi-Fi에서도 아무것도 업로드되지 않음 | 배터리가 **Minimum battery**보다 낮음 | 휴대폰을 충전하거나 값을 낮춤 |
| "Backup hasn't progressed for a day" | iPhone에서는 앱을 열지 않았고, Android에서는 배터리 관리자가 중지시킴 | Wi-Fi에서 앱을 열기. Android에서는 **Unrestricted**도 설정 |
| **Errors**에 클립이 표시됨 | 연결이 끊겼거나, 용량이 가득 차는 등의 이유로 클라우드가 파일을 거부함 | 표시된 이유를 읽고 해결한 뒤 **Retry** 탭 |
| 업로드가 멈추고 클라우드가 로그인을 요구함 | pCloud 또는 Dropbox 로그인이 만료됨 | **Re-authenticate**를 탭하고 다시 로그인 |

## FAQ

**영상이 압축되거나 변환되나요?** 아니요. 파일은 원본 형식 그대로 업로드됩니다.

**휴대폰에서 클립을 삭제하면 pCloud나 Dropbox에서도 사라지나요?** 아니요. 백업은 복사만 하며, 앱에도 "We never delete cloud files"라고 표시됩니다.

**한 앨범의 클립만 백업할 수 있나요?** 앨범 선택 기능은 없습니다. 업로드하고 싶지 않은 클립에는 **Exclude from backup**을 사용하세요. iPhone에서는 앱에 선택한 항목만 접근하도록 허용할 수도 있습니다.

**무료로 할 수 있나요?** 수동으로는 가능합니다. **Home** 탭에서 클라우드를 열고 업로드 버튼을 탭한 다음 **Photos & videos**를 선택하세요. 매번 직접 클립을 고릅니다.

## 무료 기능과 PLUS가 필요한 기능

- pCloud 또는 Dropbox 추가, 탐색, 수동 업로드: 무료
- Wi-Fi 및 배터리 규칙을 포함한 Media Backup: PLUS
- Check backup integrity: PLUS
- 두 클라우드 간 Sync 작업: PLUS
- Free up space: PLUS

iPhone: PLUS는 인앱 구매입니다. Android: 라이선스 키 또는 RcloneView Desktop에서 QR 가져오기. [가격](https://rcloneview.com/src/pricing.html)을 확인하세요.

## 다음 단계

휴대폰이 가득 차면 **Free up space**(PLUS, Android에서는 Android 11+)가 클라우드 사본과 일치하는 항목만 제거합니다. [iPhone에서 작동하는 방식을 확인하세요](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview). RcloneView Desktop을 사용한다면 QR 하나로 모든 리모트를 휴대폰에 가져올 수 있고, PLUS 라이선스 하나로 두 앱을 모두 사용할 수 있습니다. 앱은 68개 클라우드를 지원하므로 고객의 스토리지도 같은 방법으로 추가할 수 있습니다.

**RcloneView Mobile 받기** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**출처:** [Dropbox 도움말: 선택적 동기화](https://help.dropbox.com/sync/selective-sync-overview)

---

**관련 가이드:**

- [자동 로그인(OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [사진을 잃지 않고 iPhone 저장 공간 확보하기: 클라우드에서 확인된 것만 삭제](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview)
- [휴대폰의 사진과 파일을 NAS 또는 S3 버킷에 업로드하기(무료)](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [RcloneView Mobile: 내 클라우드로 휴대폰을 백업, 스트리밍, 동기화하기](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)

<CloudSupportGrid />
