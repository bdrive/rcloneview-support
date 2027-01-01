---
slug: upload-drone-footage-on-hotel-wifi-job-retries-rcloneview
title: "호텔 Wi-Fi에서 드론이나 GoPro 영상을 업로드하나요? 작업이 스스로 재시도하게 하세요"
authors:
  - robin
description: "호텔 Wi-Fi에서 드론이나 GoPro 영상을 연결이 끊겨도 스스로 재시도하는 RcloneView Copy 작업으로 업로드하세요. 재시도 횟수, 대기 시간, 두 번째 클라우드를 설정합니다."
keywords:
  - 호텔 Wi-Fi에서 드론이나 GoPro 영상 업로드
  - 드론 영상을 Google Drive에 업로드
  - 여행 중 GoPro 영상을 클라우드에 업로드
  - 호텔 Wi-Fi에서 업로드가 계속 실패
  - 실패한 클라우드 업로드 자동 재시도
  - rclone retries-sleep GUI
  - SD 카드를 SSD와 클라우드에 백업
  - 여행 영상 백업 워크플로
  - 영상을 Google Drive와 OneDrive에 복사
  - RcloneView 작업 재시도
tags:
  - RcloneView
  - feature
  - video-production
  - google-drive
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 호텔 Wi-Fi에서 드론이나 GoPro 영상을 업로드하나요? 작업이 스스로 재시도하게 하세요

:::tip[빠른 답변]

- 파일을 끌어다 놓는 대신 저장된 Copy 작업으로 업로드하세요. RcloneView 1.7 이상에서는 실패한 작업이 스스로 다시 실행되어, 이미 복사된 클립은 건너뛰고 나머지를 보냅니다.
- 터미널 없이 5단계: 카드를 SSD로 복사, 클라우드 연결, Copy 작업 만들기, 재시도 횟수와 그 사이의 대기 시간 설정, 실행. 휴대용 SSD와 클라우드 로그인 정보를 준비하세요.
- Copy 작업, 재시도, 두 번째 클라우드 대상, Dry Run, Job History는 무료입니다. 정해진 시각에 업로드를 시작하려면 Job Scheduling(PLUS)이 필요합니다.

:::

하루 종일 비행을 마치고 돌아왔습니다. 카드는 가득 찼고, 노트북이 있고, 건물이 붐빌 때마다 끊기는 연결이 있습니다. 업로드를 시작하고 잠들었다가 일어나 보니 작업은 한 시간 만에 실패해 있습니다. 그런데 내일 촬영에는 그 카드를 비워야 합니다.

<!-- truncate -->

## 새로워진 점

1.7 버전부터 Windows, macOS, Linux의 RcloneView는 실패한 Sync 또는 Copy 작업을 스스로 다시 실행합니다. 설정 이름은 **Retry the entire operation if it fails this many times**이며, 건드리지 않아도 기본값 3으로 적용됩니다. 작업이 다음 시도를 기다리는 동안에는 `Retrying in {n}s`가 표시됩니다.

이 항목은 이전 버전에도 있었지만 아무 동작도 하지 않았으므로 먼저 업데이트하세요. 재시도는 양방향 동기화에는 적용되지 않습니다.

각 시도는 온전히 도착한 클립을 건너뜁니다. 중간에 끊긴 클립은 멈춘 지점이 아니라 처음부터 다시 전송됩니다.

## 시작하기 전에

- 노트북에 설치된 **RcloneView 1.7 이상**.
- 하루치 영상을 담을 공간이 있는 **휴대용 SSD**와 카드 리더.
- 여유 공간이 충분한 **Google Drive 또는 OneDrive 계정**. 가능하면 여행 전에 연결해 두세요.
- **전원 연결과 절전 해제.** 절전 상태의 노트북은 아무것도 업로드하지 않으니, 전원을 연결하고 밤 동안 자동 절전을 꺼 두세요.

1단계 확인이 끝날 때까지 어떤 카드도 포맷하지 마세요.

## 1단계 — 카드를 SSD로 복사하고 확인하기

1. 카드를 넣고 SSD를 연결합니다. RcloneView의 왼쪽 창에서 카드의 영상 폴더를 엽니다.
2. 오른쪽 창에서 SSD를 열고 그날의 폴더를 만듭니다. 예: `Footage/2027-01-01-coast`.
3. 왼쪽에서 클립을 선택하고 마우스 오른쪽 버튼을 클릭해 **Copy**를 선택한 다음, 오른쪽 창에서 마우스 오른쪽 버튼을 클릭해 **Paste**를 선택합니다. 끌어다 놓지 마세요. 카드와 SSD는 모두 로컬 디스크에 속하며, 같은 스토리지 안에서 끌어다 놓으면 파일이 카드에서 이동됩니다.
4. **Transfer** 탭에 복사가 완료된 것으로 표시되면 **Home** 탭에서 **Compare**를 클릭합니다. **Use hashes for comparison** 옵션은 크기 대신 내용을 비교합니다.
5. **Show left-only files**와 **Show different files**를 켭니다.

