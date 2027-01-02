---
slug: archive-finished-video-projects-free-up-editing-drive-rcloneview
title: "편집 드라이브가 꽉 찼나요? 완료한 영상 프로젝트를 클라우드에 보관하고 빠진 파일이 없는지 확인하기"
authors:
  - jay
description: "RcloneView로 완료한 영상 프로젝트를 Backblaze B2나 Google Drive에 보관하고, 양쪽을 비교한 뒤 클립 하나 잃지 않고 편집 드라이브를 비우세요."
keywords:
  - 편집 드라이브가 꽉 찼나요? 완료한 영상 프로젝트를 클라우드에 보관하고 빠진 파일이 없는지 확인하기
  - 영상 프로젝트 클라우드 보관
  - 편집 드라이브 용량 부족
  - 프로젝트가 끝난 뒤 원본 영상 처리 방법
  - 완료한 Premiere Pro 프로젝트 보관
  - Backblaze B2 영상 아카이브
  - Google Drive 원본 영상 아카이브
  - 영상 삭제 전 백업 확인
  - 로컬 폴더와 클라우드 비교
  - 편집용 SSD 공간 확보
tags:
  - RcloneView
  - video-production
  - archive
  - backblaze-b2
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 편집 드라이브가 꽉 찼나요? 완료한 영상 프로젝트를 클라우드에 보관하고 빠진 파일이 없는지 확인하기

:::tip[빠른 답변]

- 완료한 프로젝트 폴더를 Backblaze B2나 Google Drive에 복사하고, 왼쪽에만 있거나 다른 파일이 없어질 때까지 Folder Compare를 실행하고, 클립 하나를 테스트한 다음 로컬 폴더는 맨 마지막에 삭제하세요.
- 여섯 단계이며 터미널은 필요 없습니다. 프로젝트 폴더와 클라우드 로그인 정보 또는 B2 키를 준비하세요.
- Copy, Dry Run, Folder Compare는 무료입니다. 정해진 시간에 밤새 업로드를 실행하는 기능은 Job Scheduling (PLUS)입니다.

:::

영상은 공개됐고 클라이언트 승인도 끝났는데, 다음 편집에 써야 할 SSD에는 400 GB의 4K 영상이 그대로 남아 있습니다. 버리고 싶지는 않습니다. 꼭 지운 클립을 누군가 3월에 찾기 때문입니다. 그때 가서야 폴더의 절반이 업로드되지 않았다는 사실을 알게 되는 것도 곤란합니다.

<!-- truncate -->

## 시작하기 전에

- 편집용 컴퓨터에 설치된 **RcloneView 1.7 이상** (Windows, macOS 또는 데스크톱 환경이 있는 Linux).
- **완료한 프로젝트.** 폴더에 렌더링하거나 저장 중인 작업이 없어야 합니다.
- **다음 클라우드 중 한 곳의 여유 공간** (타사 정보는 2027년 1월 기준):

