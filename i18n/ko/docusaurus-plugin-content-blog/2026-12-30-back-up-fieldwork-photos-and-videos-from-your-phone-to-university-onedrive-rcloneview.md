---
slug: back-up-fieldwork-photos-and-videos-from-your-phone-to-university-onedrive-rcloneview
title: "현장 조사 사진과 비디오를 휴대폰에서 대학 OneDrive로 자동 백업하기 — 그리고 확인까지"
authors:
  - kai
description: "RcloneView Mobile로 현장 조사 사진과 비디오를 휴대폰에서 대학 OneDrive로 백업하세요. 날짜별 폴더, Wi-Fi 규칙, 무결성 검사까지 다룹니다."
keywords:
  - 현장 조사 사진과 비디오를 휴대폰에서 대학 OneDrive로 자동 백업
  - 현장 조사 사진 백업
  - 휴대폰 사진 대학 OneDrive 백업
  - 휴대폰 연구 데이터 백업
  - OneDrive 회사 또는 학교 계정 사진 백업
  - 현장 사진 날짜별 폴더 클라우드 백업
  - 휴대폰 사진 백업 확인 OneDrive
  - Need admin approval OneDrive 대학
  - RcloneView Mobile Media Backup
tags:
  - RcloneView
  - mobile
  - backup
  - onedrive
  - university
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 현장 조사 사진과 비디오를 휴대폰에서 대학 OneDrive로 자동 백업하기 — 그리고 확인까지

:::tip[빠른 답변]

