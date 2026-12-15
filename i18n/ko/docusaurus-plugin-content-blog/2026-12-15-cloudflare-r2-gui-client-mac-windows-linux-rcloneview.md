---
slug: cloudflare-r2-gui-client-mac-windows-linux-rcloneview
title: "Mac, Windows, Linux용 Cloudflare R2 GUI 클라이언트 — 버킷 탐색, 마운트, 업로드"
authors:
  - casey
description: "RcloneView를 Mac, Windows, Linux용 Cloudflare R2 GUI 클라이언트로 사용하세요. API 토큰으로 연결하고, 버킷을 탐색하고, 드라이브로 마운트하고, 대용량 업로드를 조정합니다."
keywords:
  - Mac, Windows, Linux용 Cloudflare R2 GUI 클라이언트
  - Cloudflare R2 GUI 클라이언트
  - Cloudflare R2 데스크톱 앱
  - Cloudflare R2 버킷 탐색
  - Cloudflare R2를 드라이브로 마운트
  - Cloudflare R2 파일 관리자
  - rclone Cloudflare R2 GUI
  - Cloudflare R2 SignatureDoesNotMatch rclone
  - Cloudflare R2에 대용량 파일 업로드
tags:
  - RcloneView
  - cloudflare-r2
  - object-storage
  - s3-compatible
  - mount
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Mac, Windows, Linux용 Cloudflare R2 GUI 클라이언트 — 버킷 탐색, 마운트, 업로드

:::tip[빠른 답변]

- RcloneView는 rclone의 S3 백엔드를 통해 Cloudflare R2에 연결합니다. 양식에 R2 API 토큰의 Access Key ID, Secret Access Key, 계정 엔드포인트를 입력하면 버킷이 파일 탐색기에 열립니다.
- Windows, macOS, Linux에서 다섯 단계, 약 10분이면 됩니다. R2가 활성화된 Cloudflare 계정, API 토큰, Account ID가 필요합니다. 터미널도, `rclone config` 프롬프트도 필요 없습니다.
- 탐색, 업로드, 버킷 마운트, 작업별 업로드 조정은 무료입니다. 시작 시 자동 마운트(PLUS)와 Job Scheduling(PLUS)을 이용한 예약 업로드가 유료 기능입니다.

:::

정적 에셋, 모델 체크포인트, 매일 밤의 데이터베이스 덤프를 R2에 보내고 있는데, Cloudflare 대시보드는 파일 하나에는 괜찮아도 4,000개짜리 폴더에는 느립니다. CLI도 되지만, 플래그를 쓰지 않고 버킷을 보고, 파일을 끌어다 넣고 빼고, 오브젝트를 열고 싶을 뿐입니다.

<!-- truncate -->

## 시작하기 전에

- **R2가 활성화된 Cloudflare 계정**과 버킷 하나 이상.
- **Account ID** — Cloudflare 대시보드에서 버킷의 **Settings** 탭, **S3 API** 아래에 표시됩니다.
- **RcloneView 1.7 이상.** Windows: x64 설치 프로그램. macOS: 12.7 이상, Intel과 Apple Silicon. Linux: 데스크톱 환경(X11 또는 Wayland)과 GTK 3가 있는 x86_64 또는 aarch64. Linux에서 마운트하려면 FUSE가 필요합니다(fuse3 권장).
- **약 10분.** 대부분은 1단계의 토큰 생성에 쓰입니다.

## 1단계 — R2 API 토큰 만들기

