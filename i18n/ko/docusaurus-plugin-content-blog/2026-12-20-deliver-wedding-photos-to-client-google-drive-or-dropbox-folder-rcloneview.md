---
slug: deliver-wedding-photos-to-client-google-drive-or-dropbox-folder-rcloneview
title: "최종 웨딩 사진을 고객의 Google Drive 또는 Dropbox 폴더로 전달하기(JPEG만) — RAW 파일은 내 쪽에 남기기"
authors:
  - robin
description: "RcloneView로 최종 웨딩 사진을 고객의 Google Drive 또는 Dropbox 폴더로 전달하세요. RAW 필터를 건 Copy 작업이 JPEG만 보내고, 먼저 Dry Run으로 확인합니다."
keywords:
  - 최종 웨딩 사진을 고객의 Google Drive 또는 Dropbox 폴더로 전달
  - 고객 Google Drive로 웨딩 사진 보내기
  - 고객 Dropbox 폴더로 사진 전달
  - RAW 제외하고 JPEG 파일만 복사
  - Synology NAS에서 웨딩 사진 전달
  - CR3 NEF ARW 파일 제외 동기화 필터
  - Google Drive 공유 문서함에 사진 업로드
  - 사진 전달 전 Dry Run
  - 사진작가 고객 전달 워크플로
  - RcloneView Copy 작업 필터
tags:
  - RcloneView
  - photography
  - google-drive
  - dropbox
  - filters
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 최종 웨딩 사진을 고객의 Google Drive 또는 Dropbox 폴더로 전달하기(JPEG만) — RAW 파일은 내 쪽에 남기기

:::tip[빠른 답변]

- 보정을 마친 웨딩 폴더에서 고객이 공유한 Google Drive 또는 Dropbox 폴더로 **Copy** 작업을 실행하고, 사용자 지정 필터로 RAW 확장자(`.CR3`, `.NEF`, `.ARW`…)와 `.xmp` 사이드카를 제외합니다. JPEG만 전송됩니다.
- 4단계, 터미널 없이 진행합니다. 준비물: 고객의 공유 폴더(고객이 Google Drive나 Dropbox에서 공유해 줌), NAS 또는 로컬 편집 폴더, RcloneView 1.7 이상.
- Copy 작업, 3단계 필터, Dry Run은 무료입니다. 필터 세트를 재사용 가능한 작업으로 저장하는 것도 무료이며, 타이머로 실행하려면 Job Scheduling(PLUS)이 필요합니다.

:::

결혼식은 3주 전이었고, 보정도 끝났습니다. 신랑 신부는 `Our Wedding Photos` 같은 이름의 Google Drive 또는 Dropbox 폴더 링크를 보내왔습니다. 그 결혼식의 Synology NAS 폴더에는 내보낸 JPEG 600장이 RAW 파일 2,400개와 사이드카 옆에 함께 있습니다. 브라우저 업로드로 한 묶음씩 끌어다 놓지 않고, 600장만 고객 폴더에 넣고 싶습니다.

<!-- truncate -->

## 시작하기 전에

