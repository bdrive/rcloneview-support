---
slug: hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview
title: "먼저 다운로드하지 않고 영상 편집자의 Google Drive로 원본 영상 보내기 — Dropbox나 NAS에서 바로 복사"
authors:
  - jay
description: "먼저 다운로드하지 않고 원본 영상을 편집자의 Google Drive로 보내세요. RcloneView에서 Dropbox나 Synology NAS의 클립을 공유 폴더로 바로 끌어다 놓으면 됩니다."
keywords:
  - 먼저 다운로드하지 않고 영상 편집자의 Google Drive로 원본 영상 보내기
  - 편집자 Google Drive로 대용량 영상 파일 보내기
  - 다운로드 없이 Dropbox에서 Google Drive로 복사
  - 영상 편집자와 원본 영상 공유
  - NAS에서 Google Drive 공유 폴더로 복사
  - Google Drive 공유 문서함 업로드 rclone
  - 클라우드 간 영상 파일 전송
  - Google Drive 750 GB 일일 업로드 한도 영상
  - RcloneView 클라우드 간 드래그 앤 드롭
tags:
  - RcloneView
  - video-production
  - google-drive
  - dropbox
  - cloud-to-cloud
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 먼저 다운로드하지 않고 영상 편집자의 Google Drive로 원본 영상 보내기 — Dropbox나 NAS에서 바로 복사

:::tip[빠른 답변]

- 편집자가 공유한 Google Drive 폴더를 RcloneView에 리모트로 추가하고, 다른 패널에서 Dropbox나 NAS를 연 뒤 클립을 끌어다 놓으세요. RcloneView는 리모트에서 리모트로 바로 복사하므로, 로컬에 다운로드했다가 다시 업로드하는 과정이 없습니다.
- 6단계, 터미널 불필요. 필요한 것: 편집자가 내 Google 계정에 폴더를 공유(편집 권한)해 둘 것, Dropbox 또는 NAS 로그인 정보, RcloneView 1.7 이상.
- 드래그 앤 드롭 복사, Transfer 탭, 일일 한도 도달 시 중지는 무료입니다. "편집자에게 보낼" 폴더를 정해진 시간마다 다시 보내려면 Job Scheduling (PLUS)이 필요합니다.

:::

촬영을 마쳤고, A캠과 B캠 카드는 이미 Dropbox나 Synology NAS로 옮겨 두었습니다. 편집자는 자신의 Google Drive에서 작업합니다. 흔한 방법은 여유 공간도 없는 노트북에 200 GB의 클립을 다운로드한 다음, 다시 업로드하면서 브라우저 탭이 밤새 버텨 주기를 바라는 것입니다.

<!-- truncate -->

## 시작하기 전에

