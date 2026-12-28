---
slug: watch-nas-videos-on-phone-webdav-sftp-streaming-rcloneview
title: "NAS의 비디오를 WebDAV나 SFTP로 휴대폰에서 보기 — 다운로드도 미디어 서버도 없이"
authors:
  - alex
description: "RcloneView Mobile로 NAS의 비디오를 WebDAV나 SFTP를 통해 휴대폰에서 보세요. NAS를 추가하고 폴더를 열면 MKV나 MP4를 다운로드 없이 스트리밍합니다."
keywords:
  - 'NAS의 비디오를 WebDAV나 SFTP로 휴대폰에서 보기'
  - 'NAS 비디오 iPhone 스트리밍'
  - 'NAS 비디오 Android 스트리밍'
  - '휴대폰용 WebDAV 비디오 플레이어'
  - 'SFTP 비디오 플레이어 iPhone Android'
  - '휴대폰에서 Synology NAS의 MKV 재생'
  - 'Plex 없이 NAS 비디오 스트리밍'
  - 'Synology WebDAV 스트리밍 앱'
  - 'RcloneView Mobile 스트리밍'
tags:
  - RcloneView
  - mobile
  - nas
  - webdav
  - sftp
  - media
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# NAS의 비디오를 WebDAV나 SFTP로 휴대폰에서 보기 — 다운로드도 미디어 서버도 없이

:::tip[빠른 답변]

