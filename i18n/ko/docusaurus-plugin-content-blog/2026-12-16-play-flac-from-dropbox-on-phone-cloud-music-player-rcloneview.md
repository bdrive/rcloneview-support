---
slug: play-flac-from-dropbox-on-phone-cloud-music-player-rcloneview
title: "Dropbox나 NAS의 FLAC을 다운로드 없이 휴대폰에서 재생 — RcloneView Mobile로"
authors:
  - alex
description: "Dropbox나 NAS의 FLAC을 다운로드 없이 휴대폰에서 재생: RcloneView Mobile은 잠금 화면 컨트롤과 함께 클라우드에서 바로 음악을 스트리밍합니다."
keywords:
  - Dropbox나 NAS의 FLAC을 다운로드 없이 휴대폰에서 재생
  - iPhone에서 Dropbox FLAC 스트리밍
  - Android에서 NAS FLAC 스트리밍
  - FLAC 클라우드 음악 플레이어
  - 휴대폰에서 WebDAV 음악 재생
  - Synology NAS 음악 스트리밍 앱
  - RcloneView Mobile 스트리밍
  - 클라우드 스토리지 무손실 음악 재생
  - Dropbox 음악 플레이어 앱
tags:
  - RcloneView
  - mobile
  - dropbox
  - nas
  - webdav
  - media
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Dropbox나 NAS의 FLAC을 다운로드 없이 휴대폰에서 재생 — RcloneView Mobile로

:::tip[빠른 답변]

- RcloneView Mobile은 **Streaming**(PLUS)으로 Dropbox나 NAS(WebDAV 경유)의 FLAC, MP3, M4A, AAC, OGG, Opus, WAV를 바로 재생합니다. 휴대폰에는 아무것도 저장되지 않고, 잠금 화면에서도 재생이 계속됩니다.
- 네 단계: PLUS 활성화, Dropbox 또는 NAS 추가, 음악 폴더 열기, 트랙 탭. Dropbox 로그인 정보나 NAS 주소, 사용자, 비밀번호를 준비하세요.
- 클라우드 추가와 탐색은 무료입니다. Streaming은 PLUS입니다. iPhone에서는 인앱 구매, Android에서는 라이선스 키 또는 RcloneView Desktop에서 QR 가져오기로 활성화합니다.

:::

리핑한 CD가 FLAC 파일로 Dropbox나 집의 Synology에 있습니다. 수백 기가바이트라 휴대폰에는 절대 들어가지 않습니다. 기차에서 앨범을 골라 재생하고 싶지만, 파일을 하나씩 먼저 다운로드하고 나중에 공간을 되찾으려 지우고 싶지는 않습니다.

<!-- truncate -->

## 시작하기 전에

- iOS 15.0 이상의 iPhone, 또는 Android 7.0 이상의 Android 휴대폰.
- Google Play 또는 App Store의 **RcloneView: Photo Backup**(RcloneView Mobile의 스토어 이름).
- PLUS 라이선스: Streaming(PLUS)에는 라이선스가 필요하며, 앱에는 인앱 체험판이 없습니다.
- Dropbox의 경우: Dropbox 로그인 정보.
- NAS의 경우: WebDAV 주소, 사용자, 비밀번호. Synology에서는 WebDAV Server 패키지이며, 기본 HTTPS 포트는 5006입니다([Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server), 2026년 12월 기준).
- 아티스트나 앨범별 폴더로 정리된 음악. 앱에는 클라우드 내 검색이 없으므로 앨범까지 탐색해 들어갑니다.

## 설정하기

### 1단계 — PLUS 활성화

1. 앱에서 **Settings**를 열고 License Management로 이동합니다.
2. iPhone에서는 앱에서 "Plus Yearly" 또는 "Plus Lifetime"을 구매합니다. Android에서는 이메일과 16자리 키로 **Register license**를 사용하거나, 컴퓨터의 RcloneView Desktop에 이미 PLUS가 있다면 **Import QR from desktop**을 사용합니다.

이제 **Settings**의 계정 영역에 "Using RcloneView for free" 대신 라이선스가 표시됩니다.