- RcloneView Mobile의 **Media Backup** (PLUS)에서 대학 OneDrive의 폴더를 대상으로 지정하세요. 새 사진과 비디오를 날짜별 폴더에 업로드하고, **Check backup integrity** (PLUS)가 휴대폰과 클라우드를 비교합니다.
- 휴대폰에서 네 단계이며, 출발 전에 끝내세요. 대학 계정은 IT 부서가 앱을 승인해야 할 수도 있습니다. iPhone에서는 대부분의 업로드가 앱이 열려 있는 동안 이루어집니다.
- OneDrive 추가와 탐색은 무료입니다. iPhone: 인앱 구매. Android: 라이선스 키 또는 RcloneView Desktop에서 QR 가져오기. [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

방형구, 발굴 트렌치, 인터뷰 장소, 계측기 수치를 휴대폰으로 촬영하고 나면, 며칠 동안은 휴대폰에만 유일한 사본이 있습니다. 이 파일들을 대학이 제공하는 저장소에, 현장 노트와 맞도록 날짜별로 정리해 두고 싶습니다. 그리고 휴대폰을 다시 젖은 주머니에 넣기 전에 빠진 것이 없다는 증거도 필요합니다.

<!-- truncate -->

## 현장으로 떠나기 전에

- **데이터 관리 계획을 확인하세요.** 현장 사진을 클라우드에 올려도 되는지는 소속 기관이 데이터를 어떻게 분류하는지에 달려 있으므로, 먼저 데이터 관리 계획을 확인하거나 연구 데이터 담당 부서에 문의하세요. 신원을 알아볼 수 있는 사람과 민감한 장소에는 특히 주의하세요. 파일은 원본 형식으로 업로드되며, Android에서는 사진에 포함된 위치 정보도 함께 올라갑니다.
- **캠퍼스에서 OneDrive 로그인을 시험해 보세요.** 많은 대학이 회사 또는 학교 계정에 연결할 수 있는 앱을 제한합니다. IT 부서의 승인이 필요하다면, 현장 기지가 아니라 이번 주에 알아 두는 편이 낫습니다.
- **무엇이 백업되는지 알아 두세요.** Media Backup (PLUS)은 앨범 하나가 아니라 휴대폰의 사진 보관함 전체를 대상으로 합니다. 개인 사진을 제외해야 한다면 아래 "개인 사진 제외하기"를 참고하세요.
- **음성 녹음은 따로 계획하세요.** 사진이나 비디오가 아니므로 Media Backup은 건너뜁니다. 무료로 직접 올리는 방법은 FAQ에 있습니다.
- iOS 15 이상 또는 Android 7.0 이상인 **휴대폰**과 PLUS 라이선스.

## 설정하기

### 1단계 — 앱 설치 및 PLUS 활성화

1. Google Play 또는 App Store에서 **RcloneView: Photo Backup**을 설치합니다.
2. iPhone에서는 앱 안에서 PLUS를 구매합니다. Android에서는 **Settings**를 열고 **Register license**에 이메일과 라이선스 키를 입력하거나, RcloneView Desktop에서 QR 가져오기로 라이선스를 옮겨 옵니다.

이제 **Settings**에 "Using RcloneView for free" 대신 라이선스 상태가 보여야 합니다.

### 2단계 — 대학 OneDrive 연결하기

1. **Add manually**를 탭하고 **Add a cloud** 선택 화면에서 `OneDrive`를 검색합니다.
2. 개인 계정과 헷갈리지 않도록 이름을 붙입니다. 예: `Uni OneDrive`.
3. 앱에서 열리는 Microsoft 페이지에서 대학 이메일 주소로 로그인하고, 소속 기관의 평소 인증 절차를 마칩니다.

이제 **Home** 탭의 "My clouds" 아래에 `Uni OneDrive`가 보여야 합니다. 열어서 익숙한 폴더가 맞는지 확인하세요.

대신 Microsoft가 "Need admin approval"이나 "Approval required"를 표시하면 거기서 멈추세요. Microsoft의 [동의 개요](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview)에 설명된 대로(2026년 12월 기준) 사용자가 허용할 수 있는 앱은 대학이 결정하며, 앱의 어떤 설정으로도 바꿀 수 없습니다. 스크린샷을 [이 메시지에 대한 설명](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)과 함께 IT 부서에 보내세요. 승인이 거절되면 어떤 저장소를 지원하는지 물어보세요. 앱은 Google Drive와 연구실 컴퓨터 같은 SFTP 서버를 포함해 68개 클라우드에 직접 연결합니다.

### 3단계 — 폴더와 날짜 구성 선택하기

1. **Media Backup** 탭을 열고 소개 화면을 지나 사진과 비디오 접근을 허용합니다.
2. "Where do we back up?"에서 `Uni OneDrive`를 선택합니다.
3. **Backup folder path**에 `Fieldwork/phone-photos` 같은 프로젝트 폴더를 입력하거나 **Browse folders**를 탭해 고릅니다. **Continue**를 탭합니다.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile의 Where do we back up? 화면. 데모 WebDAV 리모트가 선택되어 있고 다른 데모 리모트 세 개, media-backup으로 설정된 Backup folder path 필드, Browse folders, 경로 미리보기, Continue 버튼이 보임" class="img-phone img-center" />

경로 필드 아래의 미리보기는 파일이 저장될 위치를 보여 줍니다. 스크린샷의 데모 리모트 자리에 여러분의 리모트가 표시됩니다. 앱의 백업 대상은 하나뿐이므로 프로젝트 기록을 보관할 계정을 고르세요.

4. "Folder layout"에서 **Year / Month / Day folders**를 선택하고 **Continue**를 탭합니다.

이제 "Backup rules" 화면이 보여야 합니다. 하루에 폴더 하나씩이면 날짜가 적힌 노트 페이지와 사진을 빠르게 맞춰 볼 수 있습니다.

### 4단계 — 규칙을 정하고 시작하기

1. 모바일 데이터가 부족하거나 비싸다면 "Backup rules"에서 **Only on Wi-Fi**를 켠 상태(기본값)로 둡니다.
2. **Minimum battery**를 설정합니다. 기본값은 30%이며, 휴대폰을 GPS로도 쓴다면 값을 높이세요.
3. **Photos**와 **Videos**는 켜 둡니다. **Screenshots**는 앱의 측정값이나 지도를 캡처하는 경우에만 켭니다.
4. **Start backup**을 탭합니다.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="RcloneView Mobile의 Backup rules 화면. Only on Wi-Fi 켜짐, Minimum battery 30%, Photos와 Videos 켜짐, Screenshots 꺼짐, Start backup 버튼이 보임" class="img-phone img-center" />

이제 "Looking through your media"가 보인 다음 업로드 진행 상황이 표시되어야 합니다. 기존 사진도 포함되므로 첫 실행은 집에서 끝내고, 출장 중에는 새 파일만 남도록 하세요.

## 현장에서

백업이 대기할 수 있다고 생각하세요. 연결이 불안정하면 일시 중지되었다가 규칙이 충족되면 다시 이어지며, 시내로 돌아올 때까지 끝나지 않을 수도 있습니다. 아래 확인을 통과할 때까지는 휴대폰에 있는 것을 유일한 사본으로 여기세요.

- **매일 저녁:** 현장 기지나 숙소의 Wi-Fi에 연결하고, 충전기를 꽂고, 앱을 엽니다.
- **iPhone:** 업로드하는 동안 앱을 열어 두세요. 앱이 언제 백그라운드에서 작동할지는 iOS가 결정합니다.
- **Android:** 앱의 배터리 사용을 **Unrestricted**로 설정해 휴대폰의 배터리 관리 기능이 백업을 멈추지 않게 하세요.
- **며칠간 오프라인이었다면:** "Backup hasn't progressed for a day"가 보일 수 있습니다. 데이터 손실이 아니라 알림입니다.

## 제대로 되었는지 확인하기

1. **Media Backup** 탭에서 **Pending**과 **Errors**가 모두 0인지 확인합니다.
2. 같은 탭에서 **Check backup integrity** (PLUS)를 탭합니다. 앱이 휴대폰의 미디어를 클라우드와 비교합니다. 같은 검사가 "Backup settings"에는 **Run check now**로 있습니다.
3. **Home** 탭에서 `Uni OneDrive`를 열고 기억나는 날짜의 폴더를 살펴봅니다.

<img src="/support/images/en/captures/ios/backup-integrity-check-ios-dark-01.png" alt="무결성 검사를 마친 RcloneView Mobile의 Media backup 화면. 48개 중 48개 완료, Pending 0, Errors 0, All items verified (48) 메시지가 보임" class="img-phone img-center" />

이제 항목 수와 함께 "All items verified"가 보여야 합니다. "Missing files detected"가 나오면 앱이 해당 항목을 다시 업로드하므로, Wi-Fi 연결을 유지하고 이후 검사를 반복하세요. 장기 프로젝트라면 "Backup settings"에서 **Monthly auto check**를 켜세요.

**RcloneView Mobile 받기** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## 개인 사진 제외하기

- **iPhone:** iOS가 사진 접근 권한을 물으면 선택한 사진만 허용하세요. 그러면 앱에 "Only the photos you selected will be backed up"이 표시되고, **Change selection**으로 더 추가할 수 있습니다. 매일 찍은 현장 사진은 직접 추가해야 합니다.
- **두 기종 모두:** 업로드하지 않을 개별 항목에는 **Exclude from backup**을 사용하세요.
- **전용 기기:** 사적인 내용이 없는 프로젝트용 휴대폰을 쓰면 이 문제 자체가 생기지 않습니다.

## iPhone과 Android

| | iPhone | Android |
|---|---|---|
| 백그라운드 백업 | iOS가 허용할 때. 대부분의 업로드는 앱이 열려 있을 때 이루어짐 | 계속 실행됨. 일부 휴대폰에서는 배터리 사용을 **Unrestricted**로 설정해야 함 |
| Live Photos | 정지 이미지만 백업됨 | — |
| PLUS 받는 방법 | 인앱 구매 | 라이선스 키 또는 RcloneView Desktop에서 QR 가져오기 |

## 문제가 생겼을 때

| 증상 | 원인 | 해결 방법 |
|---|---|---|
| 로그인할 때 "Need admin approval" | 대학이 연결할 수 있는 앱을 제한함 | IT 부서에 승인을 요청하거나 대학이 지원하는 저장소를 사용하세요 |
| 캠프에서 아무것도 업로드되지 않음 | Wi-Fi가 없거나 배터리가 최소값보다 낮음 | 충전하고 Wi-Fi에 연결하세요. 데이터 요금제로 감당할 수 있을 때만 **Only on Wi-Fi**를 끄세요 |
| 로그인 메시지와 함께 업로드가 멈춤 | 대학 로그인이 만료됨 | **Re-authenticate**를 탭하고 다시 로그인하세요 |
| **Errors** 아래에 항목이 표시됨 | 연결이 끊겼거나 클라우드가 파일을 거부함 | 표시된 이유를 읽고 **Retry**를 탭하세요 |

## FAQ

**인터뷰 녹음은 어떻게 백업하나요?** 휴대폰의 파일로 저장하거나 내보낸 다음, **Home** 탭에서 `Uni OneDrive`의 프로젝트 폴더를 열고 **Files**로 업로드하세요. 무료이지만 직접 해야 합니다.

**휴대폰에서 사진을 삭제하면 OneDrive에서도 사라지나요?** 아니요. 앱에는 "We never delete cloud files"라고 명시되어 있습니다.

**OneDrive에 사본 하나면 충분한가요?** 다시 수집할 수 없는 데이터라면 그렇지 않습니다. 연구실 서버나 다른 클라우드처럼 같은 계정에 의존하지 않는 곳에 두 번째 사본을 보관하세요. 다음 단계의 링크에서 한 가지 방법을 볼 수 있습니다.

## 무료 기능과 PLUS가 필요한 기능

- OneDrive 추가, 탐색, 직접 파일 업로드: 무료
- Media Backup: PLUS
- Check backup integrity: PLUS

iPhone: PLUS는 인앱 구매입니다. Android: 라이선스 키 또는 RcloneView Desktop에서 QR 가져오기. [가격 안내](https://rcloneview.com/src/pricing.html)를 참고하세요.

## 다음 단계

책상으로 돌아오면 두 번째 사본을 만드세요: [연구 데이터를 오프사이트에 백업하고 체크섬으로 확인하기](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview). 그곳에서 RcloneView Desktop을 쓴다면 QR 한 번으로 모든 리모트를 휴대폰으로 가져올 수 있고, PLUS 라이선스 하나로 두 앱을 모두 쓸 수 있습니다.

**RcloneView Mobile 받기** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**출처:** [Microsoft: 사용자 및 관리자 동의](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview)

---

**관련 가이드:**

- [자동 로그인(OneDrive, Box 등)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [OneDrive for Business 연결 시 "Need admin approval"](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)
- [연구 데이터를 오프사이트에 백업하고 체크섬으로 확인하기](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview)
- [명령줄 없이 대학 HPC나 연구실 서버에서 파일 복사하기](https://rcloneview.com/support/blog/copy-files-from-a-university-hpc-or-lab-server-without-the-command-line-rcloneview)

<CloudSupportGrid />
