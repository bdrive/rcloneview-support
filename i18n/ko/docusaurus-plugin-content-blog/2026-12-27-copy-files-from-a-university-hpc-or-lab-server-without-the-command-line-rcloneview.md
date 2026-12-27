---
slug: copy-files-from-a-university-hpc-or-lab-server-without-the-command-line-rcloneview
title: "명령줄 없이 대학 HPC 클러스터나 연구실 서버에서 파일 복사하기 — RcloneView"
authors:
  - morgan
description: "RcloneView로 대학 HPC 클러스터나 연구실 서버의 파일을 노트북이나 OneDrive로 복사하세요. SFTP 또는 SMB 설정, SSH 키 로그인, 드래그 앤 드롭을 다룹니다."
keywords:
  - 명령줄 없이 대학 HPC 클러스터나 연구실 서버에서 파일 복사
  - HPC 클러스터에서 노트북으로 파일 다운로드
  - HPC 파일 전송 GUI
  - 연구자용 SFTP 클라이언트
  - 연구실 서버 파일을 OneDrive로 복사
  - SSH 키 SFTP 로그인 GUI
  - 클러스터 데이터 전송 노드 SFTP
  - SMB 연구실 공유 파일 복사
  - RcloneView SFTP
tags:
  - RcloneView
  - sftp
  - smb
  - onedrive
  - university
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 명령줄 없이 대학 HPC 클러스터나 연구실 서버에서 파일 복사하기 — RcloneView

:::tip[빠른 답변]

- 클러스터의 파일 전송 노드를 RcloneView에 SFTP 리모트로 추가하고(연구실 파일 공유라면 SMB), 내 디스크나 OneDrive 옆에 열어 결과 파일을 끌어다 놓으세요.
- 네 단계입니다. 전송 호스트 이름, 포트, 사용자 이름, 클러스터에 등록된 SSH 키를 준비하세요. 복사 자체에는 터미널이 필요 없습니다.
- 연결, 탐색, 미리 보기, 드래그 앤 드롭은 모두 무료입니다. 일정에 따라 복사를 반복하려면 Job Scheduling(PLUS)이 필요합니다.

:::

밤사이 작업이 끝났고, 클러스터의 폴더에 40GB의 결과가 쌓여 있습니다. 그룹 미팅 전에 노트북에 그래프가 있어야 하고, 원시 출력은 대학 OneDrive에 넣어야 합니다. 클러스터 가이드는 `scp`와 `rsync`로 답하지만, 여러분은 두 폴더를 보면서 끌어다 놓고 싶습니다.

<!-- truncate -->

## 시작하기 전에

