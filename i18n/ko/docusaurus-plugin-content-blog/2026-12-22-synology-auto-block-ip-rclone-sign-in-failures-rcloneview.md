---
slug: synology-auto-block-ip-rclone-sign-in-failures-rcloneview
title: "Synology가 IP를 차단했나요? 반복되는 rclone 로그인 실패 멈추기 — 차단 해제, 수정, 재연결"
authors:
  - kai
description: "rclone 로그인 실패가 반복되어 Synology가 IP를 차단했나요? DSM에서 차단을 풀고, RcloneView에 저장된 비밀번호를 고치고, 재발을 막는 방법을 안내합니다."
keywords:
  - Synology가 IP를 차단했나요? 반복되는 rclone 로그인 실패 멈추기
  - Synology 자동 차단 IP 주소
  - Synology IP 주소 차단 해제
  - rclone Synology 로그인 실패
  - rclone SFTP unable to authenticate Synology
  - Synology 허용 목록 IP
  - NAS가 백업 컴퓨터를 차단
  - rclone 잘못된 비밀번호 IP 차단
  - RcloneView Synology NAS
tags:
  - RcloneView
  - synology
  - nas
  - sftp
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Synology가 IP를 차단했나요? 반복되는 rclone 로그인 실패 멈추기 — 차단 해제, 수정, 재연결

:::tip[빠른 답변]

- 이전 비밀번호를 아직 사용하는 모든 것을 멈추고, DSM의 차단 목록에서 내 컴퓨터의 IP 주소를 제거한 다음, RcloneView에서 **Edit Remote**로 비밀번호를 고치세요.
- 다섯 단계이며 터미널은 필요 없습니다. 차단된 컴퓨터에서는 DSM을 열지 못할 수 있으므로 DSM 관리자 계정과 다른 기기가 하나 더 필요합니다.
- RcloneView 1.6 이상은 SFTP, FTP, WebDAV, SMB 리모트에서 비밀번호가 한 번 거부되면 멈추므로 실패 횟수를 계속 늘리지 않습니다. 이 보호 기능은 무료입니다.

:::

금요일에 누군가 사무실 Synology의 비밀번호를 바꿨습니다. 월요일이 되니 야간 백업은 실패했고, 백업 PC에서는 공유 폴더가 열리지 않으며, 다른 사람들은 모두 정상인데 그 컴퓨터에서만 NAS가 죽은 것처럼 보입니다. NAS는 멀쩡합니다. 이전 비밀번호가 너무 여러 번 들어오자 그것을 보낸 컴퓨터를 차단한 것입니다.

<!-- truncate -->

## 이전 비밀번호 하나로 컴퓨터가 차단되는 이유

DSM의 자동 차단 기능은 정해진 시간(분) 안에 정해진 로그인 실패 횟수를 넘긴 IP 주소를 차단합니다. SSH, FTP, SMB, WebDAV, DSM 자체 등이 대상입니다([Synology 지식 센터](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection), 2026년 12월 기준).

