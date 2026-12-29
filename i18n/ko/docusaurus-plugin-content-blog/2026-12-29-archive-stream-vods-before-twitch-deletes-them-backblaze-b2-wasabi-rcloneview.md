---
slug: archive-stream-vods-before-twitch-deletes-them-backblaze-b2-wasabi-rcloneview
title: "Twitch가 VOD를 삭제한 뒤에도 방송 보관하기: 로컬 녹화를 Backblaze B2나 Wasabi에 아카이브하기"
authors:
  - steve
description: "Twitch는 일정 기간이 지나면 VOD를 삭제합니다. RcloneView로 로컬 방송 녹화를 Backblaze B2나 Wasabi에 보관하고, 확인한 다음 게임 드라이브를 비우세요."
keywords:
  - "Twitch가 VOD를 삭제한 뒤에도 방송 보관하기: 로컬 녹화를 Backblaze B2나 Wasabi에 아카이브하기"
  - "Twitch VOD 보관"
  - "Twitch VOD 보관 기간"
  - "방송 녹화 클라우드 백업"
  - "방송 녹화 Backblaze B2 저장"
  - "방송 녹화 Wasabi"
  - "Cloudflare R2 영상 아카이브"
  - "게임 드라이브 녹화 파일 정리"
  - "대용량 MKV 파일 B2 업로드"
  - "삭제 전 클라우드 백업 확인"
tags:
  - RcloneView
  - backblaze-b2
  - wasabi
  - video-production
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Twitch가 VOD를 삭제한 뒤에도 방송 보관하기: 로컬 녹화를 Backblaze B2나 Wasabi에 아카이브하기

:::tip[빠른 답변]

- 방송하면서 로컬에 녹화하고, 복사 작업으로 녹화 폴더를 Backblaze B2나 Wasabi 버킷에 복사하고, Folder Compare로 확인한 다음 로컬 파일을 삭제하세요.
- 다섯 단계이며 터미널은 쓰지 않습니다. 버킷 키와 녹화 폴더를 준비하세요. RcloneView는 이미 디스크에 있는 파일을 업로드하며, Twitch에서 다운로드하지는 않습니다.
- 복사 작업, Upload concurrency, Dry Run, Folder Compare는 무료입니다. 정해진 시간에 업로드하는 기능은 Job Scheduling (PLUS)입니다.

:::

일주일에 나흘 밤 방송을 하고, 방송할 때마다 게임이 있는 드라이브에 거대한 녹화 파일이 하나씩 더 쌓입니다. 드라이브는 가득 찼고, 지난달 VOD는 채널에서 사라지고 있으며, 언젠가 하이라이트 영상을 편집할 때 원본이 있으면 좋겠습니다.

<!-- truncate -->

## Twitch는 VOD를 얼마나 보관하나