### 2단계 — Dropbox 또는 NAS 추가

1. 온보딩 화면에서 **Add manually**를 탭하거나, 나중에 **Home** 탭에서 **Add a cloud** 선택 화면을 엽니다.
2. Dropbox는 목록에서 고르거나 검색창에 `Dropbox`를 입력한 다음 로그인합니다. 로그인은 앱 안의 브라우저에서 열립니다.
3. NAS는 "Frequently used"에서 **WebDAV**를 고릅니다. `Home NAS` 같은 **Remote name**, **Url**(예: `https://192.168.1.20:5006`, NAS 주소와 WebDAV 포트), **User**, **Pass**를 입력한 다음 **Save and verify**를 탭합니다([rclone WebDAV](https://rclone.org/webdav/)).

이제 **Home** 탭의 "My clouds" 아래에 새 리모트가 보입니다.

이미 RcloneView Desktop에서 Dropbox나 NAS를 쓰고 있나요? 대신 **Import**를 선택하세요. 컴퓨터에서 **Send to Mobile**을 클릭하고, 앱에서 **Start QR Scan**을 탭한 다음 6자리 PIN을 입력합니다. QR은 60초 후 만료되며, 데스크톱 PLUS 라이선스도 함께 넘어옵니다.

### 3단계 — 음악 폴더 열기

1. **Home** 탭에서 리모트를 탭합니다.
2. 앨범 폴더까지 탭해 들어갑니다. 예: `Music` › `Artist` › `Album`. 목록과 그리드를 전환할 수 있고, 트랙 순서를 유지하려면 **Name**으로 정렬합니다.

이제 앨범의 `.flac` 파일과 크기가 보입니다.

<img src="/support/images/en/captures/ios/file-browser-nas-root-ios-dark-01.png" alt="Home NAS WebDAV라는 WebDAV NAS 리모트의 루트를 보여주는 RcloneView Mobile 파일 브라우저. Documents, Encrypted, Music, Photos, Videos 다섯 폴더가 나열됨" class="img-phone img-center" />

스크린샷의 리모트는 Home NAS WebDAV라는 데모 WebDAV 서버입니다. 여러분의 목록에는 자신의 NAS나 Dropbox 폴더가 표시됩니다.

### 4단계 — 트랙을 탭해 재생

1. 첫 번째 FLAC 파일을 탭합니다. rclone이 클라우드에서 파일을 가져오는 동안 재생이 시작되며, 휴대폰 저장 공간에는 아무것도 기록되지 않습니다.
2. **Next track**, **Shuffle**, **Repeat**(전체 또는 한 곡)으로 폴더의 나머지를 재생합니다.
3. 휴대폰을 잠급니다. 오디오는 계속 재생되고, 잠금 화면 / Now Playing 컨트롤로 일시정지와 건너뛰기를 할 수 있습니다.

이제 앨범이 들리고 잠금 화면에 트랙이 보입니다.

**RcloneView Mobile 받기**("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## 모바일 데이터용 스트리밍 설정

1. **Settings**를 열고 **Streaming**까지 스크롤합니다.
2. 모바일 데이터로 FLAC 앨범을 들으면 요금제가 부담된다면 **Play only on Wi-Fi**를 켭니다. 끈 상태로 두면 앱이 대신 셀룰러 데이터 경고를 표시합니다.
3. 폴더가 끝까지 재생되도록 **Auto-play next item**을 켜 둡니다.
4. **Clear resume history**는 저장된 재생 위치를 지웁니다.

이제 선택한 값과 함께 세 가지 Streaming 옵션이 보입니다.

<img src="/support/images/en/captures/ios/settings-ios-dark-01.png" alt="RcloneView Mobile Settings 화면. 계정 영역에 PLUS Lifetime License, Appearance, Language, Clear cache 0 B, Download location Files app > RcloneView, 그리고 Play only on Wi-Fi 꺼짐, Auto-play next item 켜짐, Clear resume history가 있는 Streaming 섹션" class="img-phone img-center" />

FLAC 파일은 MP3보다 크므로 무손실 앨범은 분당 더 많은 데이터를 씁니다. `192.168.1.20` 같은 집 주소로 접근하는 NAS는 집 Wi-Fi에서만 스트리밍됩니다.

## 제대로 되었는지 확인

1. 트랙 하나를 끝까지 재생한 다음 **Next track**으로 다음 곡으로 넘어갑니다.
2. 휴대폰을 잠그고 잠금 화면에서 일시정지한 다음 다시 재생합니다.
3. 다른 폴더의 두 번째 앨범을 재생해 전체 라이브러리에 접근할 수 있는지 확인합니다.

## iPhone과 Android

| | iPhone | Android |
|---|---|---|
| PLUS 받기 | 인앱 구매, 라이선스 키, 또는 QR 가져오기 | 라이선스 키, 또는 RcloneView Desktop에서 QR 가져오기(인앱 구매 없음) |
| 백그라운드 오디오 | 잠금 화면 컨트롤과 함께 계속 재생 | 잠금 화면 컨트롤과 함께 계속 재생 |
| **Download**가 파일을 저장하는 위치 | Files app > RcloneView | Download/RcloneView |

## 실패할 때

| 증상 | 원인 | 해결 |
|---|---|---|
| "Streaming is a PLUS feature" | 이 휴대폰에 PLUS 라이선스가 없음 | PLUS를 활성화하거나(1단계) **Download and open**을 사용합니다 |
| "This format isn't supported" | 파일의 코덱을 플레이어가 처리하지 못함 | **Download and open in another app**을 탭합니다 |
| 집 밖에서 NAS가 열리지 않음 | WebDAV **Url**이 집 네트워크 주소임 | 집 Wi-Fi에서 NAS를 재생하거나, 여행용 앨범은 Dropbox에 둡니다 |
| Dropbox가 다시 로그인을 요구함 | 로그인이 만료됨 | 리모트에서 **Re-authenticate**를 탭합니다 |
| 모바일 데이터에서 아무것도 재생되지 않음 | **Play only on Wi-Fi**가 켜져 있음 | **Settings** › **Streaming**에서 끕니다 |

## FAQ

**비행기에서 오프라인으로 들을 수 있나요?** Streaming은 오프라인용으로 파일을 캐시하지 않습니다. 출발 전에 각 파일의 ⋯ 메뉴를 열고 **Download**를 탭하면 휴대폰에 사본이 저장됩니다(무료).

**앱이 Bdrive 서버에서 파일을 읽나요?** 아니요. 앱은 Dropbox나 NAS와 직접 통신하며, 중간 서버도 계정도 없습니다.

**같은 NAS에서 비디오도 스트리밍할 수 있나요?** 네. Streaming(PLUS)은 MP4, MKV, MOV 등 비디오 형식도 재생하고, 사진도 다운로드 없이 보여줍니다.

## 무료와 PLUS 기능

- Dropbox나 NAS 추가, 데스크톱에서 QR 가져오기: 무료.
- 폴더 탐색, **Download**, **Transfers** 탭: 무료.
- 음악, 비디오, 사진 스트리밍: PLUS.

iPhone: 인앱 구매로 PLUS를 구입합니다. Android: 라이선스 키 또는 RcloneView Desktop에서 QR 가져오기로 활성화합니다. [가격](https://rcloneview.com/src/pricing.html)을 참고하세요.

## 다음 단계

앨범이 재생되면, 같은 앱으로 Media Backup(PLUS)을 사용해 카메라 롤을 NAS에 백업할 수 있습니다: [Android 사진을 Synology NAS에 자동 백업](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview).

**RcloneView Mobile 받기**("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**출처:** [rclone WebDAV](https://rclone.org/webdav/) · [rclone Dropbox](https://rclone.org/dropbox/) · [Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server)

---

**관련 가이드:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [RcloneView Mobile: 내 클라우드로 휴대폰 백업, 스트리밍, 동기화](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Android 사진을 Synology NAS에 자동 백업(Synology Photos 불필요)](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)
- [끊김 없는 Plex와 Jellyfin용 rclone 마운트: Media Streaming 마운트](https://rcloneview.com/support/blog/media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview)

<CloudSupportGrid />
