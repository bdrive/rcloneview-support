---
slug: migrate-jottacloud-to-proton-drive-rcloneview
title: "Jottacloud에서 Proton Drive로 마이그레이션 — RcloneView로 파일 전송하기"
authors:
  - jay
description: "RcloneView로 Jottacloud를 Proton Drive로 마이그레이션하세요. 두 리모트를 연결하고, Dry Run으로 미리 보고, 클라우드 간 복사한 뒤 Folder Compare로 모든 폴더를 검증합니다."
keywords:
  - Jottacloud Proton Drive 마이그레이션
  - Jottacloud Proton Drive 전송
  - Jottacloud Proton Drive 이전
  - RcloneView Proton Drive
  - RcloneView Jottacloud
  - 클라우드 간 마이그레이션
  - Jottacloud 파일 옮기기
  - 프라이버시 클라우드 스토리지 마이그레이션
  - rclone GUI Proton Drive
tags:
  - RcloneView
  - jottacloud
  - proton-drive
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Jottacloud에서 Proton Drive로 마이그레이션 — RcloneView로 파일 전송하기

> Jottacloud 아카이브를 클라우드 간 직접 Proton Drive로 옮기세요. 복사 전에 미리 보고, 복사 후에는 폴더별로 확인합니다.

Proton Drive로 통합하기로 한 많은 Jottacloud 사용자가 모든 파일을 노트북으로 다운로드한 뒤 다시 업로드합니다. 이는 느리고, 첫 네트워크 장애에서 바로 중단되는 방식입니다. RcloneView는 Jottacloud와 Proton Drive를 나란히 연결하고 둘 사이에서 직접 전송을 실행하므로, 하나의 창에서 이전을 계획하고 미리 보고 검증할 수 있습니다. RcloneView는 Windows, macOS, Linux에서 하나의 창으로 90개 이상의 프로바이더를 마운트하고 동기화합니다.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Jottacloud와 Proton Drive를 리모트로 연결하기

**Remote** 탭을 열고 **New Remote**를 클릭해 먼저 Jottacloud를 추가하고, 계정에 대한 안내를 따릅니다. 그다음 Proton Drive를 추가합니다. Proton 이메일과 비밀번호를 사용하며, 계정에 2단계 인증이 활성화되어 있다면 선택적으로 2FA 코드를 입력합니다. Proton Drive 지원에는 rclone v1.69 이상이 필요합니다. RcloneView에 포함된 embedded rclone은 이 조건을 충족하며, 하단 바에서 버전을 확인할 수 있습니다.

> **Proton Drive 주의:** Proton Drive용 rclone 백엔드는 실험적(experimental) 기능입니다. Proton이 서비스를 변경하면 동작하지 않거나 동작 방식이 바뀔 수 있으므로, 중요한 파일은 별도 사본을 보관하고 전송 결과를 (예: Compare로) 확인한 뒤에 사용하세요.

<img src="/support/images/en/blog/new-remote.png" alt="Adding Jottacloud and Proton Drive remotes in RcloneView" class="img-large img-center" />

두 리모트를 저장했으면 두 개의 Explorer 패널에서 엽니다. 최상위 Jottacloud 폴더에 **Get Size**를 사용해 옮길 데이터 양을 확인하고, Proton Drive에 `Jottacloud-Import` 같은 대상 폴더를 만들어 마이그레이션한 콘텐츠가 기존 콘텐츠와 분리되도록 하세요.

## Dry Run으로 이전 미리 보기

Home 탭에서 **Sync**를 클릭합니다. Step 1에서 Jottacloud 폴더를 소스로, Proton Drive 폴더를 대상으로 선택하고 `jotta-to-proton-photos`처럼 알아보기 쉬운 작업 이름을 지정합니다. 방향은 단방향("Modifying destination only")으로 유지해 Jottacloud를 대비용 사본으로 그대로 남겨 두세요.

실제로 실행하기 전에 **Dry Run**을 사용합니다. 아무것도 변경하지 않고, 복사될 파일과 대상에서 삭제될 파일을 목록으로 보여 줍니다. 사진과 스캔 문서 300 GB가 담긴 가족 아카이브라면, 예상치 못한 폴더나 너무 많은 항목을 제외하는 필터를 여기서 발견할 수 있습니다.

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="Cloud-to-cloud transfer from Jottacloud to Proton Drive in RcloneView" class="img-large img-center" />

## 조정 후 전송 실행하기

Step 2(Advanced Settings)에서 오류나 속도 저하가 보이면 파일 전송 수와 equality checker 수를 낮추는 것을 고려하세요. RcloneView는 느린 백엔드에 대해 equality checker를 4개 이하로 권장합니다. **Retry the entire operation if it fails this many times**는 기본값 3으로 두어 일시적인 오류로 작업이 끝나지 않도록 하세요. Step 3에서는 `.tmp` 파일 같은 불필요한 항목을 건너뛰거나 크기로 파일을 제한할 수 있습니다.

작업을 실행하고 **Transferring** 탭에서 진행 상황을 확인합니다. 큰 라이브러리는 최상위 폴더마다 하나씩 여러 작업으로 나누면 각 작업이 끝나는 대로 개별적으로 확인할 수 있어 관리하기 쉽습니다.

<img src="/support/images/en/tutorials/wasabi-real-time-monitoring-transferring.png" alt="Monitoring Jottacloud to Proton Drive transfer progress in RcloneView" class="img-large img-center" />

## Folder Compare와 Job History로 검증하기

각 작업이 끝나면 왼쪽에 Jottacloud 폴더, 오른쪽에 Proton Drive 폴더를 두고 **Compare**를 엽니다. 왼쪽에만 있는 파일과 다른 파일로 필터링해 도착하지 않은 항목을 찾고, **Copy right**로 빈 부분을 채우세요. **Job History**는 모든 실행의 상태, 크기, 파일 수를 기록하므로 마이그레이션 기록으로 활용할 수 있습니다.

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Comparing Jottacloud and Proton Drive folders after migration in RcloneView" class="img-large img-center" />

## 시작하기

1. [rcloneview.com](https://rcloneview.com/src/download.html)에서 **RcloneView를 다운로드**합니다.
2. **New Remote**로 Jottacloud와 Proton Drive를 리모트로 추가합니다.
3. 최상위 폴더마다 단방향 Sync 작업을 만들고 **Dry Run**으로 미리 봅니다.
4. 작업을 실행한 뒤 **Folder Compare**와 **Job History**로 결과를 확인합니다.

한 번에 한 폴더씩 옮기고, 모든 비교 결과가 깨끗해질 때까지 Jottacloud를 그대로 유지하세요.

---

**관련 가이드:**

- [RcloneView로 Proton Drive 파일 관리와 클라우드 동기화](https://rcloneview.com/support/blog/manage-proton-drive-cloud-sync-rcloneview)
- [pCloud에서 Proton Drive로 마이그레이션 — RcloneView로 파일 전송하기](https://rcloneview.com/support/blog/migrate-pcloud-to-proton-drive-rcloneview)
- [Jottacloud 동기화 오류 해결 — RcloneView로 문제 해결하기](https://rcloneview.com/support/blog/fix-jottacloud-sync-errors-rcloneview)

<CloudSupportGrid />
