---
slug: copy-vs-sync-vs-move-cloud-files-explained-rcloneview
title: "Copy vs Sync vs Move: 파일을 삭제하는 것은 어느 쪽일까? (클라우드 백업 기초)"
authors:
  - morgan
description: "Copy vs Sync vs Move: Copy는 아무것도 삭제하지 않고, Sync는 대상에서, Move는 소스에서 삭제합니다. RcloneView의 Dry run으로 먼저 미리 확인하세요."
keywords:
  - "Copy vs Sync vs Move: 파일을 삭제하는 것은 어느 쪽일까? (클라우드 백업 기초)"
  - "클라우드 백업 copy sync 차이"
  - "동기화하면 파일이 삭제되나요"
  - "rclone copy vs sync"
  - "동기화로 파일이 삭제됨"
  - "클라우드 백업 기초"
  - "Google Drive에서 OneDrive로 백업"
  - "rclone move vs copy"
  - "dry run 클라우드 동기화"
  - "RcloneView copy 작업"
tags:
  - RcloneView
  - sync
  - copy
  - backup
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Copy vs Sync vs Move: 파일을 삭제하는 것은 어느 쪽일까? (클라우드 백업 기초)

:::tip[빠른 답변]

- **Copy**는 아무것도 삭제하지 않습니다. **Sync**는 소스에 없는 파일을 대상에서 삭제합니다. **Move**는 파일이 도착하고 나면 소스에서 삭제합니다.
- 백업에는 **Copy**를 쓰세요. 아래 안내는 Google Drive와 OneDrive로 터미널 없이 다섯 단계로 진행하며, 실제로 무언가 일어나기 전에 Sync가 무엇을 삭제할지 보여 줍니다.
- Copy, 단방향 Sync, Dry run은 Free입니다. 변경되거나 삭제된 모든 파일의 이전 버전을 보관하는 기능은 Keep old versions(PLUS)입니다.

:::

Google Drive 사진의 두 번째 사본을 OneDrive에 두고 싶은데, 모두 "내 파일을 저쪽에 넣기"처럼 들리는 세 가지 작업이 제시됩니다. 잘못 고르면 한쪽을 정리한 일이 다른 쪽의 백업까지 비울 수 있습니다. 이 글은 어떤 작업이 무엇을 삭제하는지 보여 주고, 작은 폴더로 하나씩 직접 해 보게 합니다.

<!-- truncate -->

## 파일을 삭제하는 것은 어느 쪽인가요?

| | Copy | Sync(단방향) | Move |
|---|---|---|---|
| 소스의 새 파일 | 대상에 추가 | 대상에 추가 | 대상에 추가 |
| 소스에서 변경된 파일 | 대상에서 덮어씀 | 대상에서 덮어씀 | 대상에서 덮어씀 |
| 대상에는 있고 소스에는 없는 파일 | 유지 | **삭제됨** | 유지 |
| 작업 후 소스의 파일 | 유지 | 유지 | **삭제됨** |
| 용도 | 백업 | 정확한 미러 | 파일을 완전히 옮기기 |

