---
slug: fix-mount-manager-edit-delete-greyed-out-rcloneview
title: "Mount Manager의 Edit·Delete 비활성화 해결 — RcloneView에서 마운트 설정 변경하기"
authors:
  - steve
description: "RcloneView Mount Manager에서 Edit이나 Delete가 회색으로 비활성화되나요? 마운트된 드라이브가 잠기는 이유, 안전하게 언마운트하는 방법, 캐시와 드라이브 설정을 바꾸는 방법을 알아보세요."
keywords:
  - RcloneView Mount Manager
  - 마운트 편집 비활성화
  - RcloneView 마운트 삭제 불가
  - 마운트 설정 변경
  - 클라우드 드라이브 언마운트
  - rclone 마운트 설정 GUI
  - VFS 캐시 모드 변경
  - 클라우드 드라이브 문제 해결
  - 마운트 Open 버튼 비활성화
tags:
  - RcloneView
  - troubleshooting
  - tips
  - mount
  - vfs
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Mount Manager의 Edit·Delete 비활성화 해결 — RcloneView에서 마운트 설정 변경하기

> Mount Manager에서 Edit이나 Delete 버튼이 반응하지 않는다면 마운트가 아직 활성 상태인 것입니다. 먼저 언마운트하고, 설정을 바꾼 뒤, 다시 마운트하세요.

클라우드 드라이브의 캐시 모드를 바꾸거나 다른 드라이브 문자를 지정하려고 Mount Manager를 열었는데 **Edit**과 **Delete** 버튼이 비활성화되어 있습니다. 고장 난 것이 아닙니다. RcloneView는 마운트가 활성 상태인 동안 그 마운트의 구성을 잠급니다. 이 가이드에서는 그 규칙, 변경 사항을 안전하게 적용하는 방법, 그리고 **Open**이 비활성화되는 관련 사례를 설명합니다. 마운트 전용 도구와 달리 RcloneView는 FREE 라이선스에서도 동기화와 폴더 비교까지 지원합니다.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## 버튼이 비활성화되는 이유

Mount Manager는 각 마운트의 상태에 따라 다른 작업을 보여 줍니다. **Mounted** 항목에서는 **Unmount**와 **Open**(파일 탐색기에서 열기)을 사용할 수 있습니다. **Unmounted** 항목에서는 **Mount**, **Edit**, **Delete**를 사용할 수 있습니다. 따라서 드라이브가 마운트된 동안에는 Edit과 Delete가 비활성화되고, 언마운트된 동안에는 Open이 비활성화됩니다.

이 잠금은 실행 중인 드라이브의 대상, 캐시 모드, 리모트 경로가 열린 파일 아래에서 바뀌는 것을 막아 줍니다. 마운트된 `S:` 드라이브에서 프로젝트를 열어 둔 영상 편집자를 떠올려 보세요. 작업 도중 캐시 설정을 바꾸면 반쯤 기록된 파일이 일관성 없는 상태로 남을 수 있습니다.

<img src="/support/images/en/howto/rcloneview-basic/mount-from-mount-manager.png" alt="Mount Manager in RcloneView showing mounted and unmounted drives" class="img-large img-center" />

## 안전하게 언마운트한 뒤 편집하기

1. 마운트된 드라이브를 사용하는 파일과 애플리케이션을 닫고, 대기 중인 업로드가 끝나도록 둡니다. 기본 **writes** 캐시 모드에서는 최근에 저장한 파일이 백그라운드에서 아직 업로드 중일 수 있으므로, 언마운트하기 전에 완료될 시간을 주세요.
2. Mount Manager에서 드라이브를 선택하고 **Unmount**를 클릭합니다. 시스템 트레이 아이콘의 Mount 메뉴에서 전환할 수도 있습니다.
3. 항목이 Unmounted로 표시되고 **Edit**과 **Delete**를 사용할 수 있게 됩니다.
4. **Edit**을 클릭해 필요한 내용을 바꾼 다음, **Save and mount**를 눌러 새 설정으로 드라이브를 다시 연결합니다.

파일이 아직 열려 있어 Unmount가 실패하면, 해당 파일을 붙잡고 있는 애플리케이션(마운트된 폴더에 머물러 있는 터미널도 포함)을 닫고 다시 시도하세요.

<img src="/support/images/en/howto/rcloneview-basic/mount-from-remote-explorer.png" alt="Mounting a cloud folder from the Remote Explorer in RcloneView" class="img-large img-center" />

## 이 기회에 다시 살펴볼 만한 설정

편집 대화 상자는 마운트 관련 불만의 대부분을 일으키는 옵션을 점검하기 좋은 때입니다.

- **Cache mode** — off, minimal, writes(기본값), full. 큰 파일에 임의 접근이 필요한 앱은 full에서 더 잘 동작하는 경우가 많습니다.
- **Maximum cache size** — 기본값은 비어 있음(rclone 기본값, 무제한). 캐시가 로컬 디스크를 채우고 있다면 `10G` 같은 크기로 한도를 설정하세요.
- **Folder listing cache time** — 폴더 목록을 얼마나 오래 신뢰할지 정합니다. 새 클라우드 파일이 늦게 나타나면 값을 낮추세요.
- **Read only** — 절대 수정되면 안 되는 아카이브 드라이브에 유용합니다.
- **Mount location** — Windows에서는 드라이브 문자, macOS와 Linux에서는 사용자 지정 경로입니다.
- **Auto mount** — 시작 시 드라이브를 다시 마운트합니다(PLUS 라이선스).

<img src="/support/images/en/blog/new-remote.png" alt="Reviewing remote and mount configuration in RcloneView" class="img-large img-center" />

## Delete가 올바른 선택일 때

마운트 항목을 삭제하면 마운트 구성만 제거되며, 리모트나 클라우드 파일은 삭제되지 않습니다. 더 이상 필요 없는 드라이브라면 언마운트한 뒤 항목을 삭제해 Mount Manager를 깔끔하게 유지하세요. 언제든 Remote Explorer에서 다시 만들 수 있습니다.

## 시작하기

1. [rcloneview.com](https://rcloneview.com/src/download.html)에서 **RcloneView를 다운로드**합니다.
2. Remote 탭에서 **Mount Manager**를 열고 변경하려는 드라이브의 상태를 확인합니다.
3. 열린 파일을 닫은 뒤 드라이브를 **Unmount**하여 Edit과 Delete의 잠금을 해제합니다.
4. 설정을 편집하고 **Save and mount**를 클릭해 적용합니다.

마운트/언마운트 규칙만 알면, 클라우드 드라이브 설정 변경은 추측이 아닌 일상적인 작업이 됩니다.

---

**관련 가이드:**

- [마운트 드라이브 문자 충돌 해결 — RcloneView로 Windows 클라우드 스토리지 문제 해결하기](https://rcloneview.com/support/blog/fix-mount-drive-letter-conflict-windows-rcloneview)
- [읽기 전용 마운트 — RcloneView로 클라우드 파일을 실수로부터 보호하기](https://rcloneview.com/support/blog/read-only-mount-protect-cloud-files-rcloneview)
- [시작 시 자동 마운트 — RcloneView로 항상 준비된 클라우드 드라이브](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)

<CloudSupportGrid />