- **로그인 노드가 아닌 전송 호스트.** 많은 클러스터가 파일 이동용 장비를 따로 둡니다. 예를 들어 USC의 연구 컴퓨팅 센터는 사용자에게 `hpc-transfer1.usc.edu` 또는 `hpc-transfer2.usc.edu`에 연결하라고 안내합니다([CARC 가이드](https://www.carc.usc.edu/user-guides/research-data-management/transferring-data/transferring-data-gui), 2026년 12월 기준). 여러분의 클러스터 가이드에서 "transferring data"를 찾아 호스트와 포트를 적어 두세요.
- **클러스터가 허용하는 SSH 키.** 키를 만들고 등록하는 방법은 클러스터 가이드에 있습니다. 보통 한 번만 하면 되며, 명령을 써야 할 수도 있습니다.
- **VPN 접속** — 캠퍼스 밖에서 서버에 접근할 수 없는 경우에 필요합니다.
- **데이터를 옮겨도 된다는 허가.** USC 가이드는 가능하면 기밀 정보를 제외하라고 요청합니다. 노트북이나 클라우드로 옮기기 전에 여러분의 데이터 규정을 확인하세요.
- **RcloneView 1.7 이상** — Windows, macOS 또는 Linux 컴퓨터에 설치합니다. 외부에서 클러스터에 연결하는 데스크톱 앱이므로 클러스터에는 아무것도 설치하지 않습니다.

### 비밀번호, 키, Duo 중 무엇을 쓸까요?

가능하면 키를 사용하세요. 일부 클러스터는 연결할 때마다 Duo 같은 2단계 인증을 요구합니다. 전송 도구는 연결을 여러 개 열 수 있고, 대화형 프롬프트가 여러분에게 전혀 표시되지 않을 수도 있습니다. USC 가이드는 Duo가 필수라고 하므로, 여러분의 클러스터가 SFTP용 키 기반 로그인을 제공하는지, 그 후에도 프롬프트가 뜨는지 확인하세요.

## 1단계 — 서버를 리모트로 추가하기

**클러스터나 Linux 연구실 서버인 경우(SFTP):**

1. **Remote** 탭에서 **+ New Remote**를 클릭하고 **SFTP**를 선택합니다.
2. **Remote name:** `Cluster`처럼 알아보기 쉬운 이름을 입력합니다.
3. **host:** 전송 노드를 입력합니다(예: `transfer.hpc.example.edu`). **port:** 가이드에 다른 값이 없다면 `22`입니다.
4. **user:** 클러스터 사용자 이름입니다. 이메일 주소와 다를 수 있습니다.
5. **pass**는 비워 둡니다. **Show advanced options**를 클릭하고 `key_file`에 개인 키 경로를 입력합니다(예: `C:\Users\you\.ssh\id_ed25519` 또는 `~/.ssh/id_ed25519`). `.pub` 파일이 아니라 개인 키를 고르세요.
6. **Add Remote**를 클릭합니다.

키에 암호가 걸려 있다면: 2026년 12월 기준 [rclone의 SFTP 페이지](https://rclone.org/sftp/)에 따르면, 최신 OpenSSH 형식의 암호로 보호된 키는 ssh-agent를 통해서만 불러올 수 있습니다. 이 경우 컴퓨터의 에이전트에 키를 불러오고 `key_file`과 **pass**를 모두 비워 두세요.

**Windows 방식의 연구실 공유인 경우(SMB):**

1. **+ New Remote**를 클릭하고 **SMB / CIFS**를 선택합니다.
2. **host**, **user**, **pass**를 입력합니다. **port**는 `445`로 둡니다.
3. IT 부서에서 도메인을 알려 주었다면 **domain**의 `WORKGROUP`을 대학 도메인으로 바꿉니다.
4. **Add Remote**를 클릭합니다.

이제 서버가 Explorer 창에 열려야 합니다. SFTP 리모트는 홈 디렉터리에서 시작하고, SMB 리모트는 공유 목록에서 시작합니다. 기본 입력란은 [SFTP 가이드](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)에서 설명합니다.

## 2단계 — 파일을 받을 위치 열기

1. 서버는 오른쪽 창에 두고 결과 폴더로 이동합니다.
2. **내 컴퓨터로:** 왼쪽 창에서 **Local Disk** 탭을 열고 폴더를 고릅니다.
3. **OneDrive로:** 왼쪽 창에서 **+**, **New Remote**를 차례로 클릭하고 **Microsoft OneDrive**를 선택합니다. 이름을 입력하고 **Add Remote**를 클릭합니다. 브라우저 창이 열리면 대학 계정으로 로그인하세요.
4. 이번 실행 결과를 담을 폴더를 만듭니다. 마우스 오른쪽 버튼을 클릭하고 **New Folder**를 선택하세요.

이제 두 위치가 나란히 보여야 하며, 스토리지가 정보를 제공하는 경우 창 위쪽에 여유 공간이 표시됩니다.

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-01.png" alt="Windows의 RcloneView에 Explorer 창 두 개가 열린 화면. 왼쪽은 사진 12장이 있는 Google Drive 폴더, 오른쪽은 사진 6장이 있는 SFTP 서버 폴더이며, 각각 폴더 트리와 여유 공간이 표시됨" class="img-large img-center" />

스크린샷은 데모 SFTP 서버와 Google Drive를 사용했습니다. 클러스터와 OneDrive도 똑같이 두 창에 놓입니다.

OneDrive가 로그인 대신 승인 메시지를 보여 준다면 대학에서 외부 앱을 제한하는 것입니다. [OneDrive for Business 연결 시 "Need admin approval"](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)을 참고하세요.

## 3단계 — 미리 보고 필요한 파일 선택하기

1. 서버 창에서 이미지나 PDF를 클릭합니다. 50MB 이하 파일이면 목록 옆에 미리 보기가 열립니다.
2. 복사할 파일을 선택합니다. **Ctrl + Click**은 파일을 하나씩, **Shift + Click**은 범위를 선택합니다.
3. 폴더 전체를 복사하려면 노트북 디스크를 쓰기 전에 폴더를 마우스 오른쪽 버튼으로 클릭하고 **Get Size**를 선택해 크기를 확인하세요.

이제 목록에서 선택한 항목에 체크 표시가 보여야 합니다.

<img src="/support/images/en/captures/windows/file-preview-win-dark-01.png" alt="SFTP 서버의 이미지 하나가 선택되어 있고 창 오른쪽 끝에 미리 보기가 열린 RcloneView" class="img-large img-center" />

## 4단계 — 파일 끌어다 놓기

1. 선택한 파일을 서버 창에서 대상 창으로 끌어다 놓습니다.
2. 팝업이 묻는다면 복사를 확인합니다.
3. 아래쪽 **Transfer** 탭에서 진행 상황을 봅니다.

서로 다른 두 리모트 사이에서 끌어다 놓으면 **복사**이며 원본은 서버에 남습니다. 같은 리모트 안에서 끌어다 놓으면 **이동**이므로, 두 창 모두 클러스터를 보여 줄 때는 주의하세요.

이제 **Transfer** 탭에 파일별 행이 있는 **Copy** 항목이 보여야 합니다.

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-02.png" alt="드래그 앤 드롭 복사를 마친 RcloneView. 두 창 모두 파일 12개를 보여 주고, Transfer 탭에는 100% Success로 표시된 Copy 작업과 파일별 행이 있음" class="img-large img-center" />

스크린샷은 반대 방향, 즉 Google Drive에서 데모 서버로 복사한 모습입니다. 그 방향도 방법은 같습니다. 컴퓨터의 입력 파일이나 스크립트를 서버 창으로 끌어다 놓으세요.

클러스터에서 OneDrive로 복사할 때는 여러분의 컴퓨터가 작업을 처리합니다. 복사가 끝날 때까지 컴퓨터를 절전 모드로 두지 말고, VPN이 필요하다면 연결을 유지하세요.

## 제대로 되었는지 확인하기

1. **Transfer** 탭에 **Success**와 100%가 표시되어야 합니다. **Failed/Canceled** 필터는 비어 있어야 합니다.
2. 두 창 아래쪽의 파일 수와 전체 크기를 비교합니다.
3. 큰 폴더라면 양쪽에서 같은 폴더를 열고 **Home** 탭의 **Compare**를 클릭합니다. **Show left-only files**와 **Show right-only files**로 한쪽에 없는 파일을 확인할 수 있습니다([폴더 내용 비교](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)).
4. 클러스터의 스크래치 공간을 정리하기 전에 이 확인을 마치세요.

<RvCta title="클러스터와 노트북을 나란히" subtitle="SFTP로 전송 노드에 연결하고, 결과를 미리 본 다음 내 디스크나 OneDrive로 끌어다 놓으세요." bullets={["양식에 입력하는 SSH 키 로그인", "서버와 클라우드 간 드래그 앤 드롭", "Windows, macOS, Linux에서 무료"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 더 나아가기

매일 같은 폴더에 새 결과가 쌓인다면 복사를 작업으로 저장하세요. 두 폴더를 열고 **Home** 탭에서 **Copy**를 클릭한 다음, 작업 이름을 정하고 **Save to Jobs**를 클릭합니다. 직접 실행하는 것은 무료이며, 이미 있고 변경되지 않은 파일은 건너뜁니다.

직접 실행하지 않아도 돌아가게 하려면 작업의 예약 단계에서 **Job Scheduling**(PLUS — 14일 무료 체험에 포함)을 추가하세요. 그 시각에 RcloneView가 실행 중이어야 하고 로그인이 프롬프트 없이 되어야 합니다. 키를 써야 하는 또 하나의 이유입니다. 스크립트가 같은 이름의 파일을 덮어쓴다면 **Keep old versions**(PLUS)가 이전 사본을 바꾸지 않고 날짜가 붙은 폴더로 옮깁니다.

무엇이든 예약하기 전에 클러스터가 무인 전송을 허용하는지 확인하세요.

## 실패할 때

| 증상 | 원인 | 해결 방법 |
|---|---|---|
| **Sign-in failed**, "ssh: unable to authenticate"와 "no supported methods remain" 표시 | 사용자 이름이나 비밀번호가 틀렸거나, 키가 등록되지 않았거나, 서버가 2단계 인증을 요구함 | **Edit Remote**를 클릭하고 `user`와 `key_file`을 확인. 클러스터에 Duo가 필요하면 지원팀에 키 기반 SFTP를 문의([키 문제 해결 더 보기](https://rcloneview.com/support/blog/fix-sftp-public-key-authentication-errors-rcloneview)) |
| 연결 시간이 초과됨 | 캠퍼스 밖에서 VPN 없이 접속했거나 호스트 또는 포트가 틀림 | VPN에 연결하고 문서에 있는 전송 노드를 사용([시간 초과 해결](https://rcloneview.com/support/blog/fix-sftp-connection-refused-timeout-rcloneview)) |
| 다른 곳에서는 되는 키가 여기서는 안 됨 | 키에 암호가 있고 최신 OpenSSH 형식임 | ssh-agent에 불러오고 `key_file`은 비워 둠 |
| 홈 폴더는 보이는데 프로젝트 폴더가 안 보임 | 프로젝트와 스크래치 저장소는 홈 디렉터리 밖에 있는 경우가 많음 | 전체 경로를 문의해 Path Bar에 입력. 열리지 않으면 홈 폴더에 링크를 만들어 달라고 지원팀에 요청 |
| 몇 개 파일만 실패하고 나머지는 도착함 | 서버에서 여러분의 계정에 읽기 권한이 없음 | 소유자에게 읽기 권한을 요청한 뒤 그 파일들을 다시 복사 |

RcloneView 1.6 이상은 비밀번호를 한 번만 확인하고 서버가 거부하면 멈춥니다. 계속 재시도하지 않으므로 오타 한 번으로 시도 횟수를 다 쓰고 계정이 잠기는 일이 없습니다. **Retry**를 클릭하기 전에 입력값을 고치세요.

## 자주 묻는 질문

**클러스터에 RcloneView를 설치해도 되나요?** 아니요. 화면이 필요한 데스크톱 앱입니다. 여러분의 컴퓨터에서 실행하고 연결하세요.

**진짜 서버와 통신하는지 확인하나요?** 기본적으로는 하지 않습니다. [문서](https://rclone.org/sftp/)에 설명된 대로 rclone은 `known_hosts_file` 옵션을 설정하지 않으면 서버의 호스트 키를 검증하지 않습니다. 보안 정책에서 요구한다면 설정하세요.

**한 서버에서 다른 서버로 바로 복사할 수 있나요?** 네. 각각 리모트로 열고 창 사이에서 끌어다 놓으세요. 데이터는 여러분의 컴퓨터를 거칩니다.

## 무료 기능과 PLUS가 필요한 기능

- SFTP, SMB, OneDrive 리모트: 무료
- Explorer, 파일 미리 보기, 드래그 앤 드롭: 무료
- Folder Compare와 직접 실행하는 Copy 작업: 무료
- Job Scheduling: PLUS
- Keep old versions: PLUS

PLUS 기능은 14일 무료 체험에 포함됩니다. [가격](https://rcloneview.com/src/pricing.html)을 확인하세요.

## 다음 단계

클러스터에서 결과를 옮겼으니 두 번째 보관 장소를 마련하세요: [연구 데이터를 외부에 백업하고 체크섬으로 확인하기](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview).

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [USC CARC: 그래픽 사용자 인터페이스로 데이터 전송하기](https://www.carc.usc.edu/user-guides/research-data-management/transferring-data/transferring-data-gui) · [rclone SFTP 백엔드](https://rclone.org/sftp/) · [rclone SMB 백엔드](https://rclone.org/smb/)

---

**관련 가이드:**

- [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [RcloneView로 파일 관리하기](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage)
- [연구 데이터를 S3 또는 Backblaze B2에 외부 백업하고 체크섬으로 모든 파일 확인하기](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview)
- [Copy, Sync, Move 비교: 파일을 삭제하는 것은?](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)

<CloudSupportGrid />