RcloneView의 엔진인 rclone은 이렇게 정의합니다. [copy](https://rclone.org/commands/rclone_copy/)는 "대상에서 파일을 삭제하지 않으며", [sync](https://rclone.org/commands/rclone_sync/)는 "필요하면 파일 삭제까지 포함해" 대상을 소스와 일치시키고, [move](https://rclone.org/commands/rclone_move/)는 전송한 뒤 원본을 제거합니다.

한 달 뒤에는 이런 차이가 됩니다. `Photos/2025 Summer`를 Google Drive에서 OneDrive로 백업한 다음, 실수로 Google Drive에서 사진 40장을 삭제했다고 해 봅시다.

- **Copy**를 다시 실행: 사진 40장이 OneDrive에 그대로 있습니다.
- **Sync**를 다시 실행: 사진 40장이 OneDrive에서도 삭제됩니다.

Copy에도 빈틈이 하나 있습니다. 덮어쓰기는 여전히 일어납니다. Google Drive에서 사진이 손상되거나 잘못 편집되었다면, 다음 Copy가 OneDrive의 정상 버전을 바꿔 버립니다. 이 문제는 "더 나아가기" 섹션에서 다룹니다.

## 시작하기 전에

- Windows, macOS 또는 Linux의 RcloneView 1.7 이상.
- 리모트로 추가된 Google Drive와 OneDrive. 각각 브라우저 로그인으로 추가합니다: [자동 로그인(OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login).
- Google Drive의 작은 테스트 폴더. 예: 사진이 열두 장 정도 든 `Photos/2025 Summer`.
- OneDrive의 같은 이름의 빈 폴더. 예: `Backup/2025 Summer`. rclone은 소스 폴더 자체가 아니라 그 안의 내용을 전송하므로, 백업마다 전용 폴더를 만들어 주세요.

## 1단계 — 두 폴더를 나란히 열기

1. 왼쪽 탐색기 창에서 **+** 탭을 클릭하고 Google Drive를 연 뒤 `Photos/2025 Summer`로 이동합니다.
2. 오른쪽 창에서 OneDrive를 열고 `Backup/2025 Summer`로 이동합니다.

이제 왼쪽에 사진이, 오른쪽에 빈 폴더가 보여야 합니다. 왼쪽 탭이 소스, 오른쪽 탭이 대상이 되므로 진행하기 전에 좌우를 확인하세요.

## 2단계 — Copy로 백업하기

1. **Home** 탭에서 **Copy**를 클릭합니다.
2. **Configure Storage**에서 **Source**가 Google Drive, **Destination**이 OneDrive인지 확인합니다.
3. **Next**를 클릭한 다음 **Dry run**을 클릭합니다. 아직 아무것도 전송되지 않습니다.
4. 요약을 읽습니다. Copy라면 삭제될 파일 수가 0이어야 합니다.
5. **Run**을 클릭합니다. 미리 본 작업이 그대로 실행됩니다.

이제 창 아래쪽의 **Transfer** 탭에 작업이 보이고, 끝나면 오른쪽 창에 사진이 보여야 합니다.

## 3단계 — Sync를 설정하되 실행하지 않기

차이를 보려면 Sync가 삭제할 파일을 하나 만들어 둡니다.

1. OneDrive의 `Backup/2025 Summer`에 아무 파일이나 하나 추가합니다. 예: `only-in-backup.jpg`.
2. **Home** 탭에서 **Sync**를 클릭합니다. **Source**와 **Destination**을 다시 확인합니다.
3. **Sync direction**은 **Modifying destination only**로 둡니다. 이것이 단방향 동기화입니다.
4. 주황색 안내를 읽습니다: "Performing a sync operation may delete existing data in the destination folder."(동기화 작업은 대상 폴더의 기존 데이터를 삭제할 수 있습니다.)

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Configure Storage 단계의 Sync 대화상자: Source는 Google Drive, Destination은 MEGA, Modifying destination only가 선택되어 있고, 동기화가 대상 폴더의 기존 데이터를 삭제할 수 있다는 주황색 안내가 표시됨" class="img-large img-center" />

이제 대화상자에 두 폴더가 보여야 합니다. 스크린샷은 대상으로 MEGA를 사용하지만, 여러분의 화면에는 OneDrive로 나옵니다. **리모트 스토리지 즉시 동기화하기** 가이드가 [이 대화상자의 모든 필드](https://rcloneview.com/support/howto/rcloneview-basic/synchronize-remote-storages)를 설명합니다.

## 4단계 — Dry run에서 삭제 줄 읽기

1. **Next**를 클릭한 다음 **Dry run**을 클릭합니다.
2. "will be deleted"로 끝나는 줄을 찾습니다.
3. **See details**를 클릭해 파일을 이름별로 확인합니다.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Dry run 결과: 7 MB will be transferred, 0 files, 0 dirs will be deleted, 10/10 files will be transferred와 See details, Cancel, Run" class="img-large img-center" />

스크린샷의 실행은 삭제할 것이 없어서 "0 files, 0 dirs will be deleted"로 나옵니다. 여러분의 화면에는 이제 파일 1개, `only-in-backup.jpg`가 보여야 합니다. 이것이 Copy와 Sync의 차이 전부입니다.

4. 파일을 유지하려면 **Cancel**을 클릭합니다. OneDrive를 정확한 미러로 만들고 싶고 목록의 모든 파일이 사라져도 될 때만 **Run**을 클릭하세요.

## 5단계 — 신중하게 파일 옮기기

Move는 백업이 아니라 파일을 옮기는 작업입니다. 끝나면 새 위치에 사본 하나만 남습니다.

- **바로 옮기기:** 파일을 마우스 오른쪽 버튼으로 클릭해 **Cut**을 선택하고, 다른 창에서 오른쪽 클릭해 **Paste**를 선택합니다.
- **중간에 확인하고 옮기기:** 2단계처럼 **Copy**를 실행하고, **Home** 탭의 **Compare**로 두 폴더를 비교한 뒤, 빠진 것이 없으면 원본을 직접 삭제합니다.

이제 파일이 대상에는 보이고 소스에는 없어야 합니다. 다시 구할 수 없는 파일이라면 두 번째 방법을 택하세요.

드래그에는 별도의 규칙이 있습니다. 서로 다른 두 리모트 사이에서 드래그하면 **복사**됩니다. 같은 리모트 안에서 드래그하면 **이동**됩니다.

## 제대로 되었는지 확인

1. **Transfer** 탭을 엽니다. Copy가 100%에 **Success**로 표시되고, 파일마다 행이 하나씩 있어야 합니다.
2. 두 창의 아래쪽 요약을 비교합니다. Copy 후에는 파일 수와 전체 크기가 일치해야 하며, 3단계의 테스트 파일 때문에 OneDrive 쪽이 하나 더 많습니다.
3. 나중에 다시 보려면 **Save to Jobs**로 작업을 저장하고 **Job Manager**에서 실행한 다음, 그곳에서 **History**를 엽니다. **Job Type** 필드가 해당 실행이 Copy였는지 Sync였는지 알려 줍니다.

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-02.png" alt="왼쪽의 Google Drive 폴더와 오른쪽의 Home NAS 폴더에 각각 파일 12개, 13.7 MB가 있고 Transfer 탭에 Copy 작업이 100% Success로 표시됨" class="img-large img-center" />

스크린샷은 NAS로 완료된 Copy를 보여 줍니다. OneDrive로의 Copy도 같은 방식으로 표시됩니다.

<RvCta title="삭제가 일어나기 전에 확인하세요" subtitle="RcloneView에서 두 클라우드 간의 Copy나 Sync를 미리 보고, 삭제될 파일 목록을 읽은 다음, 바로 그 작업을 실행하세요." bullets={["Dry run이 복사와 삭제를 나열", "Run이 미리 본 작업을 시작", "Windows, macOS, Linux에서 무료"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 더 나아가기

**Keep old versions**(PLUS — 14일 무료 체험에 포함)는 덮어쓰기의 빈틈을 메웁니다. 실행 중 덮어쓰거나 삭제될 파일을 대신 시각이 표시된 폴더로 옮깁니다.

1. **Copy** 또는 **Sync**를 다시 열고 **Advanced Settings**로 이동합니다.
2. **Keep old versions**를 켭니다.
3. **Backup folder**를 확인합니다. 대상 폴더와 겹치면 안 됩니다.
4. 선택 사항: **Auto-clean old versions**를 켜고 **Versions to keep**을 설정합니다. 예: `10`.

<img src="/support/images/en/captures/windows/backup-versioning-win-dark-01.png" alt="Sync 대화상자의 Advanced Settings: Keep old versions 켜짐, Backup folder는 Home NAS, Auto-clean old versions 켜짐, Versions to keep은 10" class="img-large img-center" />

이제 폴더 필드 아래에 날짜와 시간이 포함된 예시 경로가 보여야 합니다. 다음에 무언가를 변경하는 실행이 끝나면, 교체된 파일이 그 폴더에 있습니다.

백업이 원하는 대로 동작하면 Job Scheduling(PLUS)으로 저장한 작업을 매일 또는 매주 실행할 수 있어, 더는 기억에 의존하지 않아도 됩니다.

## 실패할 때

| 증상 | 원인 | 해결 |
|---|---|---|
| "Copy 작업이 파일을 삭제했다" | 그 작업은 아마 Sync였을 것입니다. [rclone 포럼의 한 스레드](https://forum.rclone.org/t/rclone-copy-deleting-data-in-destination/35702)에서 rclone 개발자는 사용자가 "copy"라며 올린 로그가 sync의 로그라고 지적했습니다 | 작업의 **History**에서 **Job Type**을 확인하고 **Copy**로 다시 만듭니다 |
| Dry run이 예상보다 훨씬 많이 삭제하려 함 | 소스가 한 단계 너무 깊거나, 대상에 다른 폴더도 들어 있음 | **Cancel**을 클릭하고 소스에 전용 대상 폴더를 지정합니다 |
| Sync가 오래된 파일을 그대로 둠: `not deleting files as there were IO errors` | rclone은 실행 중 오류가 하나라도 있으면 [삭제를 건너뜁니다](https://rclone.org/commands/rclone_sync/). 한 [포럼 사용자](https://forum.rclone.org/t/sync-not-removing-deleted-files/30865)는 읽을 수 없는 파일 하나로 보이는 상황에서 이 오류를 보고했습니다 | **Log** 탭에서 실패한 파일을 찾아 고치거나 제외하고 Sync를 다시 실행합니다 |
| 오래전에 삭제한 파일이 백업에 남아 있음 | Copy가 설계대로 동작한 것입니다 | 대상에서 직접 삭제하거나, Dry run 후 Sync를 사용합니다 |

## FAQ

**Sync가 삭제한 파일을 되찾을 수 있나요?** 빨리 움직이면 대개 가능합니다. rclone은 기본적으로 삭제한 파일을 [Google Drive](https://rclone.org/drive/#deleting-files)와 [OneDrive](https://rclone.org/onedrive/#deleting-files)의 휴지통으로 보냅니다. 2026년 12월 기준 [Google Drive](https://support.google.com/drive/answer/2375102)는 30일 후 휴지통을 비우고, 개인용 [OneDrive](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-ios)는 삭제된 파일을 30일간 보관합니다. 다른 스토리지에는 휴지통이 아예 없을 수 있으니, Sync의 삭제는 되돌릴 수 없다고 생각하세요.

**Bidirection은 무엇을 하나요?** 삭제를 포함해 양쪽의 변경 사항을 병합합니다. 양방향 동기화는 Beta이므로 하나뿐인 백업에는 사용하지 마세요.

**Sync가 백업에 맞는 경우도 있나요?** 소스와 정확히 일치해야 하는 미러라면 그렇습니다. Keep old versions와 함께 쓰거나, 별도의 Copy를 유지하세요.

## 무료 기능과 PLUS가 필요한 기능

- Copy, 단방향 Sync, 클라우드 간 Cut/Paste: Free.
- Dry run과 미리 보기에서의 Run: Free.
- Compare와 Job History: Free.
- Keep old versions: PLUS.
- Job Scheduling: PLUS.

PLUS 기능은 14일 무료 체험에 포함됩니다. [가격](https://rcloneview.com/src/pricing.html)을 참고하세요.

## 다음 단계

테스트 폴더가 백업되었으니, 중요한 폴더마다 2단계를 반복하고 각각 작업으로 저장하세요. 방법은 [동기화 작업 만들기](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)에 있습니다. 휴대폰의 사진도 백업해야 한다면, RcloneView Mobile([Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753))의 Media Backup(PLUS)으로 [내 클라우드에 백업](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)할 수 있습니다.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [rclone copy](https://rclone.org/commands/rclone_copy/) · [rclone sync](https://rclone.org/commands/rclone_sync/) · [rclone move](https://rclone.org/commands/rclone_move/) · [Google Drive 고객센터: Google Drive에서 파일 삭제](https://support.google.com/drive/answer/2375102)

---

**관련 가이드:**

- [리모트 스토리지 즉시 동기화하기](https://rcloneview.com/support/howto/rcloneview-basic/synchronize-remote-storages)
- [작업 실행 및 관리](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [집에서 하는 3-2-1 백업: NAS와 클라우드 하나, 데스크톱에서 설정하기](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Google 저장공간이 가득 찼나요? Drive 파일을 다른 클라우드로 옮기기 — 복사, 확인, 그다음 삭제](https://rcloneview.com/support/blog/google-storage-full-move-drive-files-to-another-cloud-rcloneview)

<CloudSupportGrid />