**Store past broadcasts**가 켜져 있으면 Twitch는 각 방송을 제한된 기간 동안 저장합니다. [Streamlabs 가이드](https://streamlabs.com/content-hub/post/how-to-watch-old-twitch-streams)에 나온 기간은 다음과 같습니다(2026년 12월 기준).

| 계정 | VOD 보관 기간 |
|---|---|
| 일반 사용자 | 7일 |
| 제휴(Affiliate) | 14일 |
| 파트너, Turbo 또는 Prime | 60일 |

그 후 VOD는 삭제되며, 같은 가이드는 영영 사라진다고 말합니다. 그래서 방송하면서 로컬에 녹화할 것을 권합니다. 규칙은 바뀔 수 있으니 자신의 계정에 적용되는 내용은 [Twitch 도움말 페이지](https://help.twitch.tv/s/article/video-on-demand)에서 확인하세요.

## 시작하기 전에

- **녹화 폴더**: 예를 들면 `D:\Recordings`입니다. Streamlabs Desktop에서는 Settings → Output → Recording에서 위치를 확인할 수 있습니다. Twitch의 자체 도구로 저장한 VOD도 같은 폴더에 넣어도 됩니다.
- **비공개 버킷과 그 키**: 다음 제공업체 중 하나에서 준비합니다.

| 제공업체 | 필요한 것 | 얻는 곳 |
|---|---|---|
| Backblaze B2 | Application Key ID, Application Key | [Backblaze 앱 키](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) |
| Wasabi | 액세스 키, 시크릿 키, 버킷 리전의 엔드포인트 | [Wasabi 액세스 키](https://docs.wasabi.com/docs/creating-a-new-access-key), [리전 엔드포인트](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions) |
| Cloudflare R2 | 액세스 키, 시크릿 키, 계정 엔드포인트 | [R2 자격 증명 가이드](https://rcloneview.com/support/howto/cloud-storage-setting/cloudflare-r2-credential) |

- **RcloneView 1.7 이상**: 방송용 PC에 설치합니다. Windows, macOS 또는 데스크톱 환경이 있는 Linux를 지원합니다.
- **첫 업로드에 쓸 시간.** 밀린 녹화는 여러 시간이 걸릴 수 있으니 쉬는 날로 계획하세요.

## 1단계 — 버킷 연결하기

1. **Remote** 탭에서 **New Remote**를 클릭하고 제공업체를 검색합니다.
2. **Remote name**에 `StreamArchive` 같은 이름을 입력합니다.
3. 키를 입력합니다.
   - **Backblaze B2:** Key ID는 **account**에, Application Key는 **key**에 넣습니다. 계정 ID는 쓰지 마세요. rclone 문서에 따르면 그 경우 B2가 401 오류로 응답합니다([rclone B2](https://rclone.org/b2/)).
   - **Wasabi 또는 Cloudflare R2:** 액세스 키, 시크릿 키, 엔드포인트를 입력합니다.
4. **Add Remote**를 클릭합니다.

이제 Explorer 패널에서 리모트를 열면 버킷이 폴더로 보여야 합니다. 입력 양식은 [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) 가이드와 [S3 호환](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3) 가이드에 있습니다.

## 2단계 — 업로드 전에 녹화 파일 이름 짓고 정리하기

첫 업로드 전에 하세요. 복사 작업은 경로와 이름으로 파일을 알아봅니다. 나중에 녹화 파일의 이름을 바꾸면 파일 전체가 새 이름으로 다시 올라가고, 예전 파일은 버킷에 그대로 남습니다.

1. 달마다 폴더를 하나씩 만들고 녹화 파일을 옮깁니다.
2. 1년 뒤에도 검색할 수 있는 이름을 각 파일에 붙입니다.

```text
Recordings/
  2026-12/
    2026-12-20_elden-ring_part-04.mkv
    2026-12-22_just-chatting_christmas-qna.mkv
```

이제 버킷에서 그대로 둘러봐도 좋을 폴더 구조가 되어 있어야 합니다. 복사는 이 구조를 그대로 유지합니다.

## 3단계 — 복사 작업 만들기

**Sync**가 아니라 **Copy**를 선택하세요. 로컬 녹화를 삭제할 예정인데, Sync라면 그에 맞춰 버킷에서도 삭제합니다.

1. 한 패널에서 `D:\Recordings`를, 다른 패널에서 버킷(예: `StreamArchive:my-streams/recordings`)을 엽니다.
2. **Home** 탭에서 **Copy**를 클릭합니다. **Configure Storage**에서 **Source**가 로컬 폴더이고 **Destination**이 버킷인지 확인합니다.
3. **Next**를 클릭해 **Advanced Settings**를 열고 **Upload concurrency (backend)** 항목을 찾습니다. 파일 하나를 몇 조각으로 나눠 동시에 업로드할지 이 작업에만 적용되도록 정합니다. 아래 표를 참고하세요.
4. **Save to Jobs**를 클릭하고 작업 이름을 `stream-archive`처럼 지정합니다.

이제 **Job Manager**에 `stream-archive`가 보여야 합니다. 다른 필드는 [동기화 작업 만들기](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)에서 설명합니다.

이 조각들은 메모리에서 대기하므로 게임도 함께 돌리는 PC에서는 중요합니다. 사용량은 **Number of file transfers** × 업로드 동시성 × 청크 크기입니다. rclone 기본값으로는 다음과 같습니다(2026년 12월 기준).

| 백엔드 | 기본값 | 큰 파일의 최대 메모리 |
|---|---|---|
| Backblaze B2 ([문서](https://rclone.org/b2/)) | 전송 4개 × 조각 4개 × 96 MiB | 약 1.5 GiB |
| Wasabi, R2 ([S3 문서](https://rclone.org/s3/)) | 전송 4개 × 조각 4개 × 5 MiB | 약 80 MiB, 매우 큰 파일은 그 이상 |

PC가 버벅거리면 **Number of file transfers**를 `1`이나 `2`로 설정하세요. 메모리에 여유가 있고 업로드 회선이 꽉 차지 않았다면 **Upload concurrency (backend)** 값을 `8`로 올려 도움이 되는지 확인해 보세요.

## 4단계 — 미리 본 다음 업로드하기

1. 먼저 녹화 프로그램을 멈춥니다. rclone은 읽는 도중에 바뀌는 파일을 거부합니다.
2. **Job Manager**에서 `stream-archive`를 선택하고 **Dry run**을 클릭합니다. 미리보기에 전송할 용량과 파일 수가 표시됩니다. 삭제 수는 0이어야 합니다.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="7 MB가 전송되고 파일 0개와 디렉터리 0개가 삭제되며 파일 10개 중 10개가 대상임을 보여 주고 See details 링크와 Cancel, Run 버튼이 있는 RcloneView Dry run 결과" class="img-large img-center" />

3. **Run**을 클릭합니다.

이제 **Transfer** 탭에 각 녹화 파일과 진행률이 보여야 합니다. 스크린샷은 두 클라우드 사이의 작은 Sync이며, 실제 용량은 훨씬 클 것입니다. 업로드가 중단되면 작업을 다시 실행하세요. 이미 완전히 도착한 파일은 건너뜁니다.

## 5단계 — 비교한 다음 게임 드라이브 비우기

작업이 끝났다는 것은 좋은 신호입니다. 하지만 원본을 삭제하기 전에 봐야 할 것은 비교 결과입니다.

1. 왼쪽에 `D:\Recordings\2026-12`를, 오른쪽에 버킷의 같은 폴더를 엽니다.
2. **Home** 탭에서 **Compare**를 클릭합니다.

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="두 폴더가 나란히 있고 왼쪽에만 있는 파일은 초록색 화살표로, 일치하는 파일은 등호로 표시되며 목록 위에 Copy와 삭제 버튼이 있는 RcloneView Compare 창" class="img-large img-center" />

3. 초록색 화살표는 버킷에 없는 녹화 파일을 표시합니다. 그 파일들을 선택하고 **Copy →** 버튼을 클릭합니다.
4. Compare는 파일을 크기로 비교합니다. 더 엄격하게 확인하려면 **Use hashes for comparison**을 선택하세요. 모든 로컬 파일을 끝까지 읽어야 하므로 시간이 더 걸립니다.
5. 빠지거나 다른 파일이 없으면 왼쪽에서 녹화 파일을 선택하고 왼쪽의 휴지통 아이콘을 클릭합니다. 이 삭제는 되돌릴 수 없으니 로컬 쪽인지 꼭 확인하세요.

이제 게임 드라이브의 공간이 돌아왔고, 버킷에는 모든 파일이 그대로 있어야 합니다. 각 아이콘의 의미는 [비교 가이드](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)에서 설명합니다.

## 제대로 되었는지 확인하기

1. 삭제하기 전에 **Comparison Completed** 요약을 읽습니다. **Left Only: 0 files**와 **Different Files: 0 files**여야 합니다.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Left Only 10개, Right Only 0개, Different Files 0개, Identical Files 27개를 보여 주는 RcloneView의 Comparison Completed 요약" class="img-large img-center" />

이 예시는 아직 삭제하면 안 되는 상태입니다. **Left Only: 10 files**는 반대쪽에 사본이 없는 파일이 10개라는 뜻입니다.

2. **Job Manager**에서 작업 옆의 **History** 아이콘을 클릭합니다. **Status**가 **Completed**여야 합니다.
3. 버킷에서 녹화 파일 하나를 다른 폴더로 다운로드해 중간 부분을 1분 정도 재생해 봅니다.

<RvCta title="끝난 방송을 게임 드라이브에서 옮기세요" subtitle="RcloneView는 녹화 파일을 Backblaze B2, Wasabi 또는 Cloudflare R2에 복사하고, 삭제하기 전에 빠진 파일을 보여 줍니다." bullets={["복사 작업은 버킷의 파일을 삭제하지 않음", "Folder Compare는 무료", "정해진 시간에 업로드 (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 더 활용하기

- **자는 동안 업로드하세요.** Job Scheduling (PLUS — 14일 무료 체험에 포함)은 방송하지 않는 시간에 매일 작업을 실행합니다. 그 시간에 RcloneView가 실행 중이어야 합니다. 화면은 [예약 가이드](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)에 있습니다.
- **Discord로 알림을 받으세요.** Remote Control (PLUS)은 작업 알림을 Discord 다이렉트 메시지로 보내 줍니다. [Discord 튜토리얼](https://rcloneview.com/support/tutorials/discord-remote-control)을 따라 하세요.

## 문제가 생겼을 때

| 증상 | 원인 | 해결 방법 |
|---|---|---|
| `can't copy - source file is being updated` | 녹화 파일이 아직 기록되는 중임([rclone 문서](https://rclone.org/local/)) | 녹화를 멈추고 작업을 다시 실행합니다 |
| B2가 401로 응답함 | **account**에 Application Key ID 대신 계정 ID가 들어 있음 | 리모트를 편집합니다. [Backblaze B2 업로드 오류 해결하기](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview)를 참고하세요 |
| Wasabi 리모트는 연결되지만 버킷이 열리지 않음 | 엔드포인트가 다른 리전의 것임 | 버킷 리전의 엔드포인트를 입력합니다. [Wasabi 동기화 오류 해결하기](https://rcloneview.com/support/blog/fix-wasabi-sync-errors-rcloneview)를 참고하세요 |
| 업로드 중 게임이나 방송이 끊김 | 작업이 메모리와 업로드 회선을 사용하고 있음 | 방송이 끝난 뒤 업로드하거나 **Number of file transfers**를 낮춥니다 |
| 같은 녹화가 버킷에 두 번 있음 | 업로드 후 이름을 바꾸거나 옮김 | 버킷에서 예전 사본을 삭제하고, 앞으로는 업로드 전에 이름을 바꿉니다(2단계) |

## FAQ

**RcloneView가 Twitch에서 VOD를 바로 저장할 수 있나요?** 아니요. RcloneView는 디스크에 있는 파일을 다룹니다. 로컬에 녹화하거나, 만료되기 전에 Twitch의 도구로 자신의 VOD를 다운로드한 뒤 그 파일을 보관하세요.

**아카이브를 두 곳에 둘 수 있나요?** 네. **Configure Storage**의 **Add Destination**을 사용하면 작업 하나로 B2와 Wasabi에 보낼 수 있습니다. 무료입니다.

## 무료 기능과 PLUS가 필요한 기능

- B2, Wasabi, R2 리모트: 무료.
- 복사 작업, 여러 대상, Upload concurrency, Dry Run, Job History: 무료.
- Folder Compare(해시 사용 여부와 관계없이): 무료.
- Job Scheduling: PLUS.
- Discord용 Remote Control: PLUS.

PLUS 기능은 14일 무료 체험에 포함됩니다. [가격](https://rcloneview.com/src/pricing.html)을 확인하세요.

## 다음 단계

밀린 녹화를 한 달씩 처리하세요. 복사하고, 비교하고, 삭제하면 됩니다. YouTube 영상도 편집한다면 [매일 밤 촬영본 백업](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)에서 예약과 이메일 보고서를 설정하는 방법을 볼 수 있습니다.

RcloneView Mobile은 같은 버킷을 휴대폰에서 엽니다. 무료로 68개 클라우드를 탐색하고 전송할 수 있으며, PLUS는 스트리밍, 동기화, 사진 백업, 공간 확보를 더합니다. [RcloneView Mobile이 하는 일](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)을 읽어 보거나 [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)에서 받으세요.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [Streamlabs: 지난 Twitch 방송 보는 방법](https://streamlabs.com/content-hub/post/how-to-watch-old-twitch-streams) · [rclone: Backblaze B2](https://rclone.org/b2/) · [rclone: S3 스토리지 제공업체](https://rclone.org/s3/) · [rclone: 로컬 파일 시스템](https://rclone.org/local/)

---

**관련 가이드:**

- [폴더 내용 비교하기](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [동기화 작업 만들기](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [YouTube 채널 원본 촬영본을 매일 밤 백업하기](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [집에서 하는 3-2-1 백업: NAS와 클라우드 하나](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [영상 편집자에게 촬영본 전달하기](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)

<CloudSupportGrid />