1. Cloudflare 대시보드에서 **R2 Object Storage** → **Overview**를 열고 **API Tokens** 옆의 **Manage**를 클릭합니다.
2. **Create API Token**을 클릭하고 `rcloneview-laptop` 같은 이름을 붙입니다.
3. 권한을 고릅니다. **Admin Read & Write**는 버킷을 나열하고 만들 수 있습니다. **Object Read & Write**는 토큰을 선택한 버킷의 오브젝트 읽기, 쓰기, 나열로 제한합니다([Cloudflare R2 문서](https://developers.cloudflare.com/r2/api/tokens/), 2026년 12월 기준).
4. **Create API Token**을 클릭하고 **Access Key ID**와 **Secret Access Key**를 복사합니다. 시크릿은 한 번만 표시됩니다.

이제 세 가지 값이 있어야 합니다. Access Key ID, Secret Access Key, 그리고 엔드포인트 `https://<ACCOUNT_ID>.r2.cloudflarestorage.com`. EU 관할 구역에서 만든 버킷은 대신 `https://<ACCOUNT_ID>.eu.r2.cloudflarestorage.com`을 사용합니다([Cloudflare R2 데이터 위치](https://developers.cloudflare.com/r2/reference/data-location/), 2026년 12월 기준). [Cloudflare R2 자격 증명 가이드](https://rcloneview.com/support/howto/cloud-storage-setting/cloudflare-r2-credential)에서 각 대시보드 화면을 볼 수 있습니다.

## 2단계 — RcloneView에 R2 리모트 추가

1. **Remote** 탭에서 **New Remote**를 클릭하고 **Cloudflare R2**를 선택합니다. **provider**가 이미 **Cloudflare**로 설정된 **Add Cloudflare R2** 양식이 열립니다.
2. **Remote name**을 입력합니다. 예: `R2`.
3. 키를 **access_key_id**에, 시크릿을 **secret_access_key**에 붙여 넣습니다.
4. 계정 엔드포인트를 **endpoint**에 입력합니다.

<img src="/support/images/en/captures/macos/new-remote-s3-r2-mac-dark-01.png" alt="macOS용 RcloneView의 Add Cloudflare R2 양식: Remote name은 Cloudflare R2, provider는 Cloudflare, 비어 있는 access_key_id와 secret_access_key 필드, endpoint 드롭다운, Show advanced options, Cancel 및 Add Remote 버튼" class="img-large img-center" />

5. 토큰이 **Object Read & Write**라면 **Show advanced options**를 클릭하고 rclone의 `no_check_bucket` 옵션을 `true`로 설정합니다. rclone 문서에 따르면 오브젝트 수준 토큰은 업로드가 동작하려면 이 설정이 필요할 수 있습니다([rclone S3 문서](https://rclone.org/s3/)). 고급 목록에는 `upload_concurrency`(기본값 4)나 `force_path_style` 같은 rclone의 다른 S3 백엔드 옵션도 있습니다:

<img src="/support/images/en/captures/macos/new-remote-s3-r2-mac-dark-02.png" alt="고급 옵션이 표시된 Add Cloudflare R2 양식: role_external_id와 true로 설정된 force_path_style 사이에 기본값 4인 upload_concurrency까지 스크롤된 화면" class="img-large img-center" />

6. **Add Remote**를 클릭합니다.

이제 새 리모트가 Explorer 창에 열리고 버킷이 나열되어야 합니다. RcloneView는 rclone CLI가 읽는 것과 같은 `rclone.conf`에 리모트를 기록하므로, 터미널의 `rclone lsf R2:`에서도 보입니다. 일반 S3 양식은 [AWS S3 및 S3 호환](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3)을 참고하세요.

## 3단계 — 버킷 탐색과 파일 이동

1. 왼쪽 창에 `R2`를, 오른쪽 창에 로컬 폴더(또는 다른 클라우드)를 엽니다.
2. 버킷을 더블클릭해 엽니다. **Object Read & Write** 토큰은 버킷을 나열할 수 없어서 버킷 목록이 비어 있을 수 있습니다. 경로 표시줄에 `R2:your-bucket`을 입력하고 Enter를 누르세요.
3. 오른쪽 창에서 버킷으로 파일을 끌어다 놓습니다. 서로 다른 리모트 사이의 끌어서 놓기는 복사이므로 원본 파일은 그대로 남습니다.
4. 오브젝트를 마우스 오른쪽 버튼으로 클릭하면 **Download**, **Rename**, **Delete**, **Get Size**를 쓸 수 있습니다. 경로 표시줄을 마우스 오른쪽 버튼으로 클릭하고 **Copy Full Path (with Remote)**를 선택하면 CLI에서 쓸 `R2:bucket/path`가 복사됩니다.

두 창 레이아웃은 다음과 같습니다. 여기서는 왼쪽이 Google Drive, 오른쪽이 MEGA alias 리모트이며, R2와 로컬 디스크도 똑같습니다:

<img src="/support/images/en/captures/macos/explorer-two-pane-mac-dark-02.png" alt="다크 모드의 macOS용 RcloneView에서 Explorer 창 두 개: 왼쪽은 Google Drive Clients 폴더, 오른쪽은 MEGA Clients 폴더이며 각각 고객사 폴더 세 개" class="img-large img-center" />

이제 업로드한 오브젝트가 크기와 수정 날짜와 함께 버킷 목록에 보여야 합니다. 이미지나 PDF 하나를 선택하면 미리 보기 패널이 열립니다. [파일 관리 가이드](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage)에서 모든 오른쪽 클릭 동작을 설명합니다.

## 4단계 — 버킷을 드라이브로 마운트

1. Explorer에서 버킷을 열고 창 도구 모음의 **Mount** 아이콘을 클릭합니다.
2. **Standard**("For opening and saving files, such as documents and photos")를 선택합니다.
3. **Mount location**을 설정합니다. Windows에서는 **Auto** 또는 드라이브 문자, macOS와 Linux에서는 폴더 경로(**Browse** 사용).
4. **Save and mount**를 클릭합니다.

이제 파일 탐색기, Finder 또는 Linux 파일 관리자에 버킷이 보이고, **Mount Manager**에 **Mounted**로 표시되어야 합니다. 기본 캐시 모드인 **writes**에서는 편집기가 파일을 평소처럼 저장할 수 있습니다. 수동 마운트는 무료이며, [마운트 가이드](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)에서 모든 옵션을 설명합니다.

<RvCta title="파일 탐색기 속 R2 버킷" subtitle="토큰 양식으로 Cloudflare R2를 연결하고, 파일을 끌어다 넣고 빼고, Windows, macOS, Linux에서 버킷을 드라이브로 마운트하세요." bullets={["rclone CLI와 같은 rclone.conf", "수동 마운트는 무료", "시작 시 자동 마운트(PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 5단계 — Copy 작업으로 큰 폴더 업로드

파일 몇 개라면 끌어다 놓기로 충분합니다. 릴리스 폴더나 40 GB 백업이라면 미리 보기, 재시도, 기록을 얻을 수 있도록 작업을 사용하세요.

1. **Home** 탭에서 **Copy**를 클릭합니다.
2. **Configure Storage**에서 로컬 폴더를 원본으로, `R2:your-bucket/backups`를 대상으로 선택합니다.
3. 필요하면 **Advanced Settings**에서 **Upload concurrency**를 설정합니다. 이 작업에만 rclone의 `upload_concurrency`를 설정하므로, 리모트를 바꾸지 않고도 불안정한 연결에서 값을 낮출 수 있습니다. **Retry the entire operation if it fails this many times**의 기본값은 3입니다.
4. **Dry run**을 클릭하고 목록을 확인한 다음 **Run**을 클릭합니다.

이제 **Transfer** 탭에서 진행률, 속도, 파일 수와 함께 작업이 보이고, 끝나면 **Completed at** 시각이 표시되어야 합니다.

## 제대로 됐는지 확인

1. 왼쪽 창에 로컬 원본 폴더를, 오른쪽 창에 R2 대상을 둡니다.
2. **Home** 탭에서 **Compare**를 클릭한 다음 **Show left-only files**와 **Show different files**를 켭니다.
3. 목록이 비어 있으면 모든 파일이 같은 크기로 도착한 것입니다. **Job Manager**의 작업 기록에도 총 크기와 파일 수와 함께 **Completed**가 표시됩니다.

## 더 나아가기

Job Scheduling(PLUS — 14일 무료 체험에 포함)으로 업로드를 매일 밤 실행하세요. **Save to Jobs**로 작업을 저장한 뒤 작업 대화상자 4단계에서 **Simple** 모드 → **Every day**를 선택합니다([작업 예약과 자동 실행](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)). 마운트 설정에서 Auto mount(PLUS)를 켜면 RcloneView가 시작될 때마다 버킷이 마운트됩니다.

## 실패할 때

| 증상 | 원인 | 해결 |
|---|---|---|
| 작은 파일은 잘 올라가는데 큰 파일에서 `SignatureDoesNotMatch ... status code: 403` | 전송 중 멀티파트 업로드 실패 | 작업의 **Upload concurrency**를 낮추고 다시 실행. rclone 포럼에서 [한 사용자는](https://forum.rclone.org/t/still-getting-the-signaturedoesnotmatch-problem-with-cloudflare-r2/41778) Wi-Fi에서 유선 연결로 바꾸자 해결되었다고 보고했습니다. 자세한 내용은 [Cloudflare R2 업로드 오류 해결](https://rcloneview.com/support/blog/fix-cloudflare-r2-upload-errors-rcloneview) |
| 리모트는 열리지만 버킷이 보이지 않거나 접근 오류 | 토큰이 **Object Read & Write**라 버킷을 나열할 수 없음 | 경로 표시줄에 `R2:your-bucket` 입력(3단계) |
| 탐색은 되지만 업로드가 접근 오류로 실패 | `no_check_bucket` 없이 오브젝트 수준 토큰 사용 | 리모트를 편집해 **Show advanced options**에서 `no_check_bucket`을 `true`로 설정 |
| 대시보드에서 보이는 버킷을 찾을 수 없음 | 버킷이 EU 관할 구역에 있음 | **endpoint**를 `.eu.r2.cloudflarestorage.com` 주소로 변경 |
| Linux에서 마운트 실패 | FUSE가 없음 | 배포판에서 fuse3를 설치한 뒤 다시 마운트 |

## FAQ

**헤드리스 서버에서 실행할 수 있나요?** 아니요. RcloneView는 데스크톱 GUI입니다. 서버에서는 rclone 자체를 실행하고, 데스크톱의 RcloneView에서 **Rclone Connections**로 연결하세요.

**Amazon S3나 Backblaze B2에서도 되나요?** 네. 각각을 별도 리모트로 추가하고 [S3, Wasabi, Cloudflare R2 한곳에서 관리하기](https://rcloneview.com/support/blog/centralize-s3-wasabi-cloudflare-r2-with-rcloneview)처럼 창 사이에서 복사하세요.

## 무료 기능과 PLUS가 필요한 기능

- R2 리모트, Explorer, 끌어서 놓기, 미리 보기: 무료.
- 수동 마운트와 Mount Manager: 무료.
- Dry run, **Upload concurrency**, Folder Compare를 포함한 Copy 작업: 무료.
- 시작 시 자동 마운트: PLUS.
- Job Scheduling: PLUS.

PLUS 기능은 14일 무료 체험에 포함되어 있습니다. [가격](https://rcloneview.com/src/pricing.html)을 확인하세요.

## 다음 단계

다른 오브젝트 스토리지에서 옮겨 오나요? [Amazon S3를 Cloudflare R2로 마이그레이션](https://rcloneview.com/support/blog/migrate-amazon-s3-to-cloudflare-r2-rcloneview)에서 방금 추가한 리모트를 대상으로 사용합니다.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [Cloudflare R2: API 토큰](https://developers.cloudflare.com/r2/api/tokens/) · [Cloudflare R2: 데이터 위치](https://developers.cloudflare.com/r2/reference/data-location/) · [Cloudflare R2: rclone](https://developers.cloudflare.com/r2/examples/rclone/) · [rclone: Amazon S3(Cloudflare R2 섹션)](https://rclone.org/s3/)

---

**관련 가이드:**

- [Cloudflare R2 자격 증명과 엔드포인트 얻기](https://rcloneview.com/support/howto/cloud-storage-setting/cloudflare-r2-credential)
- [클라우드 스토리지를 로컬 드라이브로 마운트](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Cloudflare R2 업로드 오류 해결](https://rcloneview.com/support/blog/fix-cloudflare-r2-upload-errors-rcloneview)
- [Amazon S3를 Cloudflare R2로 마이그레이션](https://rcloneview.com/support/blog/migrate-amazon-s3-to-cloudflare-r2-rcloneview)
- [S3, Wasabi, Cloudflare R2 한곳에서 관리하기](https://rcloneview.com/support/blog/centralize-s3-wasabi-cloudflare-r2-with-rcloneview)

<CloudSupportGrid />
