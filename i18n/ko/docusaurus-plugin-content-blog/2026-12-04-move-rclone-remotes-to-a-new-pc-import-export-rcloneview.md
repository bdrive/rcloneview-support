---
slug: move-rclone-remotes-to-a-new-pc-import-export-rcloneview
title: "rclone 리모트를 새 PC로 옮기기: 리모트 가져오기 / 내보내기 — 단계별 가이드"
authors:
  - robin
description: "RcloneView의 리모트 가져오기 / 내보내기로 rclone 리모트를 새 PC로 옮기세요. rclone.conf를 읽고, 이름 충돌을 정리하고, 필요한 곳에서만 다시 로그인합니다."
keywords:
  - rclone 리모트 새 PC로 옮기기
  - rclone 리모트 가져오기 내보내기
  - rclone 설정을 다른 컴퓨터로 옮기기
  - rclone.conf 새 컴퓨터로 복사
  - RcloneView Import remotes from a file
  - 새 노트북 rclone 리모트 Google Drive OneDrive S3
  - 비밀번호와 토큰 없이 rclone 리모트 내보내기
  - rclone 설정 파일 위치
  - empty token found rclone config reconnect
  - RcloneView Remote Manager 가져오기
tags:
  - RcloneView
  - rclone
  - migration
  - feature
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# rclone 리모트를 새 PC로 옮기기: 리모트 가져오기 / 내보내기 — 단계별 가이드

:::tip[빠른 답변]

- 이전 컴퓨터에서 `rclone.conf`를 가져온 다음(RcloneView에서 내보내거나 rclone CLI가 쓰는 파일을 복사), 새 PC에서 **Remote Manager**를 열고 **Import remotes from a file…**을 선택합니다.
- 4단계이며 새 PC에서는 터미널이 필요 없습니다. RcloneView 1.7 이상과 이전 컴퓨터의 파일에 접근할 수 있어야 합니다.
- 가져오기와 내보내기는 Remote Import & Export(PLUS, 자체 7일 체험 제공)입니다. **Undo a recent import**와 **Where are my remotes saved?**는 무료입니다.

:::

여러 해 동안 명령줄에서 rclone을 써 왔습니다. 자체 클라이언트 ID를 쓰는 Google Drive 리모트, 업무용 OneDrive 리모트, 보관용 Amazon S3 버킷이 있습니다. 이제 책상 위에 새 PC가 있고, `rclone config`를 세 번이나 다시 거치거나 복사한 파일 때문에 나중에 "empty token found"를 보게 되는 일은 피하고 싶습니다. 이 가이드는 모든 리모트를 한 번에 옮기고, 어디에서 아직 로그인이 필요한지 정확히 보여 줍니다.

<!-- truncate -->

## 새로운 기능

Windows, macOS, Linux용 RcloneView 1.7 이상에는 Remote Import & Export(PLUS — 14일 무료 체험에 포함되며, FREE에서도 자체 7일 체험 제공)가 추가되었습니다. **Remote Manager**에 툴팁이 "Back up or restore remotes"인 메뉴가 생깁니다. 이 메뉴는 어떤 rclone 설정 파일이든 읽어 이미 가진 리모트와 비교하고, 리모트마다 어떻게 처리할지 정하게 해 줍니다. 또한 리모트를 파일로 내보낼 수 있으며, 원하면 비밀번호와 토큰을 빼고 내보낼 수 있습니다. RcloneView는 rclone CLI와 같은 `rclone.conf` 형식을 쓰므로, CLI만 쓰던 컴퓨터의 파일도 RcloneView에서 내보낸 파일과 똑같이 가져올 수 있습니다.

## 시작하기 전에