- NAS에서 WebDAV나 SFTP를 켜고 RcloneView Mobile에 추가한 뒤 폴더를 열어 비디오를 탭하세요. **Streaming**(PLUS)이 파일을 휴대폰에 저장하지 않고 재생합니다.
- 네 단계입니다. NAS 주소, 포트, 사용자 이름, 비밀번호를 준비하세요. NAS에는 자체 WebDAV 또는 SFTP 서비스 외에 추가로 설치할 것이 없습니다.
- NAS 추가와 탐색은 무료이고, 다운로드 없는 재생은 PLUS입니다. 앱은 [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) 또는 [App Store](https://apps.apple.com/app/id6773249753)에서 받을 수 있습니다.

:::

영화와 가족 비디오는 NAS에 있고, TV로는 Plex나 Jellyfin이 재생해 줍니다. 하지만 라이브러리에 들어가지 못한 파일도 있습니다. 어젯밤 복사해 둔 클립, 드론 영상, 원본 녹화 폴더 같은 것들입니다. 라이브러리를 스캔하거나 8 GB를 먼저 복사하지 않고, 휴대폰에서 하나를 탭해 바로 보고 싶습니다.

<!-- truncate -->

## 시작하기 전에

- iOS 15.0 이상을 실행하는 iPhone 또는 Android 7.0 이상을 실행하는 Android 휴대폰.
- Streaming (PLUS)용 라이선스. 라이선스가 없으면 앱은 대신 **Download and open**을 제안합니다.
- 비디오 폴더를 읽을 수 있는 NAS 사용자. 보기만 한다면 읽기 전용 권한으로 충분합니다.
- 약 10분. 대부분은 NAS 쪽 설정에 쓰입니다.

이것은 파일 플레이어이며 Plex나 Jellyfin 클라이언트가 아닙니다. 탭한 파일을 재생할 뿐 포스터나 시청 목록은 표시하지 않습니다. 미디어 서버는 그대로 함께 실행해도 됩니다.

## WebDAV와 SFTP 중 하나 고르기

둘 다 되며 하나만 있으면 됩니다. 포트는 2026년 12월 기준 Synology의 기본값입니다.

| | WebDAV | SFTP |
|---|---|---|
| 켜는 방법(Synology) | WebDAV Server를 설치하고 연 다음 **Settings** > **HTTP/HTTPS** > **Enable HTTPS** ([Synology](https://kb.synology.com/en-us/DSM/help/WebDAVServer/webdav_server)) | **Control Panel** > **File Services** > **FTP** > **Enable SFTP service** ([Synology](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_ftp_sftp)) |
| 기본 포트 | 5006(HTTPS), 5005(HTTP) | 22 |
| 입력할 내용 | 포트를 포함한 전체 주소 | 호스트, 포트, 사용자, 비밀번호 |
| 이럴 때 선택 | NAS에 유효한 인증서가 있는 호스트 이름이 있을 때 | 집에서 IP 주소로 연결하거나 인증서가 없을 때 |

이미 SMB가 켜져 있다면 세 번째 선택지가 됩니다. 이때 경로는 공유 이름으로 시작합니다([rclone SMB](https://rclone.org/smb/)).

## 설정하기

### 1단계 — PLUS 활성화

1. **Settings**를 열고 **Account** 아래의 상자를 탭합니다.
2. iPhone에서는 인앱 구매로 Plus Yearly 또는 Plus Lifetime을 선택합니다. Android에서는 라이선스 키를 입력하거나 RcloneView Desktop에서 QR 가져오기를 사용합니다.

이제 그 상자에 **PLUS** 배지가 보여야 합니다.

### 2단계 — NAS 추가

1. **Home**에서 **Add a cloud** 선택 화면을 엽니다. 앱이 지원하는 68개 클라우드가 나열됩니다. 검색 상자에 `WebDAV` 또는 `SFTP`를 입력하세요.
2. **Remote name**에 `My NAS`처럼 알아보기 쉬운 이름을 입력합니다.
3. WebDAV의 경우 **Url**에 `https://`, NAS 이름, 포트를 넣습니다. 예: `https://nas.example.com:5006`. 그다음 **User**와 **Pass**를 입력합니다.
4. SFTP의 경우 rclone의 `host` 필드에 NAS 주소(예: `192.168.1.20`)를 넣고 `user`, `port`, `pass`를 입력합니다([rclone SFTP](https://rclone.org/sftp/)).
5. **Save and verify**를 탭합니다.

<img src="/support/images/en/captures/ios/add-cloud-webdav-form-ios-dark-01.png" alt="Remote name에 My NAS, Url에 예시 주소, User에 demo가 입력되어 있고 Pass 필드는 비어 있으며 하단에 Save and verify 버튼이 있는 RcloneView Mobile Add WebDAV 양식" class="img-phone img-center" />

이제 **Home**의 "My clouds" 아래에 NAS가 보여야 합니다.

RcloneView Desktop에 이미 NAS가 등록되어 있다면 입력을 건너뛸 수 있습니다. 데스크톱에서 **Send to Mobile**을 클릭하고 휴대폰으로 QR을 스캔한 뒤, 60초 후 코드가 만료되기 전에 6자리 PIN을 입력하세요.

### 3단계 — 비디오 탭하기

1. NAS를 열고 `Videos` 같은 폴더로 이동합니다.
2. 파일을 탭합니다. MP4, MOV, M4V, MKV, AVI, WebM, TS, M2TS, WMV, FLV, 3GP를 지원합니다.

이제 영상이 나타나고 그 아래에 파일의 폴더와 크기가 보여야 합니다.

<img src="/support/images/en/captures/ios/video-player-ios-dark-01.png" alt="Home NAS WebDAV라는 리모트의 Videos 폴더에 있는 드론 비디오 Autumn bog from above.mkv를 재생 중인 RcloneView Mobile. 탐색 바, 속도 1.0x, Subtitles, Audio, 잠금, 전체 화면 버튼이 보임" class="img-phone img-center" />

스크린샷은 데모 서버를 사용한 것입니다. 영상 아래의 컨트롤은 다음과 같습니다.

- **Speed**: `1.0×`라고 표시된 버튼입니다.
- **Subtitles**: 비디오에 자막 파일을 사용합니다.
- **Audio**: 파일에 언어가 둘 이상 있을 때 트랙을 바꿉니다.
- **Lock controls**와 **Full screen**: 마지막 두 버튼입니다.

영화를 중간에 닫았다가 나중에 다시 탭하면 앱이 시간과 함께 "Resume from"을, 또는 "Start over"를 제안합니다.

### 4단계 — 모바일 데이터에서의 동작 정하기

1. **Settings**를 열고 **Streaming**까지 스크롤합니다.
2. 데이터 요금제로 비디오가 재생되지 않게 하려면 **Play only on Wi-Fi**를 켭니다. 꺼져 있으면 모바일 데이터로 재생하기 전에 앱이 물어봅니다.
3. 시리즈를 본다면 **Auto-play next item**을 켜 두고, 파일마다 멈추게 하려면 끕니다.

<img src="/support/images/en/captures/ios/settings-ios-dark-01.png" alt="Streaming 섹션에 Play only on Wi-Fi 꺼짐, Auto-play next item 켜짐, Clear resume history가 표시된 RcloneView Mobile Settings" class="img-phone img-center" />

이제 집을 나서기 전에 원하는 재생 규칙이 준비되었습니다.

## 제대로 되었는지 확인

1. 비디오를 1분쯤 재생한 뒤 탐색 바를 가운데로 끕니다. 그 지점부터 재생이 이어져야 합니다.
2. 비디오를 나갔다가 다시 엽니다. "Resume from"에 멈춘 시간이 표시되어야 합니다.
3. **Download location**을 확인합니다(iPhone은 **Files app > RcloneView**, Android는 Download/RcloneView). 영화가 거기에 없어야 합니다. 스트리밍한 미디어는 메모리에만 머무릅니다.

**RcloneView Mobile 받기** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## 집 밖에서 보기

`192.168.1.20` 같은 주소는 집 네트워크 안에서만 존재합니다. 다른 곳에서 재생하려면 외부에서 접근할 수 있는 주소가 NAS에 필요합니다. Synology의 [외부 액세스 가이드](https://kb.synology.com/en-us/DSM/tutorial/Quick_Start_External_Access)에서 DDNS 호스트 이름, 포트 포워딩, 함께 필요한 보안 설정을 다룹니다. 이 용도로는 일반 HTTP가 아니라 HTTPS를 통한 WebDAV 또는 SFTP를 사용하고, NAS를 추가할 때 그 호스트 이름을 입력하세요. 이때 얼마나 매끄럽게 재생되는지는 집 인터넷의 업로드 속도에 좌우됩니다.

## iPhone과 Android

| | iPhone | Android |
|---|---|---|
| PLUS 받기 | 인앱 구매 | 라이선스 키, 또는 RcloneView Desktop에서 QR 가져오기 |
| **Download**가 저장하는 위치 | Files app > RcloneView | Download/RcloneView |

두 플랫폼 모두 앱을 벗어나면 영상은 멈추고 소리는 계속됩니다.

## 실패할 때

| 증상 | 원인 | 해결 방법 |
|---|---|---|
| 비밀번호가 맞는데 WebDAV에서 **Save and verify**가 실패함 | `https://` 주소가 IP이거나 인증서가 다른 이름으로 발급됨. rclone은 인증서와 호스트 이름을 모두 확인합니다([rclone 문서](https://rclone.org/docs/#no-check-certificate)) | 인증서에 있는 호스트 이름을 쓰거나 NAS를 SFTP로 추가하세요 |
| "Streaming is a PLUS feature" | 이 휴대폰에 PLUS 라이선스가 없음 | 활성화하거나(1단계) **Download and open**을 탭하세요 |
| "This format isn't supported" | 플레이어가 해당 코덱을 처리하지 못함 | **Download and open in another app**을 탭하세요 |
| 비디오는 재생되지만 앞으로 건너뛸 수 없음 | 서버가 파일 크기를 알려 주지 않음 | 같은 NAS를 다른 프로토콜로 추가하세요 |
| 소파에서는 되는데 기차에서는 안 됨 | 집 네트워크 주소이거나 **Play only on Wi-Fi**가 켜져 있음 | "집 밖에서 보기"와 4단계를 참고하세요 |

## FAQ

**비디오가 귀사 서버를 거치나요?** 아니요. 휴대폰이 NAS에 직접 연결하며, 중간 서버도 계정도 없습니다.

**비행기에서 볼 영화를 저장할 수 있나요?** 네. 플레이어 아래나 파일 메뉴에서 **Download**를 탭하세요. 무료이며 휴대폰에 저장 공간이 필요합니다. 스트리밍 자체는 오프라인 사본을 남기지 않습니다.

## 무료 기능과 PLUS가 필요한 기능

- WebDAV, SFTP 또는 SMB로 NAS 추가: 무료.
- 탐색, **Download**, 다른 앱에서 파일 열기: 무료.
- 비디오, 음악, 사진 스트리밍: PLUS.

iPhone에서 PLUS는 인앱 구매입니다. Android에서는 라이선스 키 또는 RcloneView Desktop에서 QR 가져오기로 활성화합니다. [가격 안내](https://rcloneview.com/src/pricing.html)를 참고하세요.

## 다음 단계

같은 NAS 리모트로 음악도 재생할 수 있습니다. [휴대폰에서 Dropbox나 NAS의 FLAC 재생](https://rcloneview.com/support/blog/play-flac-from-dropbox-on-phone-cloud-music-player-rcloneview)에서 앨범과 잠금 화면 컨트롤을 다룹니다. RcloneView Desktop을 사용한다면 QR 하나로 모든 리모트를 휴대폰으로 가져올 수 있고, PLUS 라이선스 하나로 두 앱을 모두 쓸 수 있습니다.

**RcloneView Mobile 받기** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**출처:** [Synology: WebDAV Server](https://kb.synology.com/en-us/DSM/help/WebDAVServer/webdav_server) · [Synology: SFTP](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_ftp_sftp) · [Synology: 외부 액세스](https://kb.synology.com/en-us/DSM/tutorial/Quick_Start_External_Access) · [rclone: SFTP](https://rclone.org/sftp/)

---

**관련 가이드:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [휴대폰에서 Dropbox나 NAS의 FLAC 재생](https://rcloneview.com/support/blog/play-flac-from-dropbox-on-phone-cloud-music-player-rcloneview)
- [휴대폰의 사진과 파일을 NAS 또는 S3 버킷에 업로드하기](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [끊김 없는 Plex·Jellyfin용 rclone 마운트](https://rcloneview.com/support/blog/media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview)

<CloudSupportGrid />