- **편집자의 공유 폴더.** 공유는 RcloneView가 아니라 Google Drive에서 합니다. 편집자가 `Incoming – Episode 42` 같은 폴더를 내가 로그인할 Google 계정과 공유하고 **Editor** 권한을 주어야 합니다([Google 공유 도움말](https://support.google.com/drive/answer/2494822)). Viewer 권한으로는 폴더를 볼 수는 있지만 복사해 넣을 수는 없습니다.
- **소스.** Dropbox 계정, 또는 같은 네트워크에 있고 DSM에서 WebDAV, SMB 또는 SFTP를 켜 둔 Synology NAS.
- Windows, macOS 또는 Linux용 **RcloneView 1.7 이상**. 아래에서 설명하는 일일 한도 중지 기능은 1.7에서 추가되었습니다.
- **시간.** 설정은 몇 분이면 됩니다. 복사 자체는 업로드 대역폭에 따라 달라집니다. 데이터는 소스에서 내 컴퓨터의 연결을 거쳐 Google로 가므로, Transfer 탭에 Success가 표시될 때까지 컴퓨터를 켜 두세요.

## 1단계 — 영상 소스 연결

1. **+ New Remote**를 클릭합니다.
2. Dropbox라면 **Provider** 탭에서 **Dropbox**를 고르고, **Options**는 건너뛴 뒤 **Save**를 클릭하고 열리는 브라우저 페이지에서 로그인합니다.
3. Synology NAS라면 RcloneView의 자동 감지로 NAS를 목록에 띄우고 **WebDAV**(기본값)를 선택한 다음, URL, 포트, DSM 사용자 이름과 비밀번호를 입력합니다. 모든 항목은 [Synology NAS 튜토리얼](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)에 있습니다.

이제 Explorer 패널에 새 리모트와 영상 폴더 목록이 보입니다.

## 2단계 — 편집자의 폴더를 "Shared with me" 리모트로 추가

다른 사람이 소유한 폴더는 내 My Drive에 있지 않으므로 일반 Google Drive 리모트에는 보이지 않습니다. 대신 "Shared with me" 목록을 읽는 두 번째 Google Drive 리모트를 만드세요.

1. **+ New Remote**를 클릭하고 **Provider** 탭에서 **Google Drive**를 선택합니다.
2. 알아보기 쉬운 이름을 붙입니다. 예: `editor-shared`.
3. **Options** 탭에서 **Show advanced options**를 클릭하고 `shared_with_me`를 찾아 **true**로 설정합니다.
4. **Save**를 클릭하고 편집자가 폴더를 공유한 Google 계정으로 로그인합니다.

이제 새 리모트의 최상위에 편집자의 폴더가 보입니다. rclone은 이 옵션이 공유 항목의 목록 보기와 공유 항목으로의 복사 모두에 쓰인다고 문서화하고 있습니다([rclone Google Drive 문서](https://rclone.org/drive/)). [Auto Login 가이드](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)에도 같은 Advanced Options 화면이 나옵니다.

New Remote에 rclone의 공유 클라이언트 ID가 느리거나 403을 반환할 수 있다는 안내가 표시되면, 대용량 작업을 보내기 전에 **How to create your own client ID**를 따라 하세요. [자체 클라이언트 ID 가이드](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)에서 단계별로 설명합니다.

## 3단계 — 소스와 대상을 나란히 열기

1. 왼쪽 패널에서 Dropbox 또는 NAS 리모트를 열고 촬영 폴더(예: `2026/Episode-42/RAW`)로 이동합니다.
2. 오른쪽 패널에서 **+** 탭을 클릭하고 `editor-shared`를 선택한 뒤 편집자의 수신 폴더를 엽니다.
3. 패널이 원하지 않는 방향으로 쌓여 있으면 **Settings > Layout**에서 바꿉니다.

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="Windows의 RcloneView에서 두 Explorer 패널을 나란히 연 화면: 왼쪽은 Google Drive 루트, 오른쪽은 다른 리모트의 폴더 목록" class="img-large img-center" />

이제 한쪽에는 클립이, 다른 쪽에는 편집자의 (아마 비어 있는) 폴더가 보입니다.

## 4단계 — 클립 선택

1. 첫 번째 클립을 클릭한 다음 마지막 클립을 **Shift + Click**하여 범위를 선택합니다.
2. **Ctrl + Click**으로 개별 파일을 추가하거나 빼세요. 예를 들어 보내고 싶지 않은 손상된 테이크를 뺄 수 있습니다.
3. 보내기 전에 총량을 확인하려면 선택 항목을 오른쪽 클릭하고 **Get Size**를 고릅니다.

이제 선택한 파일이 강조 표시되고, **Get Size** 후에는 편집자가 받게 될 총량이 보입니다.

## 5단계 — 편집자의 폴더로 끌어다 놓기

1. 왼쪽 패널에서 선택 항목을 끌어 오른쪽 패널에 놓습니다.
2. 서로 다른 두 리모트 사이의 드래그는 항상 **Copy**이므로 Dropbox나 NAS에서는 아무것도 삭제되지 않습니다.
3. 항목을 대상 폴더로 복사할지 묻는 대화 상자에서 확인합니다.

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-01.png" alt="RcloneView의 확인 대화 상자: Are you sure you want to copy 6 items to 2025 Summer? 문구와 체크된 Confirm drag and drop 체크박스" class="img-large img-center" />

이제 창 아래쪽 **Transfer** 탭에 새 Copy 행이 나타납니다. 다음부터 대화 상자를 건너뛰려면 **Confirm drag and drop** 체크를 해제하세요. **Settings > General settings**에서 다시 켤 수 있습니다.

## 6단계 — Transfer 탭 지켜보기

**Transfer** 탭에는 복사의 진행률, 속도, 파일 수와 크기, 그리고 취소용 ✕가 표시됩니다. 각각 몇 기가바이트인 한 시간짜리 녹화본은 시간이 걸리니 그대로 두세요. 탐색기 전송을 실수로 취소했다면 **Retry** 버튼이 생깁니다.

## 제대로 되었는지 확인

1. **Transfer** 탭에서 Copy 행이 **Success**와 100%를 표시할 때까지 기다립니다.
2. 오른쪽 패널에서 F5(Mac에서는 Cmd+R)를 눌러 편집자의 폴더를 새로 고칩니다.
3. 그곳에서 복사된 클립을 선택하고 오른쪽 클릭 후 **Get Size**를 골라, 4단계에서 기록한 총량과 비교합니다.

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-02.png" alt="RcloneView에서 드래그 앤 드롭 복사가 끝난 뒤: 대상 패널에 복사된 사진이 표시되고 Transfer 탭에 파일별 행과 함께 Success 100% 상태의 Copy 작업이 보임" class="img-large img-center" />

크기가 일치하면 편집자에게 알리세요. 편집자는 평소처럼 자신의 Google Drive에서 폴더를 열면 되고, RcloneView는 필요 없습니다.

<RvCta title="클라우드 간 영상 전달" subtitle="두 패널 사이로 끌어다 놓아 Dropbox나 NAS의 클립을 편집자의 공유 Google Drive 폴더로 복사하세요." bullets={["리모트 간 드래그는 이동이 아니라 항상 복사", "Google 일일 업로드 한도에서 깔끔하게 중지", "Windows, macOS, Linux에서 무료"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Google Drive 일일 업로드 한도

2026년 12월 기준, Google은 사용자당 24시간 안에 Drive로 750 GB까지 업로드 및 복사를 허용합니다([Google Drive 한도](https://support.google.com/a/answer/172541)). 이 한도는 복사를 수행하는 계정, 즉 내 계정에 적용됩니다. 6K 영상 한 시즌 분량이면 이 한도를 넘을 수 있습니다.

버전 1.7부터 RcloneView는 며칠씩 재시도하는 대신 이 시점에서 "Google Drive daily upload limit reached"와 함께 작업을 중지합니다. 한도가 초기화된 뒤 같은 복사를 다시 실행하면 이미 복사된 파일은 건너뛰고 나머지만 올라갑니다. 한도를 우회하는 설정은 없으므로, 대용량 전달은 이틀에 걸쳐 계획하세요. 자세한 내용은 [750 GB 한도](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)에 관한 글을 참고하세요.

## 더 나아가기

며칠마다 편집자에게 새 소재를 보낸다면, NAS의 `to-editor` 폴더에 넣어 두고 그 폴더에서 `editor-shared`로 가는 저장된 Copy 작업으로 만드세요([동기화 작업 만들기](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)). 저장된 작업을 수동으로 실행하는 것은 무료이며, **Dry Run**으로 무엇이 복사될지 먼저 볼 수 있습니다. **Job Scheduling** (PLUS — 14일 무료 체험에 포함)을 쓰면 매시간 또는 매일 밤 자동으로 실행되고, **Email Notifications**로 완료 알림을 받을 수 있습니다. 자체 SMTP 서버를 쓰면 무료이고, 메일 설정이 필요 없는 RcloneView Email Relay는 PLUS입니다.

## 실패할 때

| 증상 | 원인 | 해결 |
|---|---|---|
| `editor-shared`에 편집자의 폴더가 보이지 않음 | 리모트에 `shared_with_me`가 설정되지 않았거나, 편집자가 공유한 계정과 다른 Google 계정으로 로그인함 | 리모트를 편집해 `shared_with_me`를 **true**로 설정하고 올바른 계정으로 다시 인증 |
| 폴더는 보이지만 Transfer 탭에서 파일이 실패함 | Viewer 권한만 있음 | 편집자에게 Google Drive에서 내 권한을 Editor로 바꿔 달라고 한 뒤 다시 드래그 |
| "Google Drive daily upload limit reached" | 사용자당 하루 750 GB 할당량에 도달 | 초기화될 때까지 기다린 뒤 복사를 반복. 복사된 파일은 건너뜀([자세히](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)) |
| Google Drive에서 목록이 느리거나 403 오류 | 리모트가 rclone의 공유 클라이언트 ID를 사용 | 자체 클라이언트 ID 만들기([가이드](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)) |
| NAS 리모트에 **Sign-in failed** | NAS가 비밀번호를 거부함. RcloneView는 IP 차단을 막기 위해 재시도를 멈춤 | **Edit Remote**를 클릭해 비밀번호를 고친 뒤 **Retry**([NAS 연결 오류](https://rcloneview.com/support/blog/fix-synology-nas-detection-connection-errors-rcloneview)) |

## FAQ

**클립을 먼저 컴퓨터로 다운로드해야 하나요?** 아니요. RcloneView는 한 번에 한 리모트에서 다른 리모트로 복사합니다. 데이터는 제3자 서버가 아니라 내 컴퓨터의 인터넷 연결을 거쳐 가므로, 복사가 끝날 때까지 컴퓨터를 온라인 상태로 두세요.

**편집자도 RcloneView 계정이나 앱이 필요한가요?** 아니요. 편집자는 Google Drive에서 폴더를 공유하고 평소처럼 작업합니다.

**Dropbox와 NAS에서 한 번에 보낼 수 있나요?** 소스마다 한 번씩, 두 번 드래그하세요. 두 복사는 Transfer 탭에 별도의 행으로 표시됩니다.

## 무료 기능과 PLUS가 필요한 기능

- 리모트 추가, 듀얼 패널 Explorer, 리모트 간 드래그 앤 드롭 복사: 무료
- Transfer 탭, 취소된 전송의 Retry, 일일 한도 중지: 무료
- 수동으로 실행하는 저장된 Copy 작업과 Dry Run: 무료
- Job Scheduling: PLUS
- Email Notifications: 자체 SMTP 서버로는 무료, RcloneView Email Relay는 PLUS

PLUS 기능은 14일 무료 체험에 포함되어 있습니다. [가격](https://rcloneview.com/src/pricing.html)을 확인하세요.

## 다음 단계

정기적인 전달이라면 [동기화 작업 만들기](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)로 복사를 작업으로 저장하세요. 휴대폰으로 B롤을 찍나요? RcloneView Mobile은 68개 클라우드에서 무료로 탐색 및 전송할 수 있고, PLUS로 스트리밍, 동기화, 사진 백업, 공간 확보를 더합니다: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) — [휴대폰용 RcloneView Mobile](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)을 참고하세요.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [Google Drive 저장 용량 및 업로드 한도](https://support.google.com/a/answer/172541) · [Google Drive에서 파일 공유하기](https://support.google.com/drive/answer/2494822) · [rclone Google Drive 백엔드 (`shared_with_me`)](https://rclone.org/drive/)

---

**관련 가이드:**

- [RcloneView로 파일 관리하기](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage)
- [RcloneView와 손쉬운 Synology NAS 연동](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [매일 밤 YouTube 채널의 원본 영상을 Backblaze B2 또는 Wasabi에 백업하기](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [Google Drive 공유 문서함 관리 — RcloneView로 파일 동기화 및 백업](https://rcloneview.com/support/blog/manage-google-drive-shared-with-me-rcloneview)
- [Google Drive 일일 업로드 한도 설명](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)

<CloudSupportGrid />