백업 도구는 아무도 키보드를 건드리지 않아도 그 횟수에 도달할 수 있습니다. rclone은 실패한 동기화를 기본적으로 3번 시도하고([rclone 문서](https://rclone.org/docs/)), 스크립트나 예약 작업이 나중에 전체 과정을 다시 시작합니다.

RcloneView는 1.6 버전부터 이를 다르게 처리합니다. 비밀번호 로그인을 한 번 확인하고, NAS가 거부하면 연결을 멈추고 알려 줍니다. 1.7부터는 Mount Manager나 작업 창에서 시작한 마운트와 작업에도 같은 **Edit Remote**와 **Retry** 버튼이 나옵니다.

## 시작하기 전에

- **DSM 관리자 계정** 또는 그 계정을 가진 사람.
- **다른 기기**. DSM을 열 수 있도록 사무실의 다른 PC처럼 IP 주소가 다른 기기여야 합니다.
- 백업에 사용하는 **현재 NAS 사용자 이름과 비밀번호**.
- **차단된 컴퓨터의 IP 주소**. 컴퓨터의 네트워크 설정에서 확인합니다. 인터넷을 통해 연결한다면 NAS에는 사무실이나 집의 공인 주소가 보입니다.
- Windows, macOS 또는 Linux 컴퓨터의 **RcloneView 1.7 이상**. 네트워크로 NAS에 접속하는 데스크톱 앱이며, Synology에 설치하지 않습니다.

## 1단계 — 이전 비밀번호를 쓰는 모든 것을 멈추기

차단부터 풀면 다음 시도에서 곧바로 다시 목록에 오를 수 있습니다.

1. RcloneView의 **Transfer** 탭에서 이 NAS와 관련해 실행 중인 작업을 취소합니다.
2. **Remote** 탭에서 **Mount Manager**를 열고 이 NAS를 가리키는 드라이브의 마운트를 해제합니다.
3. 같은 컴퓨터에서 NAS에 로그인하는 rclone 스크립트, 예약 작업, 기타 동기화 도구를 일시 중지합니다.
4. 차단된 것이 공인 주소라면 그 연결을 쓰는 모든 기기에서 똑같이 하세요. 주소 하나를 함께 쓰므로 어느 기기든 차단을 일으킬 수 있습니다.

이제 그 컴퓨터에서 NAS에 접속하려는 것이 아무것도 없어야 합니다.

## 2단계 — DSM 차단 목록에서 내 IP 주소 제거

다음 단계는 DSM 7용 Synology 도움말 페이지를 따른 것입니다.

1. 다른 기기에서 DSM에 관리자로 로그인합니다.
2. **Control Panel** > **Security** > **Protection**으로 이동합니다.
3. **Allow/Block List**를 클릭하고 **Block List** 탭을 엽니다.
4. 내 컴퓨터의 IP 주소를 선택하고 **Remove**를 클릭합니다.

이제 목록에 내 주소가 없어야 합니다. **Enable block expiration**도 확인하세요. **Unblock after (days)** 항목에 값을 넣으면 앞으로의 차단은 그 일수가 지난 뒤 저절로 풀립니다.

내 주소가 목록에 없었다면 자동 차단이 원인이 아닙니다. 대신 [SFTP 연결 거부 및 시간 초과 오류 해결](https://rcloneview.com/support/blog/fix-sftp-connection-refused-timeout-rcloneview)을 참고하세요.

## 3단계 — 비밀번호가 거부된 리모트 찾기

1. RcloneView의 **Remote** 탭에서 **Remote Manager**를 클릭합니다.
2. 저장 공간 차트가 있어야 할 자리에 **Sign-in failed**가 표시된 카드를 찾습니다.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-02.png" alt="정상 작동하는 리모트 세 개에는 저장 공간 차트가, SFTP 리모트 Office NAS에는 자물쇠 아이콘과 Sign-in failed가 표시된 RcloneView Remote Manager" class="img-large img-center" />

3. 그 카드에서 **Open**을 클릭해 이유를 읽습니다. Explorer 패널에 rclone의 메시지가 나오고 그 아래에 **Edit Remote**와 **Retry**가 있습니다.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-01.png" alt="Office NAS에 대해 Sign-in failed, ssh: unable to authenticate, attempted methods none password 메시지, Edit Remote와 Retry 버튼을 보여 주는 RcloneView Explorer 패널" class="img-large img-center" />

이것은 SFTP의 예이며, 문구는 프로토콜과 서버에 따라 다릅니다. "Unable to authenticate"는 NAS가 응답했고 비밀번호를 거부했다는 뜻입니다. 시간 초과는 아예 응답하지 않았다는 뜻이며, 차단된 주소가 이렇게 보일 수 있습니다. rclone 포럼의 한 사용자는 호스팅 업체가 IP를 차단한 뒤 [시간 초과 오류만 나왔다고 보고했습니다](https://forum.rclone.org/t/how-to-make-rclone-slow-ftp/26905).

아직 **Retry**를 클릭하지 마세요. 똑같이 잘못된 비밀번호로는 로그인 실패가 한 번 더 늘어날 뿐입니다.

## 4단계 — 비밀번호 고치기

1. **Edit Remote**를 클릭합니다(또는 **Remote Manager** 카드의 **Edit**).
2. **user**를 확인합니다. 컴퓨터의 사용자 이름이 아니라 NAS 계정 이름이어야 합니다.
3. **pass**에 새 비밀번호를 입력합니다.
4. **host**와 **port**를 아래 표와 비교한 뒤 **Save**를 클릭합니다.

| 연결 | 입력할 내용 | 일반적인 포트 |
|---|---|---|
| SFTP | **host**: NAS 주소, 예: `192.168.1.20` | 22 |
| SMB / CIFS | **host**: NAS 주소, **domain**: 사무실에서 다른 값을 쓰지 않는다면 `WORKGROUP` | 445 |
| WebDAV | **url**: 포트를 포함한 전체 주소, 예: `https://abc.synology.me:5006` | URL에 포함 |

DSM에서 다른 포트를 쓴다면 그 포트를 입력하세요. **Add SFTP** 양식에도 같은 필드가 있습니다.

<img src="/support/images/en/captures/macos/new-remote-sftp-mac-dark-01.png" alt="Remote name이 Synology SFTP, host가 192.168.1.20, port가 22, user가 demo이고 pass 필드가 비어 있는 RcloneView Add SFTP 양식" class="img-large img-center" />

리모트를 다시 열거나, 메시지가 아직 보이면 **Retry**를 클릭합니다. 이제 NAS 폴더가 보여야 합니다. **Sign-in failed** 배지가 있는 모든 리모트에 대해 반복하세요. NAS 하나에 SFTP 리모트와 SMB 리모트가 있고 각각 비밀번호가 따로 저장된 경우가 많습니다. 필드 설명: [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp), [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav).

## 5단계 — 백업 컴퓨터가 다시 차단되지 않게 하기

사무실에 맞는 방법을 고르세요.

- **컴퓨터를 허용 목록에 추가하세요.** 같은 DSM 창에서 **Allow List** 탭을 열고 **Create** > **Add IP address**를 클릭한 뒤 주소를 입력합니다. 고정 주소를 쓰는 신뢰할 수 있는 컴퓨터에만 적용하세요.
- **사무실 안에서는 SMB를 사용하세요.** Synology에 따르면 SMB 클라이언트는 스스로 로그인을 시도하므로, 자동 차단은 각 주소의 처음 몇 번의 SMB 실패를 제외하고 공인 주소만 차단합니다([같은 페이지](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection)). 추가하려면 **New Remote**를 클릭하고 **SMB / CIFS**를 선택한 다음 양식을 채우고 **Add Remote**를 클릭합니다.

<img src="/support/images/en/captures/macos/new-remote-smb-mac-dark-01.png" alt="Remote name이 Office NAS SMB, host가 192.168.1.20, port가 445, user가 demo이고 pass 필드가 비어 있으며 domain이 WORKGROUP인 RcloneView Add SMB / CIFS 양식" class="img-large img-center" />

- **백업 전용 NAS 계정을 만드세요.** 그러면 동료가 비밀번호를 바꿔도 백업에 영향이 없습니다.

자동 차단은 켜 두세요. 낯선 사람이 비밀번호를 추측하는 것을 막아 줍니다.

## 제대로 되었는지 확인

1. Explorer에서 리모트를 열고 공유 폴더로 들어갑니다. 파일이 표시되어야 합니다.
2. **Remote Manager**의 카드에 **Sign-in failed**가 더 이상 표시되지 않아야 합니다.
3. **Job Manager**를 클릭하고 백업 작업을 선택한 뒤 **Run**을 클릭합니다. 그런 다음 **History** 아이콘을 클릭합니다. 가장 최근 실행이 **Completed**로 표시되어야 합니다.
4. 새 비밀번호를 넣은 스크립트와 다른 동기화 도구를 하나씩 다시 켭니다. 다음 날 DSM 차단 목록을 다시 확인하세요.

<RvCta title="이전 비밀번호 하나 때문에 차단되지 않도록" subtitle="RcloneView는 NAS 비밀번호를 한 번 확인하고, 거부되면 멈추며, 어떤 리모트를 고쳐야 하는지 보여 줍니다." bullets={["SFTP, FTP, WebDAV, SMB에서 작동", "Remote Manager의 Sign-in failed 배지", "야간 NAS 백업: Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 더 나아가기

야간 백업이 실패해도 며칠 동안 모르고 지나갈 수 있습니다. 더 빨리 알아차리려면:

- NAS 백업을 Job Scheduling (PLUS — 14일 무료 체험에 포함)으로 실행해 모든 실행이 Job History에 기록되게 하세요. 그 시각에 RcloneView가 실행 중이어야 합니다. [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)을 참고하세요.
- 작업 결과를 휴대폰이나 메일함으로 받으세요. 자체 SMTP 서버를 통한 이메일은 무료이며, Remote Control (PLUS)은 Slack, Discord 또는 Telegram으로 작업 상태를 알려 줍니다.

## 실패할 때

| 증상 | 원인 | 해결 방법 |
|---|---|---|
| 새 비밀번호를 입력했는데도 다시 **Sign-in failed** | 사용자 이름이 틀렸거나 계정에 해당 서비스 권한이 없음 | **user**를 확인한 뒤, 그 계정이 SFTP, SMB 또는 WebDAV를 사용할 수 있는지 관리자에게 문의하세요 |
| 몇 분 안에 다시 차단됨 | 다른 프로그램이나 기기가 아직 이전 비밀번호를 보냄 | 공인 주소를 함께 쓰는 기기까지 포함해 1단계를 반복하세요 |
| 시간 초과가 나지만 주소가 차단 목록에 없음 | 서비스가 꺼져 있거나 방화벽 또는 잘못된 포트가 가로막음 | [Synology NAS 감지 및 연결 오류 해결](https://rcloneview.com/support/blog/fix-synology-nas-detection-connection-errors-rcloneview)을 참고하세요 |
| 주소는 허용되지만 계정이 거부됨 | DSM의 별도 기능인 계정 보호가 로그인 실패 후 신뢰할 수 없는 클라이언트를 차단함([Synology](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/connection_security_account)) | 관리자가 **Account** 탭의 **Manage Protected Accounts**에서 해제할 수 있습니다 |
| 비밀번호가 맞는데도 NAS가 아닌 다른 서버가 차단함 | 로그인 실패가 아니라 요청이 너무 많음 | Settings → **Embedded Rclone**의 **Global Rclone Flags**에 `--tpslimit 1`을 추가하세요. [위의 포럼 사용자](https://forum.rclone.org/t/how-to-make-rclone-slow-ftp/26905)는 이 설정으로 더는 차단되지 않았다고 했지만, 다른 리모트도 느려집니다 |

## FAQ

**이 보호 기능이 스크립트로 실행하는 rclone 명령에도 적용되나요?** 아니요. RcloneView의 기능이므로 스크립트를 다시 켜기 전에 스크립트의 비밀번호를 바꾸세요.

**SSH 키를 쓰면 이 문제를 피할 수 있나요?** SFTP에서는 키가 비밀번호를 대신하므로 비밀번호가 바뀌어도 리모트가 끊기지 않습니다. 키 옵션은 **Show advanced options** 아래에 있으며, 흔한 실수는 [SFTP 공개 키 인증 오류 해결](https://rcloneview.com/support/blog/fix-sftp-public-key-authentication-errors-rcloneview)에서 다룹니다.

## 무료 기능과 PLUS가 필요한 기능

- SFTP, SMB, WebDAV 리모트: 무료.
- **Edit Remote**와 **Retry**를 제공하는 로그인 실패 보호: 무료.
- 작업 수동 실행, Job History, 자체 SMTP 서버를 통한 이메일: 무료.
- Job Scheduling: PLUS.
- Remote Control (Slack, Discord, Telegram): PLUS.

PLUS 기능은 14일 무료 체험에 포함됩니다. [가격 안내](https://rcloneview.com/src/pricing.html)를 참고하세요.

## 다음 단계

이제 백업 자체를 점검하세요. [Synology NAS 연동](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)에서 NAS 연결부터 폴더를 클라우드로 복사하는 것까지 다룹니다.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [Synology: 보호(자동 차단)](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection) · [Synology: 계정](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/connection_security_account) · [Synology: 보안 및 로그인 보호 사양](https://www.synology.com/en-us/dsm/7.4/software_spec/signin_protection) · [rclone: 전역 플래그와 재시도](https://rclone.org/docs/)

---

**관련 가이드:**

- [Synology NAS Integration with RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [SFTP remote setup](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [NAS를 여러 클라우드에 백업하기](https://rcloneview.com/support/blog/backup-nas-to-multiple-clouds-rcloneview)
- [이메일 SMTP 작업 알림](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