- 새 PC에 RcloneView 1.7 이상 설치([다운로드 페이지](https://rcloneview.com/src/download.html)).
- 이전 컴퓨터에 접근할 수 있거나, USB 메모리 또는 접근 가능한 폴더에 그 `rclone.conf` 사본이 있어야 합니다.
- 새 PC가 **Embedded Rclone**(기본값)에 연결되어 있어야 합니다. RcloneView가 외부 rclone에 연결된 동안에는 가져오기를 쓸 수 없습니다.
- 이전 설정이 설정 비밀번호로 암호화되어 있다면, 먼저 그 비밀번호를 제거할 계획(1단계 참조).
- 약 10분, 그리고 다시 인증하기로 한 OAuth 리모트마다 브라우저 로그인 한 번.

## 1단계 — 이전 컴퓨터에서 rclone.conf 가져오기

이전 컴퓨터에 맞는 경로를 고르세요.

**경로 A — 이전 컴퓨터에서 RcloneView 1.7 이상을 쓰는 경우**

1. **Remote** 탭을 열고 **Remote Manager**를 클릭합니다.
2. 툴팁이 "Back up or restore remotes"인 메뉴 버튼을 클릭하고 **Export remotes to a file…**을 선택합니다.
3. **Leave out passwords and tokens**를 켤지 정합니다. 켜면 대화 상자가 파일을 "Safe to share"로 표시하지만, 새 PC에서 모든 OAuth 리모트에 다시 로그인해야 합니다. 끄면 파일에 작동하는 토큰이 들어가므로 비밀번호처럼 다루고, 이전이 끝나면 삭제하세요.
4. 새 PC에서 읽을 수 있는 곳에 파일을 저장합니다.

이제 선택한 폴더에 내보낸 파일이 보여야 합니다.

<img src="/support/images/en/captures/windows/remote-import-export-win-dark-01.png" alt="Windows의 RcloneView: Remote Manager 위에 열린 Export remotes 창, Leave out passwords and tokens가 켜져 있고 Safe to share로 표시됨" class="img-large img-center" />

**경로 B — 이전 컴퓨터에 rclone CLI만 있는 경우**

1. 이전 컴퓨터에서 `rclone config file`을 실행합니다. [rclone 문서](https://rclone.org/docs/#config-string)에 설명된 대로 설정 파일의 위치를 출력합니다.
2. 그 `rclone.conf`를 USB 메모리나 공유 폴더로 복사합니다.
3. 설정에 설정 비밀번호가 있다면(rclone이 명령마다 비밀번호를 묻는 경우), 먼저 `rclone config`에서 `s) Set configuration password`로 제거한 뒤 다시 복사하세요. RcloneView는 암호화된 설정 파일은 가져오지 않습니다.

이제 `[gdrive]`, `type = drive` 같은 줄로 시작하는 일반 텍스트 `rclone.conf`가 있어야 합니다.

## 2단계 — 새 PC에서 가져오기 열기

1. 새 PC의 RcloneView에서 **Remote** 탭을 열고 **Remote Manager**를 클릭합니다.
2. 툴팁이 "Back up or restore remotes"인 메뉴 버튼을 클릭합니다.
3. **Import remotes from a file…**을 선택하고 1단계의 `rclone.conf`를 고릅니다.

이제 파일의 모든 리모트가 새 리모트, 동일, "Same name, different settings"로 분류된 목록이 보여야 합니다.

## 3단계 — 이름 충돌 정리하기

깨끗한 새 PC에서는 모든 리모트가 새 리모트로 표시되므로 정할 것이 없습니다. 이미 리모트를 한두 개 직접 추가했다면 일부 이름이 겹칩니다.

1. "Same name, different settings"로 표시된 리모트마다 **See what's different**를 클릭합니다. 차이 화면은 비밀 정보를 숨기므로 공유 화면에서 봐도 안전합니다.
2. 세 가지 중 하나를 선택합니다.
   - **Keep mine** — 이 PC의 리모트를 그대로 둡니다.
   - **Use imported** — 파일의 버전으로 바꿉니다.
   - **Keep both** — 기존 것을 두고 가져온 것을 옆에 추가합니다.
3. 가져오기를 확인합니다.

이제 가져온 리모트가 **Remote Manager**에 카드로 표시되고, 탐색기 창에서 열 수 있어야 합니다.

## 4단계 — 토큰이 빠진 곳에서 다시 로그인하기

자격 증명이 파일에 함께 들어온 리모트는 바로 열립니다. 나머지는 다음과 같이 합니다.

1. **Remote Manager**에서 Google Drive 또는 OneDrive 카드의 **Edit**를 클릭합니다.
2. 리모트를 다시 인증하고 해당 계정의 브라우저 로그인을 마칩니다. Google Drive라면 파일에 들어 있던 `client_id`와 `client_secret`을 그대로 두어 자체 클라이언트 ID를 계속 쓰세요. 리모트에 클라이언트 ID가 없으면 RcloneView가 **How to create your own client ID** 링크가 있는 안내를 표시합니다.
3. Amazon S3는 **Access Key ID**와 **Secret Access Key** 필드를 확인하고 비어 있는 값을 입력합니다.

이제 각 리모트를 열어 폴더 목록을 볼 수 있어야 합니다.

## 제대로 되었는지 확인하기

- 각 리모트를 탐색기 창에서 엽니다. 폴더 목록이 보이면 자격 증명이 작동하는 것입니다.
- RcloneView가 어떤 파일을 쓰는지 모르겠다면? 같은 메뉴의 **Where are my remotes saved?**(무료)가 `rclone.conf` 경로를 보여 주고 복사해 줍니다.
- 잘못된 파일을 가져왔다면? **Undo a recent import**(무료)가 가져오기 전에 RcloneView가 보안 저장소에 남긴 스냅숏을 복원합니다.

<RvCta title="모든 리모트를 한 번의 가져오기로 옮기기" subtitle="RcloneView는 이미 가진 rclone.conf를 읽어 무엇이 다른지 보여 주고, rclone config 질문 없이 리모트마다 유지, 교체 또는 복제를 고르게 해 줍니다." bullets={["Import remotes from a file (PLUS)", "Undo a recent import는 무료", "rclone CLI와 같은 rclone.conf"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 더 나아가기

리모트는 설정의 절반일 뿐입니다. 저장된 작업은 따로 보관되므로 다음으로 옮기세요. **Job Manager**에서 이전 컴퓨터의 **Export**는 작업을 `rclone_jobs_~.json` 파일로 저장하고, 새 PC의 **Import**는 그 파일을 불러옵니다. 이것은 Job Import & Export(PLUS, 역시 7일 체험 제공, 1.7 이전에는 무료)입니다. 리모트 이름이 그대로 넘어왔다면 가져온 작업이 올바른 리모트를 가리킵니다.

## 실패할 때

| 증상 | 원인 | 해결 |
|---|---|---|
| 가져오기가 파일을 거부함 | 설정이 설정 비밀번호로 암호화됨 | 이전 컴퓨터에서 비밀번호를 제거하고 다시 복사합니다. [rclone 설정 비밀번호 오류 해결](https://rcloneview.com/support/blog/fix-rclone-config-password-errors-rcloneview) 참조 |
| 메뉴에서 가져오기를 쓸 수 없음 | RcloneView가 외부 rclone에 연결됨 | **Settings** > **Rclone Connections**에서 Embedded Rclone으로 다시 전환합니다 |
| `empty token found - please run "rclone config reconnect gdrive:"` | 토큰이 파일에서 빠졌거나 기록된 적이 없음 | 리모트의 **Edit**를 클릭하고 다시 로그인합니다(4단계) |
| 이전 리모트에서 Google 로그인이 실패함 | 리모트가 오래되었거나 삭제된 클라이언트 ID를 사용함 | 새 클라이언트 ID를 만듭니다: [단계별 가이드](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview) |
| 가져온 리모트가 원하던 리모트를 대체함 | 충돌 시 **Use imported**를 선택함 | **Undo a recent import** 후 다시 가져오고 **Keep both**를 선택합니다 |

## 자주 묻는 질문

**rclone.conf를 그냥 제자리에 복사해도 되나요?** 됩니다. rclone 포럼의 답변이 바로 그 방법입니다. rclone을 설치하고 `rclone config file`을 실행한 뒤 이전 파일을 그 경로에 두면 됩니다([스레드](https://forum.rclone.org/t/how-to-move-rclone-to-a-new-pc-the-remote-drive-isnt-changing/34244)). 가져오기는 단순 복사에 없는 것을 더해 줍니다. 기존 리모트와의 비교, 리모트별 선택, 그리고 되돌리기입니다.

**복사한 토큰이 계속 작동하나요?** 항상 그렇지는 않습니다. rclone 포럼의 한 사용자는 복사한 Google Drive 리모트가 새 컴퓨터에서 작동하지 않았다고 [보고](https://forum.rclone.org/t/move-rclone-config-to-another-machine/33472)했고, 제안된 해결책은 `rclone config reconnect`였습니다. 이전 후 리모트가 실패하면 **Edit**에서 다시 로그인하세요.

## 무료 기능과 PLUS가 필요한 기능

- Import remotes from a file / Export remotes to a file: PLUS(Remote Import & Export, 7일 체험).
- Undo a recent import와 Where are my remotes saved?: 무료.
- Remote Manager, Edit Remote, 리모트 탐색: 무료.
- Job Import & Export: PLUS(7일 체험).
- Send to Mobile: 무료.

PLUS 기능은 14일 무료 체험에 포함됩니다. [가격](https://rcloneview.com/src/pricing.html)을 확인하세요.

## 다음 단계

리모트를 옮겼다면 새 설정 자체를 백업하세요. [RcloneView 설정 백업, 복원 및 이전](https://rcloneview.com/support/blog/config-backup-restore-migrate-rcloneview)에서 다음 이전을 위해 사본을 보관하는 방법을 다룹니다.

휴대폰에서도 같은 리모트를 쓸 수 있습니다. **Remote** 탭의 **Send to Mobile**이 QR 코드로 리모트를 RcloneView Mobile에 넘겨 주며, 무료 앱으로 68개 클라우드를 탐색하고 전송할 수 있고 PLUS는 스트리밍, 동기화, 사진 백업, 공간 확보를 더합니다. [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) 또는 [App Store](https://apps.apple.com/app/id6773249753)에서 받고, [RcloneView Mobile이 하는 일](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)을 확인하세요.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [rclone: 설정 파일 위치](https://rclone.org/docs/#config-string) · [rclone 포럼: Move rclone config to another machine](https://forum.rclone.org/t/move-rclone-config-to-another-machine/33472) · [rclone 포럼: How to move rclone to a new PC](https://forum.rclone.org/t/how-to-move-rclone-to-a-new-pc-the-remote-drive-isnt-changing/34244)

---

**관련 가이드:**

- [RcloneView에서 리모트 스토리지 추가 및 관리](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [암호화된 Rclone 설정 파일 사용하기](https://rcloneview.com/support/tutorials/use-encrypted-rclone-config)
- [RcloneView 설정 백업, 복원 및 이전 — 완전 가이드](https://rcloneview.com/support/blog/config-backup-restore-migrate-rcloneview)
- [rclone용 Google Drive 클라이언트 ID 직접 만들기 — 단계별 가이드(2026)](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)

<CloudSupportGrid />