| | Backblaze B2 | Google Drive |
|---|---|---|
| 필요한 것 | 버킷, Application Key ID, Application Key ([Backblaze](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)) | 저장 공간이 충분히 남은 Google 계정 |
| 알아 둘 점 | 버킷과 키를 직접 관리합니다 | 사용자당 24시간 안에 750 GB까지 업로드할 수 있고, 파일 하나는 최대 5 TB입니다 ([Google](https://support.google.com/a/answer/172541)) |
| 적합한 용도 | 거의 열어 보지 않는 장기 보관 | 클라이언트나 공동 편집자와 공유하는 프로젝트 |

따라서 밀린 자료가 3 TB라면 연결 속도와 관계없이 Google Drive의 일일 업로드 한도를 네 번 모두 쓰게 됩니다.

## 1단계 — 프로젝트 전체를 한 폴더에 모으기

비교로 폴더가 잘 도착했다는 것은 증명할 수 있습니다. 하지만 음악 트랙이 처음부터 **Downloads**에 있었다는 사실은 알려 주지 못합니다.

1. 편집 프로그램에서 프로젝트를 열고 프로젝트 폴더 밖에 저장된 미디어(음악, 로고, 내레이션, 스톡 클립, LUT)를 찾습니다. 그 파일들을 폴더 안으로 복사하고 다시 연결합니다.
2. 프록시, 렌더 미리보기, 캐시 파일처럼 편집 프로그램이 다시 만들 수 있는 것은 삭제합니다. 카메라 원본, 프로젝트 파일, 최종 출력본은 남겨 둡니다.
3. 편집 프로그램을 닫고 나중에 검색할 수 있는 이름을 폴더에 붙입니다:

```text
E:\Projects\2026-11_lisbon-travel-vlog\
  01_footage\
  02_audio\
  03_graphics\
  04_project-files\
  05_final-export\
```

이제 누락된 미디어 없이 열리는 폴더 하나가 준비되었을 것입니다. 업로드 전 정리는 4단계에서 중요합니다. 폴더에 남아 있는 모든 것이 클라우드에도 있어야 하기 때문입니다.

## 2단계 — 클라우드 연결하기

1. **Remote** 탭에서 **New Remote**를 클릭합니다.
2. **Backblaze B2:** **Backblaze B2**를 선택하고 `ProjectArchive` 같은 **Remote name**을 입력한 뒤, Key ID는 **account**에, Application Key는 **key**에 넣고 **Add Remote**를 클릭합니다. 입력 화면은 [Backblaze B2 가이드](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)에서 볼 수 있습니다.
3. **Google Drive:** **Google Drive**를 선택하고 브라우저가 열리면 로그인합니다. 입력 화면에 rclone의 공용 client ID에 대한 경고가 나오면, 수 TB를 업로드하기 전에 [직접 client ID를 만드세요](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

이제 Explorer 창에서 리모트를 열 수 있을 것입니다.

## 3단계 — 미리보기 후 프로젝트 복사하기

**Sync**나 이동이 아니라 **Copy**를 사용하세요. Sync는 삭제까지 그대로 반영하므로, 나중에 로컬 폴더를 비우고 다시 동기화하면 보관본도 비워집니다.

1. 왼쪽 창에서 프로젝트 폴더를 엽니다. 오른쪽 창에서는 복사할 위치를 엽니다. 예: `ProjectArchive:my-videos/2026-11_lisbon-travel-vlog`. 폴더가 아직 없으면 오른쪽 클릭 메뉴의 **New Folder**를 사용합니다.
2. **Home** 탭에서 **Copy**를 클릭합니다. **Configure Storage**에서 **Source**가 편집 드라이브이고 **Destination**이 클라우드 폴더인지 확인합니다.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="RcloneView Sync 창의 Configure Storage 단계. Source, Destination, Add Destination과 함께 동기화가 대상 폴더의 기존 데이터를 삭제할 수 있다는 주황색 경고가 표시됨" class="img-large img-center" />

*두 클라우드 사이의 **Sync** 창입니다. 보관 작업 중에 이 주황색 경고가 보이면 창을 닫고 **Copy**를 클릭하세요.*

3. **Next**를 클릭해 **Advanced Settings**로 이동한 다음 **Dry run**을 클릭합니다.
4. 결과를 읽습니다. 전송 크기는 프로젝트 폴더 크기와 비슷해야 하고, 삭제될 파일 수는 0이어야 합니다.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="RcloneView의 Dry run 결과. 전송할 용량, 삭제될 파일 0개와 폴더 0개, 파일 수, See details 링크, Cancel과 Run 버튼이 표시됨" class="img-large img-center" />

5. **Run**을 클릭합니다.

이제 **Transfer** 탭에 클립이 보일 것입니다. 업로드가 중간에 끊기면 같은 복사를 다시 실행하세요. 끝난 파일은 건너뜁니다.

## 4단계 — 두 폴더 비교하기

"Completed"는 작업이 끝났다는 뜻입니다. Folder Compare는 양쪽을 파일 단위로 보여 줍니다.

1. 로컬 프로젝트 폴더를 왼쪽에, 클라우드 폴더를 오른쪽에 둔 채 **Home** 탭에서 **Compare**를 클릭합니다.
2. **Comparison Completed** 요약을 읽습니다.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="RcloneView의 Comparison Completed 창. Left Only 10 files, Right Only 0 files, Different Files 0 files, Identical Files 27 files로 표시됨" class="img-large img-center" />

**Left Only**와 **Different Files**는 모두 0이어야 합니다. 위 예시는 통과하지 못한 경우입니다. 파일 10개가 왼쪽에만 있고 다른 곳에는 없습니다.

3. 빠진 파일을 찾으려면 **Display** 옆의 **Show left-only files** 아이콘을 클릭합니다. 파일을 선택하고 **Copy →** 버튼을 클릭합니다.

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="RcloneView Compare 창. 오른쪽에 짝이 없는 음악과 사진 파일 옆에 초록색 화살표가 있고, 위쪽에 Use hashes for comparison 체크박스가 있음" class="img-large img-center" />

4. **Reload**를 클릭하고 숫자를 다시 읽습니다.

기본적으로 Folder Compare는 내용이 아니라 이름과 **크기**를 확인합니다. 다시 촬영할 수 없는 영상이라면 **Use hashes for comparison**도 선택하세요. 그러면 컴퓨터가 모든 로컬 파일을 읽어야 하므로 점심시간에 돌려 두세요. rclone은 B2에서 SHA1을, Google Drive에서 MD5를 지원하므로 여기서 다루는 두 클라우드 모두에서 작동합니다 ([rclone overview](https://rclone.org/overview/)).

이제 왼쪽에만 있는 파일 0개, 다른 파일 0개로 보일 것입니다. 나머지 아이콘은 [Compare 가이드](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)에서 설명합니다.

## 5단계 — 클립 하나를 다시 가져오기

1. 프로젝트 밖에 `E:\RestoreTest` 같은 폴더를 만들고 왼쪽 창에서 엽니다.
2. 클라우드 창에서 큰 카메라 파일 하나와 프로젝트 파일을 그 폴더로 끌어다 놓습니다. 서로 다른 리모트 사이에서 끌어다 놓으면 복사되므로 보관본은 그대로 유지됩니다.
3. 클립을 재생한 다음 프로젝트 파일이 열리는지 확인합니다.

이제 실제로 필요해지기 전에 복원 방법을 알게 되었습니다.

## 6단계 — 편집 드라이브 비우기

4단계가 왼쪽에만 있는 파일 0개, 다른 파일 0개로 끝났을 때만 진행하세요.

1. 로컬 창에서 프로젝트 폴더를 오른쪽 클릭합니다. 경로를 한 번 더 읽으세요. 클라우드가 아니라 편집 드라이브여야 합니다.
2. **Delete**를 클릭하고 확인합니다.

이제 경로 표시줄의 여유 공간이 늘어난 것이 보일 것입니다. 파일 탐색기나 Finder에서 삭제했다면 휴지통을 비워야 공간이 확보됩니다.

<RvCta title="프로젝트를 보관하고, 잘 도착했는지 증명하세요" subtitle="RcloneView는 완료한 프로젝트를 Backblaze B2나 Google Drive에 복사하고, 원본을 삭제하기 전에 빠진 파일을 모두 보여 줍니다." bullets={["Dry Run으로 복사 내용을 먼저 확인", "크기 또는 해시로 비교하는 Folder Compare, 무료", "Job Scheduling (PLUS)으로 야간 업로드"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 제대로 되었는지 확인

- 클라우드 폴더가 RcloneView에서 열리고 1단계와 같은 하위 폴더가 보입니다.
- **Transfer** 탭에서 복사가 **Success**로 표시되고, 그곳의 **Failed/Canceled** 필터에는 이 복사의 항목이 없습니다.
- 편집 드라이브의 공간이 다시 확보되었고 테스트 클립이 재생됩니다.

스프레드시트나 텍스트 파일에 프로젝트 이름, 날짜, 클라이언트, 클라우드 경로를 한 줄로 적어 두세요. 2년 뒤에는 폴더를 뒤지는 것보다 그 목록이 더 빠를 것입니다.

## 더 나아가기

- **밀린 자료를 밤에 업로드하기.** Copy 창에서 **Save to Jobs**를 사용한 다음 Job Scheduling (PLUS — 14일 무료 체험에 포함)으로 시간을 정하세요. Google Drive에 수 TB를 보관할 때는 매일 실행되는 작업이 전날 한도에 걸려 멈춘 곳부터 이어집니다. 그 시간에 RcloneView가 실행 중이어야 합니다. [스케줄링 가이드](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)를 참고하세요.
- **프록시는 드라이브에 두고 비교에서는 제외하기.** Folder Compare with Filter (PLUS)는 규칙에 따라 폴더를 건너뜁니다. `Proxies/`를 추가하면 더 이상 왼쪽에만 있는 파일로 집계되지 않습니다.

## 문제가 생기면

| 증상 | 원인 | 해결 방법 |
|---|---|---|
| 복사 후 **Left Only**가 0이 아님 | 일부 파일이 실패했거나 나중에 추가됨 | Compare 창에서 복사한 다음 **Reload** 클릭 |
| **Different Files**가 0이 아님 | 업로드 후 프로젝트를 다시 저장하거나 내보냄 | 편집 프로그램을 닫고, 복사를 다시 실행하고, 다시 비교 |
| **Google Drive daily upload limit reached** | 하루에 약 750 GB를 넘김 | 다음 날 복사를 다시 실행. [한도가 작동하는 방식](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview) |
| `can't copy - source file is being updated` | 렌더링이나 내보내기가 아직 파일을 쓰는 중 ([rclone 문서](https://rclone.org/local/)) | 끝날 때까지 기다린 뒤 복사를 다시 실행 |
| B2가 401 오류로 응답함 | Application Key ID 대신 계정 ID를 입력함 ([rclone 문서](https://rclone.org/b2/)) | 리모트를 편집해 **account**에 Key ID 입력 |

## FAQ

**클라우드에서 바로 프로젝트를 다시 열 수 있나요?** 먼저 로컬 드라이브로 다시 복사한다고 생각하세요. 대용량 영상을 인터넷으로 편집하는 것은 연결 상태에 좌우되며, 이 작업 방식은 그것에 의존하지 않습니다.

**차라리 오래된 영상을 삭제해야 할까요?** 누가 찾을 수 있는지를 기준으로 나누세요. 클라이언트 작업물과 재사용할 B-roll은 보관합니다. 아무도 다시 열지 않을 프로젝트의 NG 컷은 업로드 전에 지워도 됩니다.

**클라우드 사본 하나로 충분한가요?** 로컬 폴더를 삭제하면 그것이 유일한 사본이 됩니다. 다시 만들 수 없는 작업이라면 **Configure Storage**에서 **Add Destination**을 클릭해 같은 실행에서 두 번째 클라우드나 외장 드라이브로도 보내세요. 삭제하기 전에 대상마다 비교하세요.

## 무료 기능과 PLUS가 필요한 기능

- Backblaze B2와 Google Drive 리모트: 무료.
- Copy, 여러 대상, Dry Run: 무료.
- 크기 또는 해시로 비교하는 Folder Compare: 무료.
- Job Scheduling: PLUS.
- Folder Compare with Filter: PLUS.

PLUS 기능은 14일 무료 체험에 포함됩니다. [가격](https://rcloneview.com/src/pricing.html)을 확인하세요.

## 다음 단계

오늘 가장 큰 완료 프로젝트를 보관한 다음, 지금 편집 중인 프로젝트도 보호하세요: [매일 밤 새 영상 백업하기](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview).

보관한 클립을 휴대폰에서 찾아보려면 RcloneView Mobile을 사용하세요. 무료로 68개 클라우드를 탐색하고 전송할 수 있으며, PLUS는 스트리밍, 동기화, 사진 백업, 공간 확보를 더합니다. [앱이 하는 일](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)을 살펴보거나 [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)에서 받으세요.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [Google: 저장용량 및 업로드 한도](https://support.google.com/a/answer/172541) · [Backblaze: 앱 키](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) · [rclone: 클라우드 스토리지 시스템 개요](https://rclone.org/overview/) · [rclone: Backblaze B2](https://rclone.org/b2/)

---

**관련 가이드:**

- [폴더 내용 비교하기](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [원격 스토리지를 즉시 동기화하기](https://rcloneview.com/support/howto/rcloneview-basic/synchronize-remote-storages)
- [YouTube 채널 원본 영상을 매일 밤 백업하기](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [영상 편집자의 Google Drive로 원본 영상 보내기](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)
- [Google Drive의 일일 750 GB 업로드 한도 설명](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)

<CloudSupportGrid />
