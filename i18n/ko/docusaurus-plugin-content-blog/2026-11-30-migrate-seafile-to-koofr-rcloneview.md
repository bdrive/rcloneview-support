---
slug: migrate-seafile-to-koofr-rcloneview
title: "Seafile에서 Koofr로 마이그레이션 — RcloneView로 파일 전송하기"
authors:
  - robin
description: "RcloneView로 Seafile 서버의 라이브러리를 Koofr로 옮기세요. 두 리모트를 연결하고, Dry Run으로 미리 보고, 클라우드 간 복사 후 Folder Compare로 검증합니다."
keywords:
  - seafile koofr 마이그레이션
  - seafile koofr 전송
  - seafile 파일 옮기기
  - seafile 마이그레이션 도구
  - koofr 마이그레이션
  - 셀프 호스팅에서 클라우드로 마이그레이션
  - 클라우드 간 전송
  - rcloneview seafile
  - rcloneview koofr
  - rclone gui seafile
tags:
  - RcloneView
  - seafile
  - koofr
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Seafile에서 Koofr로 마이그레이션 — RcloneView로 파일 전송하기

> 미리 보고, 진행 상황을 지켜보고, 검증할 수 있는 작업으로 Seafile 라이브러리를 Koofr에 복사하고, 하나의 창에서 셀프 호스팅 Seafile 서버를 정리하세요.

Seafile을 직접 운영하면 통제권을 가질 수 있지만, 서버 패치, 디스크 감시, 백업 테스트도 직접 해야 합니다. 많은 소규모 팀이 Koofr 같은 호스팅 서비스가 더 합리적인 시점에 이릅니다. Seafile에는 다른 클라우드로 내보내는 기본 기능이 없어서, 보통은 모든 파일을 워크스테이션에 내려받은 뒤 다시 업로드합니다. RcloneView는 두 서비스에 동시에 연결하고 rclone을 통해 파일을 복사하므로, 마이그레이션이 하나의 클라우드 간 작업으로 진행됩니다.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Seafile과 Koofr를 리모트로 연결하기

Remote 탭을 열고 **New Remote**를 클릭합니다. Seafile을 선택하고 서버 주소와 계정 자격 증명을 입력하세요. 그런 다음 Koofr 계정 정보로 Koofr를 추가합니다. RcloneView에는 rclone 바이너리가 내장되어 있어 rclone을 따로 설치할 필요가 없습니다.

Explorer 패널 두 개를 나란히 열고 왼쪽에 Seafile, 오른쪽에 Koofr를 둡니다. 각 Seafile 라이브러리는 최상위 폴더로 표시됩니다. 시작하기 전에 라이브러리를 마우스 오른쪽 버튼으로 클릭하고 **Get Size**를 선택해 전체 크기를 Koofr 계정의 여유 공간과 비교하세요.

<img src="/support/images/en/blog/new-remote.png" alt="RcloneView에서 Seafile과 Koofr 리모트 추가하기" class="img-large img-center" />

## 복사 작업을 계획하고 Dry Run으로 미리 보기

마이그레이션에는 **Copy** 작업을 사용하세요. Koofr에 파일을 추가할 뿐 그곳의 어떤 것도 삭제하지 않습니다. 삭제까지 포함해 Koofr가 Seafile을 정확히 미러링해야 할 때만 **Sync**를 선택하세요.

Job Manager에서 Seafile 라이브러리를 소스로, Koofr 폴더를 대상으로 설정합니다. 팀이 빈 폴더 구조를 템플릿으로 활용한다면 **Create empty directories**를 켜세요. Step 3의 필터를 사용하면 새 계정에 불필요한 파일이 들어가지 않습니다. `.git/` 같은 사용자 지정 규칙은 저장소 폴더를 건너뛰고, **Max file age**는 오래된 아카이브를 남겨 둡니다.

실제 전송 전에 **Dry Run**을 실행하세요. 십여 개의 Seafile 라이브러리에 400 GB가 흩어져 있는 엔지니어링 컨설팅 회사를 생각해 보세요. Dry Run은 작업이 복사할 모든 파일을 나열하므로, 팀은 몇 시간의 전송을 시작하기 전에 폴더 구성을 확인할 수 있습니다.

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="RcloneView에서 Seafile에서 Koofr로 클라우드 간 복사하기" class="img-large img-center" />

## 전송을 실행하고 진행 상황 추적하기

작업을 시작하고 Transferring 탭에서 진행률, 속도, 파일 수를 확인하세요. 라이브러리마다 작업을 하나씩 만드세요. 한 실행에서 오류가 나면 해당 라이브러리만 다시 실행하고 나머지는 그대로 둘 수 있습니다. Job History는 각 실행의 상태, 전체 크기, 파일 수를 기록하므로 팀과 공유할 마이그레이션 로그가 됩니다.

<img src="/support/images/en/tutorials/wasabi-real-time-monitoring-transferring.png" alt="RcloneView에서 Seafile에서 Koofr로의 전송 모니터링하기" class="img-large img-center" />

## Seafile을 종료하기 전에 Folder Compare로 검증하기

서버를 폐기하기 전에 한쪽에는 Seafile 라이브러리, 다른 쪽에는 Koofr 폴더를 두고 **Compare**를 여세요. 왼쪽에만 있는 파일과 다른 파일로 필터링해 도착하지 않은 항목을 찾은 다음, **Copy right**로 빈 곳을 채우세요. 이동 중에도 사람들이 Seafile에서 계속 작업했다면 Copy 작업을 다시 실행하세요. 새 파일이나 변경된 파일만 전송됩니다.

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="RcloneView에서 마이그레이션 후 Seafile과 Koofr 폴더 비교하기" class="img-large img-center" />

## 시작하기

1. [rcloneview.com](https://rcloneview.com/src/download.html)에서 **RcloneView를 다운로드**하세요.
2. Seafile 서버와 Koofr 계정을 리모트로 추가하세요.
3. Seafile 라이브러리마다 Copy 작업을 하나씩 만들고 각각 Dry Run으로 확인하세요.
4. 작업을 실행한 다음, Seafile을 종료하기 전에 Folder Compare로 결과를 확인하세요.

복사, 비교, 동기화는 모두 FREE 라이선스에 포함되어 있으므로, 서버를 내리기 전에 전체 마이그레이션을 실행하고 검증할 수 있습니다.

---

**관련 가이드:**

- [Seafile 스토리지 관리 — RcloneView로 파일 동기화 및 백업하기](https://rcloneview.com/support/blog/manage-seafile-cloud-sync-backup-rcloneview)
- [Koofr 스토리지 관리 — RcloneView로 파일 동기화 및 백업하기](https://rcloneview.com/support/blog/manage-koofr-cloud-sync-backup-rcloneview)
- [Box에서 Koofr로 마이그레이션 — RcloneView로 파일 전송하기](https://rcloneview.com/support/blog/migrate-box-to-koofr-rcloneview)

<CloudSupportGrid />
