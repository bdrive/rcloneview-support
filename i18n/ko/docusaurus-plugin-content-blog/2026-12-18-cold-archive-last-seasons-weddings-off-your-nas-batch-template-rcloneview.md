---
slug: cold-archive-last-seasons-weddings-off-your-nas-batch-template-rcloneview
title: "Cold archive 템플릿으로 지난 시즌 웨딩을 NAS에서 콜드 스토리지로 옮기기 — 먼저 미리 보고, 그다음 이동"
authors:
  - tayson
description: "RcloneView의 Cold archive 배치 템플릿, Dry Run 미리 보기, 무료 확인 단계로 지난 시즌 웨딩을 Synology NAS에서 Backblaze B2 또는 Wasabi로 옮기세요."
keywords:
  - Cold archive 템플릿으로 지난 시즌 웨딩을 NAS에서 콜드 스토리지로 옮기기
  - NAS의 오래된 웨딩 사진을 클라우드로 아카이브
  - Cold archive 배치 템플릿 RcloneView
  - Synology에서 Backblaze B2로 오래된 RAW 파일 이동
  - 오래된 웨딩 폴더를 Wasabi로 이동
  - 웨딩 사진작가 NAS 공간 확보
  - rclone move N일보다 오래된 파일 GUI
  - 오래된 파일을 옮기는 배치 작업 템플릿
  - NAS에서 삭제하기 전에 아카이브 확인
tags:
  - RcloneView
  - photography
  - synology
  - backblaze-b2
  - wasabi
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Cold archive 템플릿으로 지난 시즌 웨딩을 NAS에서 콜드 스토리지로 옮기기 — 먼저 미리 보고, 그다음 이동

:::tip[빠른 답변]

- Batch Job(PLUS)에서 **Cold archive (move old files only)** 템플릿을 불러와 단계의 소스를 NAS의 지난 시즌 폴더로, 대상을 Backblaze B2 또는 Wasabi 버킷으로 지정한 뒤 **Dry Run**으로 미리 보고 **Run**을 누르세요.
- 여섯 단계이며 터미널은 필요 없습니다. NAS 로그인 정보, 버킷 키, 시즌 폴더 경로를 준비해 두세요.
- Batch Jobs와 템플릿은 PLUS입니다(FREE에서 7일 체험). NAS와 버킷 연결, Copy 작업의 Dry Run, Folder Compare, Job History는 무료이므로 같은 아카이브를 수동으로도 할 수 있습니다.

:::

시즌 납품이 끝났고 갤러리는 온라인에 올라갔으며, NAS에는 기념일 앨범 요청이 오기 전까지는 연락이 없을 커플들의 RAW 원본이 가득합니다. 지난 시즌을 NAS에서 빼내 직접 관리하는 버킷으로 옮기고 싶지만, 아직 그곳에 도착하지 않은 파일을 잃어서는 안 됩니다.

<!-- truncate -->

## 새로운 기능

RcloneView 1.7은 Windows, macOS, Linux에서 Batch Jobs(PLUS — FREE 라이선스에서 7일 체험)에 템플릿을 추가했습니다. 그중 하나인 **Cold archive (move old files only)**는 카드에 "Automatically move files older than N days to cheaper storage"라고 설명되어 있으며 한 단계로 불러와집니다. Batch Jobs는 1.7에서 Beta를 벗어났습니다. 체험이 끝나도 저장한 배치 작업은 유지되지만 잠깁니다.

## 시작하기 전에