이제 목록에 파일이 없어야 하며, 이는 카드의 모든 클립이 SSD에 있다는 뜻입니다. Mac에서 SSD가 보이지 않으면 `/Volumes`로 이동하세요([가이드](https://rcloneview.com/support/howto/FAQ/set-external-ssd-as-destination-macos)).

## 2단계 — Google Drive 또는 OneDrive 연결하기

1. **Remote** 탭에서 **New Remote**를 클릭하고 **Google Drive** 또는 **Microsoft OneDrive**를 선택합니다.
2. `TripDrive` 같은 이름을 입력하고 저장합니다.
3. 브라우저에 열리는 페이지에서 로그인하고 접근을 허용합니다.

이제 탐색기 창에 클라우드의 폴더가 보여야 합니다. 자세한 내용은 [자동 로그인 가이드](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)에 있습니다.

Google Drive의 경우 리모트에 자체 클라이언트 ID가 없으면 RcloneView가 알림을 표시합니다. rclone의 공유 ID는 느리거나 403 오류를 반환할 수 있기 때문입니다. 여행 전에 [직접 만들어 두세요](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

## 3단계 — Copy 작업 만들기

**Sync**가 아니라 **Copy**를 선택하세요. Sync는 대상을 소스와 똑같이 맞추므로, 다음 여행을 위해 SSD를 비우고 나면 Sync가 클라우드에서도 같은 클립을 삭제합니다. Copy는 추가하고 업데이트하기만 합니다.

1. 왼쪽에는 SSD의 `Footage` 폴더를, 오른쪽에는 이번 여행용 클라우드 폴더를 엽니다. 그러면 같은 작업이 내일 영상도 함께 처리합니다.
2. **Home** 탭에서 **Copy**를 클릭합니다.
3. **Configure Storage**에서 **Source**와 **Destination**을 확인합니다.
4. 선택 사항: **Add Destination**을 클릭하고 두 번째 클라우드의 폴더를 선택합니다. 무료이지만 모든 클립이 클라우드마다 한 번씩 업로드됩니다. 연결이 약하다면 한 클라우드를 먼저 끝내고 다른 하나는 집에서 추가하세요.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Windows용 RcloneView Sync 대화상자의 1단계 Configure Storage: Source와 Destination 행, 폴더 버튼, Add Destination 버튼" class="img-large img-center" />

스크린샷은 클라우드 폴더 두 개가 있는 Sync 대화상자입니다. 여러분의 Copy 작업에서는 **Source**가 SSD의 폴더입니다.

## 4단계 — 재시도 횟수와 대기 시간 설정하기

1. **Next**를 클릭해 **Advanced Settings**를 열고 **Error control**까지 아래로 스크롤합니다.
2. Wi-Fi가 나쁜 밤이라면 **Retry the entire operation if it fails this many times**에 `10`을 입력합니다. 비워 두면 rclone의 기본값 3이 사용됩니다.
3. **Custom Flags**에 시도 사이의 대기 시간을 추가합니다:

```
--retries-sleep 2m
```

4. 같은 페이지의 위쪽에서 **Number of file transfers**를 `1` 또는 `2`로 낮춥니다. 연결이 끊길 때 전송 중인 클립이 적을수록 처음부터 다시 시작하는 클립도 줄어듭니다.
5. **Save to Jobs**를 클릭하고 작업 이름을 지정합니다. 예: `trip-upload`(영문자, 숫자, `-`, `_`만 사용).

<img src="/support/images/en/captures/macos/job-retries-mac-dark-01.png" alt="macOS용 RcloneView Advanced Settings를 Error control까지 스크롤한 화면: rclone 기본값 3이 표시된 Retry the entire operation if it fails this many times 필드와 그 아래의 Custom Flags 입력란" class="img-large img-center" />

기본적으로 rclone은 시도 사이에 간격을 두지 않으므로([rclone 문서](https://rclone.org/docs/#retries-int), 2027년 1월 기준) 짧은 중단에도 모든 시도를 한꺼번에 써 버릴 수 있습니다. 2분이면 연결이 돌아올 시간을 벌 수 있습니다.

이제 **Job Manager**에 `trip-upload`가 보여야 합니다. 다른 항목은 [동기화 작업 만들기](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)에 설명되어 있습니다.

## 5단계 — 미리 보고, 실행하고, 그대로 두기

1. **Job Manager**에서 작업을 선택하고 **Dry run**을 클릭합니다. 미리보기에 복사될 클립이 나열되므로, 폴더를 잘못 골랐다면 아침이 아니라 지금 알 수 있습니다.
2. 미리보기에서 **Run**을 클릭합니다.
3. 아래쪽의 **Transfer** 탭을 열고 첫 클립이 전송되고 있는지 확인합니다.

이제 진행률, 파일 수, 크기가 보여야 합니다. 시도가 실패하면 `Retrying in {n}s`가 표시됩니다. 그대로 두세요. 옆의 ✕를 누르면 실행 전체가 취소됩니다.

## 제대로 됐는지 확인

1. 아침에 **Job Manager**를 열고 작업 옆의 **History** 아이콘을 클릭합니다. **Status**가 **Completed**여야 합니다.
2. 해당 실행의 세부 정보를 엽니다. **Changed Items**에 각 클립이 **Transferred** 또는 **Failed**로 표시됩니다.
3. 상태가 **Errored**이면 작업을 다시 실행합니다. 이미 클라우드에 있는 클립은 건너뜁니다.
4. 마지막으로 SSD 폴더와 클라우드 폴더를 나란히 열고 **Compare**를 클릭합니다. 왼쪽에만 있는 파일이나 다른 파일이 없으면 업로드가 완료된 것입니다.

이제 그날의 영상은 SSD와 클라우드에 모두 있으며, 카드를 포맷해도 됩니다.

<RvCta title="실패한 업로드가 스스로 재시도하게 하세요" subtitle="RcloneView는 Wi-Fi가 끊긴 뒤 실패한 Copy 작업을 다시 실행하고, 이미 도착한 클립은 건너뜁니다." bullets={["작업 재시도는 1.7 이상에서 동작", "Copy 작업 하나로 클라우드 두 곳에", "야간 업로드를 위한 Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 더 나아가기

- **네트워크가 한산할 때 시작하기.** Job Scheduling(PLUS — 14일 무료 체험에 포함)에서는 **Edit Job**을 클릭하고 **Scheduling** 단계로 이동해 **Enable schedule**을 켠 다음, **Simple**과 **Every day**를 선택하고 한산한 시각을 고릅니다. 그 시각에 RcloneView가 실행 중이어야 합니다. [예약 가이드](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)를 참고하세요.
- **휴대폰으로 결과 받기.** Remote Control(PLUS)은 작업 상태 메시지를 Telegram, Slack 또는 Discord로 보냅니다. [Telegram 가이드](https://rcloneview.com/support/tutorials/telegram-remote-control)를 참고하세요.

## 실패할 때

| 증상 | 원인 | 해결 |
|---|---|---|
| 모든 시도가 몇 분 안에 실패함 | Wi-Fi가 웹 페이지에서 다시 로그인하라고 요구함 | 브라우저를 열어 로그인한 뒤 작업을 다시 실행 |
| 재시도를 설정했는데도 작업이 **Errored**로 끝남 | 중단 시간이 모든 시도와 대기 시간을 합친 것보다 길었음 | 재시도 횟수나 `--retries-sleep`을 늘린 뒤 다시 실행 |
| 같은 큰 클립이 매번 처음부터 다시 시작됨 | 그 파일을 보낼 만큼 연결이 오래 유지되지 않음 | **Number of file transfers**를 `1`로 설정하거나, 그 클립은 더 나은 연결에서 전송 |
| "Google Drive daily upload limit reached" | Google은 사용자당 24시간 내 750 GB까지 업로드를 허용함([Google](https://support.google.com/a/answer/172541), 2027년 1월 기준) | RcloneView가 작업을 중지합니다. [한도가 초기화된 뒤](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview) 다시 실행 |

## FAQ

**클립이 SSD에 있으면 카드를 포맷해도 되나요?** 가능하지만, 업로드가 끝날 때까지는 SSD가 유일한 사본입니다. 여분의 카드가 있다면 다음 날에는 새 카드를 쓰고, 작업이 **Completed**로 표시될 때까지 가득 찬 카드를 보관하세요.

## 무료 기능과 PLUS가 필요한 기능

- Copy 작업, 작업 재시도, 사용자 지정 플래그: 무료
- 같은 작업의 두 번째 대상(1:N): 무료
- Dry Run, Job History, Folder Compare: 무료
- Job Scheduling: PLUS
- Remote Control(Telegram, Slack, Discord): PLUS

PLUS 기능은 14일 무료 체험에 포함되어 있습니다. [가격](https://rcloneview.com/src/pricing.html)을 확인하세요.

## 다음 단계

영상이 클라우드에 올라가면 다시 다운로드하지 않고 [편집자의 Google Drive로 보낼](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview) 수 있습니다.

휴대폰으로 옮겨 둔 클립에는 RcloneView Mobile이 있습니다. 무료로 68개 클라우드에서 탐색 및 전송할 수 있고, PLUS는 스트리밍, 동기화, 사진 백업, 공간 확보를 더합니다. [어떤 앱인지](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud) 읽어 보거나 [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)에서 받으세요.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [rclone 문서: retries](https://rclone.org/docs/#retries-int) · [Google Workspace 관리자 고객센터: 저장용량 및 업로드 한도](https://support.google.com/a/answer/172541)

---

**관련 가이드:**

- [동기화 작업 만들기](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [작업 실행 및 관리](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [먼저 다운로드하지 않고 영상 편집자의 Google Drive로 원본 영상 보내기](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)
- [YouTube 채널의 원본 영상을 매일 밤 Backblaze B2나 Wasabi에 백업하기](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [GoPro 구독 대안: 휴대폰에 있는 클립을 내 클라우드에 백업하기](https://rcloneview.com/support/blog/gopro-subscription-alternative-back-up-clips-from-phone-to-your-cloud-rcloneview)

<CloudSupportGrid />