- **고객의 폴더.** 공유는 RcloneView가 아니라 Google Drive나 Dropbox에서 설정합니다. 고객이 내가 로그인할 계정과 폴더를 공유하고 편집 권한을 줍니다([Google Drive 공유](https://support.google.com/drive/answer/2494822), [Dropbox 공유](https://help.dropbox.com/share/share-with-others)). 링크 만료와 폴더를 볼 수 있는 사람도 그곳에서 설정합니다.
- **내 편집 폴더.** Synology NAS(WebDAV, SMB 또는 SFTP로 연결)나 로컬 디스크에 있는 폴더, 예: `Weddings/2026-11-29-Kim-Lee`.
- **내 RAW 확장자.** RcloneView의 Explorer에서 폴더를 열고 확장자가 정확히 어떻게 쓰여 있는지 확인하세요. Canon `.CR3`, Nikon `.NEF`, Sony `.ARW`, Fujifilm `.RAF`, DNG 내보내기, Lightroom `.xmp` 사이드카가 흔한 조합입니다. 대소문자가 중요합니다(3단계 참고).
- Windows, macOS 또는 Linux의 **RcloneView 1.7 이상**. Dry Run 미리보기에서 바로 작업을 실행하는 기능은 1.7에서 추가되었습니다.
- **시간.** 설정에 약 10분, 그 뒤 업로드는 JPEG만 보내는 데 연결 속도가 필요로 하는 만큼 걸립니다.

## 1단계 — NAS와 고객 폴더 연결하기

1. **+ New Remote**를 클릭합니다. NAS는 **WebDAV**, SMB 또는 SFTP 리모트로 추가합니다. 각 항목은 [Synology NAS 튜토리얼](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)에 나와 있습니다. 편집본이 로컬 디스크에 있다면 건너뛰세요.
2. **Google Drive 고객:** **+ New Remote**를 다시 클릭하고 **Provider** 탭에서 **Google Drive**를 선택해 이름을 `client-shared`로 지정한 다음, **Options** 탭에서 **Show advanced options**를 클릭하고 `shared_with_me`를 **true**로 설정합니다. 다른 사람이 공유한 폴더는 내 드라이브가 아니라 "공유 문서함"에 있으며, 이 옵션이 그 폴더를 보이게 합니다([Auto Login 가이드](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login), [rclone Google Drive 문서](https://rclone.org/drive/)).
3. **Dropbox 고객:** 먼저 Dropbox에서 고객의 초대를 수락합니다. 참여한 공유 폴더는 내 Dropbox에 나타나므로 평소 쓰는 **Dropbox** 리모트에서 보입니다.
4. **Save**를 클릭하고 열리는 브라우저 페이지에서 로그인합니다.

이제 `client-shared` 맨 위나 Dropbox 폴더들 사이에 고객의 폴더가 보입니다.

## 2단계 — 두 폴더를 나란히 보기

1. 왼쪽 창에서 NAS 리모트와 웨딩 폴더를 엽니다.
2. 오른쪽 창에서 `client-shared`(또는 Dropbox)와 고객의 폴더를 엽니다.
3. **Type** 열로 어떤 파일이 JPEG이고 어떤 파일이 RAW인지 확인하고, 내보내기 폴더의 JPEG 개수를 적어 둡니다(하단에 파일 개수와 전체 크기가 표시됩니다). 마지막에 이 숫자로 확인합니다.

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-01.png" alt="Windows의 RcloneView 두 Explorer 창: 왼쪽은 사진 12장이 있는 Google Drive Photos/2025 Summer 폴더, 오른쪽은 사진 6장이 있는 Home NAS Family Photos/2025 Summer 폴더" class="img-large img-center" />

이제 한쪽에는 섞여 있는 웨딩 폴더가, 다른 쪽에는 비어 있거나 일부만 채워진 고객 폴더가 보입니다.

## 3단계 — RAW 파일을 제외하는 Copy 작업 만들기

1. 왼쪽에서 웨딩 폴더, 오른쪽에서 고객 폴더를 선택한 상태로 **Home** 탭의 **Copy**를 클릭합니다.
2. **Configure Storage:** 소스와 대상을 확인하고 작업 이름을 영문자, 숫자, `-`, `_`만 써서 `Kim-Lee-delivery`처럼 지정합니다. **Copy**는 고객 폴더에 파일을 추가할 뿐 이미 있는 것은 절대 지우지 않으므로, 고객도 쓰는 폴더에 적합합니다.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Windows의 RcloneView 작업 대화상자 Configure Storage 단계(Sync 작업 화면): Google Drive 소스, 대상인 MEGA라는 alias 리모트, 방향 안내" class="img-large img-center" />

스크린샷은 Sync 작업의 이 단계를 보여 줍니다. **Copy**도 같은 4단계 대화상자를 엽니다.

3. **Advanced Settings:** 기본값을 그대로 둡니다.
4. **Filtering Settings:** 사용자 지정 필터에 RAW 확장자마다 규칙을 하나씩 추가합니다:

```
.CR3
.cr3
.NEF
.ARW
.RAF
.DNG
.xmp
```

각 규칙은 해당 확장자의 파일을 제외합니다. 가이드의 `.iso` 예시가 모든 `.iso` 파일을 제외하는 것과 같은 방식입니다([Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)). rclone 필터 패턴은 기본적으로 대소문자를 구분하므로 `.CR3`는 `.cr3`를 잡지 못합니다. 폴더에 두 표기가 섞여 있다면 둘 다 추가하세요([rclone 필터링](https://rclone.org/filtering/)). 규칙 세트를 필터 프리셋으로 저장하면 다음 결혼식은 클릭 한 번이면 됩니다.

<img src="/support/images/en/howto/rcloneview-basic/jobs-filtering-setttings-details.png" alt="RcloneView 작업의 Filtering Settings 단계: 파일 크기, 파일 나이, 폴더 깊이 항목, 미리 정의된 필터, 사용자 지정 필터 규칙" class="img-large img-center" />

이제 사용자 지정 필터 아래에 RAW 규칙이 나열됩니다. 일회성 전달이라면 대화상자의 마지막 단계는 건너뛰세요.

## 4단계 — Dry run 후 미리보기에서 실행하기

1. **Dry run**을 클릭합니다. 아무것도 업로드되지 않으며, RcloneView가 작업이 복사할 항목을 나열합니다.
2. 요약 줄을 읽습니다. 파일 개수는 2단계의 JPEG 개수와 같아야 하고, 크기는 촬영 전체가 아니라 JPEG의 크기여야 합니다. **See details**를 클릭해 스크롤하며 `.CR3`나 `.xmp`가 없는지 확인합니다.
3. 숫자가 맞으면 미리보기에서 **Run**을 클릭합니다. 방금 미리 본 작업이 그대로 실행됩니다.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="RcloneView Dry run 결과: On the MEGA: 7 MB will be transferred, 0 files deleted, 10/10 files 와 Run, Cancel 버튼" class="img-large img-center" />

이제 **Transfer** 탭에서 JPEG 개수에 가까운 파일 수로 복사가 진행되는 것이 보입니다.

Dry run에 RAW 파일이 보이면 규칙이 빠졌거나 대소문자가 틀린 것입니다. **Cancel**을 클릭하고 3단계를 고친 뒤 다시 Dry run을 실행하세요.

## 제대로 되었는지 확인하기

1. **Transfer** 탭에서 작업이 끝날 때까지 기다립니다.
2. 오른쪽 창에서 고객 폴더를 새로 고치고(F5, Mac은 Cmd+R) 항목 수와 전체 크기를 JPEG 개수와 비교합니다. 마우스 오른쪽 버튼 → **Get Size**로 합계를 볼 수 있습니다.
3. **Job Manager**에서 작업 기록을 엽니다(작업 옆 **History** 아이콘). 실행의 **Changed Items** 목록에 각 파일이 Transferred로 표시되며, 실패한 것이 있으면 Failed 행이 보입니다([Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)).

<RvCta title="JPEG는 보내고 RAW는 남기기" subtitle="NAS에서 전달용 파일만 고객의 공유 Google Drive 또는 Dropbox 폴더로 복사하고, 먼저 Dry Run으로 확인합니다." bullets={["확장자별 제외 규칙", "Dry Run 후 미리보기에서 Run", "Windows, macOS, Linux에서 무료"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

그런 다음 신랑 신부에게 사진이 올라갔다고 알리세요. 두 사람은 평소처럼 Google Drive나 Dropbox에서 폴더를 열면 되고 RcloneView는 필요 없습니다. RAW와 JPEG의 내 보관용 사본은 NAS에 남겨 두세요. 고객 폴더는 고객이 정리하거나 지울 수 있는 고객의 공간입니다.

## 더 나아가기

여러 번에 나눠 전달한다면(먼저 미리보기 몇 장, 나중에 전체), 일회성 실행 대신 **Save to Jobs**를 클릭한 다음, 더 내보낼 때마다 **Job Manager**에서 `Kim-Lee-delivery`를 다시 실행하세요. Copy는 고객 폴더에 아직 없는 것만 보냅니다. 매일 저녁 수십 장씩 내보내는 긴 보정 기간이라면 **Job Scheduling**(PLUS — 14일 무료 체험에 포함)으로 매일 밤 작업을 실행할 수 있고, **Email Notifications**로 끝났을 때 메일을 받을 수 있습니다. 내 SMTP 서버를 쓰면 무료이고, 메일 설정 없이 RcloneView Email Relay(PLUS)를 쓸 수도 있습니다. 새 PC에서 전달 작업을 다시 쓰려면 **Job Import & Export**(PLUS, 7일 체험)로 작업을 파일로 옮깁니다.

## 실패할 때

| 증상 | 원인 | 해결 |
|---|---|---|
| `client-shared`에 고객 폴더가 보이지 않음 | `shared_with_me`가 설정되지 않았거나, 고객이 공유한 계정과 다른 Google 계정으로 로그인함 | 리모트를 편집해 `shared_with_me`를 **true**로 설정하고 올바른 계정으로 다시 로그인 |
| Dry run에 `.CR3`나 `.xmp` 파일이 나옴 | 규칙이 빠졌거나 대소문자가 틀림 | Explorer에 보이는 정확한 표기를 추가하고 다시 Dry run([필터가 파일을 제외하지 않을 때](https://rcloneview.com/support/blog/fix-sync-filters-not-excluding-files-rcloneview)) |
| Transfer 탭에서 권한 오류로 파일이 실패함 | 고객이 보기 전용 권한만 줌 | 고객에게 Google Drive나 Dropbox에서 내 권한을 편집으로 바꿔 달라고 요청 |
| Dropbox에 고객 폴더가 보이지 않음 | 초대를 수락하지 않음 | Dropbox에서 수락한 뒤 리모트를 새로 고침 |
| "Google Drive daily upload limit reached" | Google은 계정당 하루 약 750 GB에서 업로드를 멈춤 | 나중에 작업을 다시 실행. 이미 복사된 파일은 건너뜀([자세히](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)) |

## FAQ

**작업이 고객 폴더의 무언가를 지우나요?** 아니요. Copy 작업은 파일을 추가하고 업데이트할 뿐입니다. 단방향 Sync는 고객이 추가한 파일을 지울 수 있기 때문에 이 글에서는 Copy를 씁니다.

**편집본을 먼저 내 컴퓨터로 내려받아야 하나요?** 아니요. 작업은 NAS에서 읽어 클라우드 폴더에 한 번에 씁니다.

## 무료 기능과 PLUS가 필요한 기능

- 리모트, 듀얼 창 Explorer, 직접 실행하는 Copy 작업: 무료
- 3단계 필터와 필터 프리셋: 무료
- Dry Run과 미리보기에서 Run, Changed Items가 있는 Job History: 무료
- Job Scheduling과 Job Import & Export: PLUS
- Email Notifications: 내 SMTP로는 무료, RcloneView Email Relay는 PLUS

PLUS 기능은 14일 무료 체험에 포함됩니다(Job Import & Export는 별도의 7일 체험도 있습니다). [가격](https://rcloneview.com/src/pricing.html)을 확인하세요.

## 다음 단계

지금 필터 프리셋과 전달 작업을 저장해 두면, 다음 결혼식에는 소스와 대상만 새로 지정하면 됩니다. 작업 저장과 편집은 [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) 가이드에서 다룹니다. 고객이 그날 찍은 휴대폰 사진을 보내 주나요? RcloneView Mobile로 68개 클라우드를 무료로 탐색하고 전송할 수 있으며, PLUS로 스트리밍, 동기화, 사진 백업, 공간 확보가 추가됩니다: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) — [휴대폰용 RcloneView Mobile](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)을 참고하세요.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [Google Drive에서 파일 공유하기](https://support.google.com/drive/answer/2494822) · [Dropbox: 파일 및 폴더 공유](https://help.dropbox.com/share/share-with-others) · [rclone 필터링(대소문자 구분)](https://rclone.org/filtering/) · [rclone Google Drive 백엔드(`shared_with_me`)](https://rclone.org/drive/)

---

**관련 가이드:**

- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [RcloneView로 손쉬운 Synology NAS 연동](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [지난 시즌 웨딩 사진을 NAS에서 콜드 스토리지로 옮기기](https://rcloneview.com/support/blog/cold-archive-last-seasons-weddings-off-your-nas-batch-template-rcloneview)
- [집에서 하는 3-2-1 백업: NAS와 클라우드 하나](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [동기화 필터가 파일을 제외하지 않을 때 해결하기](https://rcloneview.com/support/blog/fix-sync-filters-not-excluding-files-rcloneview)

<CloudSupportGrid />