- NAS와 같은 네트워크에 있는 데스크톱 컴퓨터의 **RcloneView 1.7 이상**. RcloneView는 네트워크를 통해 NAS에 접속하는 GUI 앱이며 NAS에 설치하지 않습니다.
- NAS의 **시즌 폴더**, 예: `photo/Weddings/2025`. 아카이브 경계가 깔끔하도록 시즌마다 폴더를 따로 두세요.
- Backblaze B2 또는 Wasabi의 **버킷**과 키: B2 **Application Key ID**와 **Application Key**([Backblaze: 앱 키 만들기](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)), 또는 Wasabi 액세스 키와 시크릿 키([Wasabi: 액세스 키 만들기](https://docs.wasabi.com/docs/creating-a-new-access-key)).
- **날짜 확인.** RcloneView에서 시즌 폴더의 **Modified** 열을 확인하세요. 기간 규칙은 이 날짜로 파일을 판단합니다. 가져오기 도구가 복사한 날짜를 파일에 찍었다면 파일이 새것처럼 보입니다.
- **보관 조건.** RAW 파일을 얼마나 보관할지는 고객 계약이 정합니다. 이 글은 파일을 옮길 뿐, 무엇을 삭제할지 정하지 않습니다.

## 1단계 — NAS 연결

1. **General** 설정에서 **Auto-detect Synology NAS**가 켜져 있는지 확인하세요. NAS가 이름과 IP와 함께 감지 목록에 나타납니다.
2. NAS를 선택하고 연결 방식을 고르세요: **WebDAV**(기본값), **SMB**, **FTP** 또는 **SFTP**.
3. URL과 포트(WebDAV) 또는 호스트와 포트, 그리고 DSM **Username**과 **Password**를 입력하세요. 리모트 이름을 예를 들어 `StudioNAS`로 바꾸고 저장합니다.

이제 Explorer 창에서 `StudioNAS`를 열면 NAS 공유 폴더가 보여야 합니다. 모든 방식은 [RcloneView와 Synology NAS 연동](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)에 나와 있습니다.

## 2단계 — Backblaze B2 또는 Wasabi 연결

1. **Remote** 탭에서 **+ New Remote**를 클릭합니다.
2. **B2:** **Search Provider**에 `b2`를 입력하고 **Backblaze B2**를 선택한 뒤 `B2Archive` 같은 **Remote name**을 입력하고, Key ID를 **account**에, Application Key를 **key**에 붙여넣은 다음 **Add Remote**를 클릭합니다.
3. **Wasabi:** `wasabi`를 검색해 **S3**를 선택하고 **provider**를 Wasabi로 설정한 뒤 **Access Key ID**, **Secret Access Key**, 버킷 리전의 **endpoint**를 입력하고 리모트 이름을 `WasabiArchive`로 정해 저장합니다.

이제 **Remote Manager**에 리모트가 보이고 버킷이 폴더처럼 열려야 합니다. 각 필드의 화면: [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) 및 [AWS S3 및 S3 호환 스토리지](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3).

## 3단계 — Cold archive 템플릿 불러오기

1. **Home** 탭에서 **Job Manager** 메뉴(▾)를 열고 **Add Batch Job**을 선택합니다.
2. 왼쪽 **Templates** 패널의 **Search templates...**에 `cold`를 입력하거나 카테고리로 필터링합니다.
3. **Cold archive (move old files only)**를 클릭합니다. 카드에 "1 steps"가 표시됩니다.

이제 단계 줄에 한 단계가 있고 그 뒤에 **Add step**과 **Schedule**이 있는 Batch Job 편집기가 보여야 합니다.

<img src="/support/images/en/captures/windows/batch-jobs-win-dark-01.png" alt="Windows의 RcloneView Batch Job 편집기: Templates 패널에 Drop folder to Upload and cleanup, Safe Sync, Cleanup history, Cold archive (move old files only), Multi-cloud dual backup, Media server automation이 나열되어 있고 Source와 Destination 필드가 있는 Copy Folder 단계가 표시됨" class="img-large img-center" />

스크린샷에는 다른 작업(Copy Folder 단계)이 불러와져 있습니다. **Cold archive** 카드는 목록에서 네 번째입니다.

## 4단계 — 단계를 지난 시즌으로 지정

1. **Job name**을 입력합니다. 예: `weddings-2025-archive`.
2. 단계의 **Basic** 탭에서 **Source** 아래 **Select**를 클릭하고 `StudioNAS`와 경로 `photo/Weddings/2025`를 선택합니다.
3. **Destination** 아래 **Select**를 클릭하고 `B2Archive`(또는 `WasabiArchive`)와 `wedding-archive/2025` 같은 경로를 선택합니다.
4. 아래쪽 **Expected rclone CLI Preview**까지 스크롤해 명령을 읽으세요. 템플릿이 적용하는 기간 규칙을 포함해 이 단계가 실행할 rclone 명령입니다. "이보다 오래된 파일만"에 해당하는 rclone 옵션은 `--min-age`입니다([rclone 필터링](https://rclone.org/filtering/)). 표시된 기간이 원하는 값이 아니면 다음으로 넘어가기 전에 단계에서 조정하세요.

이제 미리 보기 줄에서 소스, 대상, 기간 규칙을 함께 볼 수 있어야 합니다.

## 5단계 — Dry Run으로 미리 보기

1. 편집기 툴바에서 **Dry Run**을 클릭합니다.
2. 목록을 읽으세요. 지난 시즌 파일만 있어야 하며 이번 시즌 작업은 하나도 없어야 합니다.

아직 아무것도 옮겨지지 않았습니다. 목록이 틀렸다면 단계를 고치고(실패할 때 참고) **Dry Run**을 다시 실행하세요.

## 6단계 — 이동 실행

1. **Save**를 클릭한 다음 **Run**을 클릭합니다. 업로드 중에 다른 작업을 하려면 **Run in background**를 선택하고 **Transfer** 탭에서 진행 상황을 확인하세요.
2. 단계가 완료될 때까지 단계 진행 상황을 지켜봅니다.

rclone의 move는 각 파일을 복사하고, 복사에 오류가 없을 때만 원본을 삭제합니다([rclone move](https://rclone.org/commands/rclone_move/)). 실패한 파일은 NAS에 남으며, **Retry Failed Steps**로 다시 보낼 수 있습니다.

<RvCta title="끝난 시즌을 한 번의 배치로 아카이브" subtitle="RcloneView는 Cold archive 템플릿을 불러오고 정확한 rclone 명령을 보여 주며, 파일이 NAS를 떠나기 전에 모든 파일을 미리 보게 해 줍니다." bullets={["Cold archive 템플릿 (PLUS)", "파일을 옮기기 전 Dry Run", "Backblaze B2, Wasabi, Synology NAS"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 제대로 됐는지 확인

1. `B2Archive:wedding-archive/2025`를 엽니다. 커플별 폴더가 있어야 합니다.
2. 촬영 당일 카드를 외장 드라이브에도 옮겨 둔다면, 왼쪽에 그 드라이브의 2025 폴더를, 오른쪽에 아카이브를 열고 **Home** 탭에서 **Compare**를 클릭하세요. **Show left-only files**는 드라이브에는 있지만 버킷에 도착하지 않은 파일을 보여 줍니다. 하나도 없으면 아카이브가 완전한 것입니다. Folder Compare는 무료입니다. [폴더 내용 비교](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)를 참고하세요.
3. NAS로 돌아가면 `photo/Weddings/2025`에는 기간 규칙이 남긴 파일만 있습니다. 빈 폴더는 남을 수 있습니다. `--delete-empty-src-dirs`가 설정되지 않으면 rclone의 move는 빈 폴더를 남깁니다([rclone move](https://rclone.org/commands/rclone_move/)).

## 더 나아가기

**Save as Template**을 클릭하면 다음 시즌에 연도만 바꿔 **My Templates**에서 이 배치를 다시 쓸 수 있습니다. 배치가 직접 아카이브를 검증하게 하려면 **Add step**을 클릭하고 **Operation**을 **Check**로 설정한 뒤 외장 드라이브의 시즌 폴더와 아카이브 폴더를 비교하세요. 1.7부터 Check 단계는 파일이 다르면 실패합니다([rclone check](https://rclone.org/commands/rclone_check/)는 크기와 해시를 비교하며 어느 쪽도 변경하지 않습니다).

## PLUS가 없나요? 무료 작업으로 하기

1. **Home** 탭에서 **Copy**를 클릭합니다. 소스 `StudioNAS:photo/Weddings/2025`, 대상 `B2Archive:wedding-archive/2025`, **Job Name**을 입력한 뒤 **Save to Jobs**를 누릅니다.
2. **Job Manager**에서 **Dry run**을 클릭하고 목록을 확인한 다음 미리 보기에서 **Run**을 누릅니다.
3. NAS 폴더와 아카이브 사이에서 **Compare**를 실행합니다. 왼쪽에만 있는 파일이 없으면 NAS의 시즌 폴더를 직접 삭제하세요.

Copy 작업, Dry Run, Folder Compare, Job History는 무료입니다. 각 필드는 [Sync 작업 만들기](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)에서 설명합니다.

## 실패할 때

| 증상 | 원인 | 해결 |
|---|---|---|
| **Dry Run**에 파일이 하나도 없음 | 파일의 Modified 날짜가 기간 규칙보다 최근임 | **Modified** 열을 확인하고 단계의 기간을 조정하거나 무료 Copy 후 Compare 방식을 사용 |
| **Dry Run**에 이번 시즌 폴더가 나옴 | 소스 **Path**가 너무 상위임(예: `photo/Weddings`) | 경로를 시즌 폴더 자체로 지정 |
| NAS 리모트에 **Sign-in failed** | DSM 비밀번호가 바뀌었거나 잘못 입력됨 | **Edit Remote**를 클릭해 비밀번호를 고친 뒤 **Retry** |
| B2 단계가 시작하자마자 실패 | 애플리케이션 키에 그 버킷 접근 권한이 없음 | 버킷 접근 권한이 있는 키를 만들고 리모트를 편집. [Backblaze B2 업로드 오류 해결](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview) 참고 |
| 배치가 라이선스 대화상자를 엶 | 7일 Batch Jobs 체험이 끝남 | PLUS를 활성화해 저장된 배치를 잠금 해제하거나 위의 무료 방식을 사용 |

## FAQ

**업로드가 실패하면 템플릿이 파일을 삭제하나요?** 아니요. 복사에 실패한 파일은 소스에 남고, 성공적으로 복사된 파일만 NAS에서 제거됩니다.

## 무료 기능과 PLUS가 필요한 기능

- NAS 추가(자동 감지)와 B2 또는 Wasabi 버킷 추가: 무료
- Copy 작업, Dry Run, Folder Compare, Job History: 무료
- **Cold archive** 템플릿, **Save as Template**, Check 단계를 포함한 Batch Jobs: PLUS(FREE에서 7일 체험. PLUS는 첫 설치 시 14일 무료 체험에도 포함)

[가격](https://rcloneview.com/src/pricing.html)을 확인하세요.

## 다음 단계

지난 시즌을 아카이브했으니 이번 시즌은 첫날부터 오프사이트 사본을 두세요. [집에서 하는 3-2-1 백업: NAS와 클라우드 하나](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)에서 야간 작업을 설정합니다. 비하인드 영상을 휴대폰으로 찍나요? RcloneView Mobile은 68개 클라우드를 무료로 탐색하고 전송하며, PLUS로 스트리밍, 동기화, 사진 백업, 공간 확보를 더합니다([Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753); [기능 소개](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)).

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [rclone move](https://rclone.org/commands/rclone_move/) · [rclone 필터링](https://rclone.org/filtering/) · [rclone check](https://rclone.org/commands/rclone_check/) · [Backblaze: 앱 키 만들기](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) · [Wasabi: 액세스 키 만들기](https://docs.wasabi.com/docs/creating-a-new-access-key)

---

**관련 가이드:**

- [RcloneView와 Synology NAS 연동](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [RcloneView의 Check와 Compare 기능으로 클라우드 파일 무결성 확인](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)
- [집에서 하는 3-2-1 백업: 데스크톱에서 설정하는 NAS와 클라우드 하나](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [웨딩 사진작가를 위한 클라우드 스토리지 — RcloneView로 백업하고 전달하기](https://rcloneview.com/support/blog/cloud-storage-wedding-photography-rcloneview)

<CloudSupportGrid />
