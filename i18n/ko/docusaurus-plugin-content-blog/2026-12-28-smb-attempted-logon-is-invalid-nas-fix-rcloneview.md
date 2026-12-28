---
slug: smb-attempted-logon-is-invalid-nas-fix-rcloneview
title: "NAS 연결 시 SMB \"The attempted logon is invalid\" 오류 — 사용자, 비밀번호, 도메인 바로잡기"
authors:
  - robin
description: "NAS의 SMB \"The attempted logon is invalid\" 오류는 서버가 사용자, 비밀번호 또는 도메인을 거부했다는 뜻입니다. RcloneView에서 틀린 필드를 찾아 고치세요."
keywords:
  - 'NAS 연결 시 SMB "The attempted logon is invalid"'
  - 'couldn''t connect SMB response error'
  - 'rclone SMB 인증 오류'
  - 'rclone SMB bad username or authentication information'
  - 'STATUS_LOGON_FAILURE NAS'
  - 'rclone SMB 도메인 WORKGROUP'
  - 'Synology SMB 로그인 실패'
  - 'Windows에서는 되는데 rclone에서 안 되는 SMB 공유'
  - 'RcloneView SMB 리모트'
tags:
  - RcloneView
  - smb
  - nas
  - synology
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# NAS 연결 시 SMB "The attempted logon is invalid" 오류 — 사용자, 비밀번호, 도메인 바로잡기

:::tip[빠른 답변]

- NAS가 응답했지만 로그인을 거부한 것입니다. **Edit Remote**를 열어 **user**에 NAS 계정을 입력하고, **pass**에 실제 비밀번호를 다시 입력한 뒤, NAS가 Windows 도메인에 가입되어 있지 않다면 **domain**을 `WORKGROUP`으로 되돌리세요.
- 네 단계입니다. NAS 사용자 이름과 비밀번호를 준비하고, 계정 자체를 바꿔야 할 때를 대비해 관리자 로그인 정보도 준비하세요.
- 거부된 비밀번호를 RcloneView가 반복해서 보내지 않게 하는 보호 기능을 포함해 이 해결 과정은 모두 무료입니다.

:::

NAS의 폴더를 클라우드에 한 벌 더 두려고 RcloneView에 NAS를 추가하는 중입니다. 주소도 맞고 Windows나 Finder에서는 공유가 잘 열리는데, 연결은 여전히 로그온 오류로 끝납니다. 그러면 범위가 좁혀집니다. 네트워크는 정상이고, 로그인 필드 세 개 중 하나가 NAS가 기대하는 값과 다른 것입니다.

<!-- truncate -->

## "The attempted logon is invalid"의 의미

RcloneView 안에서 동작하는 엔진인 rclone이 보여 주는 전체 메시지는 다음과 같습니다.

```
couldn't connect SMB: response error: The attempted logon is invalid. This is either due to a bad username or authentication information.
```

뒷부분은 서버가 직접 보낸 답입니다. Microsoft는 이 문구를 상태 코드 `0xC000006D`, `STATUS_LOGON_FAILURE`로 정의합니다([Microsoft NTSTATUS 값](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-erref/596a1078-e883-4972-9bbc-49e60bebca55), 2026년 12월 기준). 따라서 케이블, 방화벽, 445 포트는 더 확인하지 않아도 됩니다. 그 주소의 장치가 로그인을 받고 거절한 것입니다.

이 오류는 리모트를 열 때, 또는 마운트나 작업이 리모트를 사용하려 할 때 나타납니다. RcloneView 1.6 이상에서는 이때 패널에 **Sign-in failed**와 그 이유, **Edit Remote**와 **Retry** 버튼이 표시됩니다.

비슷하지만 해결 방법이 다른 메시지가 두 가지 있습니다.

- "The user account has been automatically locked because too many invalid logon attempts…"는 계정이 잠겼다는 뜻입니다. 먼저 NAS에서 잠금을 해제하세요.
- "The specified share name cannot be found on the remote server"는 로그인은 되었지만 경로의 공유 이름이 틀렸다는 뜻입니다.

## 원인과 해결 방법

| 원인 | 확인 방법 | 해결 방법 |
|---|---|---|
| 비밀번호가 틀렸거나 예전 것임 | 같은 계정으로 NAS 웹 페이지에 로그인해 봅니다 | **pass**에 다시 입력합니다(2단계) |
| **user**가 비어 있거나 컴퓨터의 사용자 이름이 들어 있음 | **user** 필드를 봅니다. 비어 있으면 rclone은 현재 사용자 이름을 씁니다([rclone SMB](https://rclone.org/smb/)) | NAS 계정 이름을 입력합니다 |
| **domain**이 맞지 않음 | `localhost`, PC 이름, 예전 회사 도메인이 들어 있는지 봅니다 | rclone의 기본값인 `WORKGROUP` 또는 실제 Windows 도메인을 입력합니다 |
| `rclone.conf`에 비밀번호를 직접 적어 넣음 | 본인이나 스크립트가 파일을 편집했습니다 | 파일이 아니라 양식에서 비밀번호를 다시 입력합니다 |
| 계정에 SMB 사용 권한이 없음 | 같은 로그인이 Windows나 Finder에서도 실패합니다 | NAS에서 해당 계정의 SMB를 허용합니다(4단계) |
| 로그인 정보 없이 연결하려 함 | **user**와 **pass**가 모두 비어 있습니다 | 계정을 사용합니다. 게스트로 접근하려면 비밀번호를 비워 두고 `guest`를 입력합니다 |

## 단계별 해결 방법

RcloneView는 네트워크를 통해 NAS에 접속하는 데스크톱 앱입니다. 아래 단계는 NAS가 아니라 컴퓨터에서 진행합니다.

### 1단계 — 거부된 리모트 열기

1. **Remote** 탭에서 **Remote Manager**를 클릭합니다.
2. **Sign-in failed**라고 표시된 카드를 찾습니다. NAS 리모트가 여러 개라면 어느 로그인이 거부되었는지 여기서 알 수 있습니다.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-02.png" alt="사용량 링이 표시된 MEGA, Google Drive, Home NAS 카드와 자물쇠 아이콘 및 Sign-in failed가 표시된 Office NAS 카드가 있는 RcloneView Remote Manager" class="img-large img-center" />

3. **Open**을 클릭해 Explorer 패널에서 이유를 읽은 다음 **Edit Remote**를 클릭합니다.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-01.png" alt="자물쇠 아이콘, Sign-in failed, 로그인이 거부된 이유, Edit Remote와 Retry 버튼이 표시된 RcloneView Explorer 패널" class="img-large img-center" />

스크린샷은 SFTP 리모트입니다. SMB 리모트에서도 같은 화면이 나오며, SSH 문구 자리에 위의 로그온 메시지가 표시됩니다.

이제 리모트 설정이 보여야 합니다. 설정을 여는 다른 방법은 [리모트 스토리지 추가 및 관리](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)에 있습니다.

### 2단계 — user, pass, domain 바로잡기

SMB 리모트의 필드는 다음과 같습니다. 여기서는 새 리모트 양식을 보여 줍니다.

<img src="/support/images/en/captures/macos/new-remote-smb-mac-dark-01.png" alt="Remote name이 Office NAS SMB, host가 192.168.1.20, port가 445, user가 demo이고 pass 필드가 비어 있으며 domain이 WORKGROUP인 RcloneView Add SMB / CIFS 양식과 Add Remote 버튼" class="img-large img-center" />

1. **host**: `192.168.1.20`처럼 NAS의 주소나 이름만 입력합니다. `smb://`, 백슬래시, 공유 이름은 빼세요.
2. **port**: NAS에서 바꾸지 않았다면 `445`입니다.
3. **user**: `backup`처럼 NAS에 만든 계정입니다. Windows나 Mac의 사용자 이름은 NAS에 같은 이름과 비밀번호의 계정이 있을 때만 통합니다.
4. **pass**: 지우고 실제 비밀번호를 입력합니다. `rclone.conf`에 있는 변환된 값을 붙여 넣지 마세요.
5. **domain**: 로컬 계정을 쓰는 가정이나 소규모 사무실 NAS라면 `WORKGROUP`입니다. NAS가 Windows 도메인에 가입되어 있다면 그 도메인 이름을 입력합니다.
6. **Save**를 클릭합니다.

이제 로그인 정보가 갱신된 상태로 RcloneView 화면으로 돌아와야 합니다.

rclone 포럼의 두 사례는 각각 비밀번호와 도메인이 원인이었습니다. 한 사용자는 비밀번호가 [설정 파일에서 obscure 처리되지 않았다](https://forum.rclone.org/t/authentication-error-if-i-try-to-connect-an-smb-server/43061)는 것을 알아냈습니다. rclone은 그 형식의 비밀번호를 필요로 합니다. `domain = localhost`로 시작한 다른 사용자는 Windows에서는 공유를 열 수 있었지만 rclone에서는 열 수 없었고, 결국 [도메인 문제였다고 알렸습니다](https://forum.rclone.org/t/smb-share-working-in-windows-but-not-rclone/47320).

### 3단계 — RcloneView 밖에서 같은 로그인 시도하기

그래도 로그온이 거부된다면 계정과 리모트 중 어느 쪽이 문제인지 확인합니다.

- **Windows:** 명령 프롬프트를 열고 아래 명령을 본인의 주소, 공유, 계정으로 바꿔 실행합니다. `*`를 쓰면 Windows가 비밀번호를 묻습니다([Microsoft: net use](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/gg651155%28v=ws.11%29), 2026년 12월 기준).

```
net use \\192.168.1.20\backup * /user:backup
```

- **macOS:** Finder에서 **Go** > **Connect to Server**를 선택하고 `smb://192.168.1.20`을 입력한 뒤 같은 계정으로 로그인합니다([Apple: 서버에 연결](https://support.apple.com/guide/mac-help/connect-mac-shared-computers-servers-mchlp1140/mac), 2026년 12월 기준).

이미 열려 있는 공유를 믿지 말고 로그인 정보를 직접 입력하세요. 그 창은 저장된 다른 계정을 쓰고 있을 수 있습니다.

이 로그인이 되면 2단계로 돌아가 **user**와 **domain**을 한 글자씩 비교하세요. 여기서도 실패하면 4단계로 넘어갑니다.

### 4단계 — NAS에서 계정 확인하기

DSM 7을 쓰는 Synology에서는(메뉴는 2026년 12월 기준) 관리자로 다음을 진행합니다.

1. **Control Panel** > **File Services**로 이동해 **Enable SMB service**가 선택되어 있는지 확인합니다([Synology: SMB 설정](https://kb.synology.com/en-us/DSM/help/SMBService/smbservice_smb_settings)).
2. **Control Panel** > **Application Privileges**로 이동해 SMB를 선택하고 **Edit**를 클릭합니다. 계정은 **Allow**여야 합니다. 사용자나 그룹에 **Deny**가 있으면 그쪽이 우선합니다([Synology: 애플리케이션 권한](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/application_appprivilege)).
3. 비밀번호가 확실하지 않다면 이 계정에 새 비밀번호를 설정하고 2단계를 다시 진행합니다.

다른 브랜드의 NAS에서도 같은 세 가지를 확인하세요. SMB 서비스가 켜져 있는지, 계정이 활성 상태인지, 계정에 SMB 사용이 허용되어 있는지입니다.

## 해결되었는지 확인

1. 리모트를 다시 열거나, 메시지가 아직 화면에 있으면 **Retry**를 클릭합니다.
2. 최상위에 NAS의 공유가 폴더로 나열되어야 합니다. 하나를 열어 파일이 보이는지 확인합니다.
3. **Remote Manager**에서 **Sign-in failed** 배지가 사라져야 합니다.
4. NAS의 작은 파일 하나를 로컬 폴더로 복사합니다. 로그인은 되는데 공유 하나만 열리지 않는다면 계정에 그 공유의 권한이 없는 것입니다.

<RvCta title="어떤 NAS 로그인이 거부되었는지 확인하세요" subtitle="RcloneView는 NAS가 비밀번호를 거부한 이유를 보여 주고 고쳐야 할 필드로 안내합니다." bullets={["한 번 확인한 뒤 재연결을 멈춤", "SMB, SFTP, FTP, WebDAV 리모트", "Windows, macOS, Linux에서 무료"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 다음번에 예방하려면

- **백업 전용 NAS 계정을 만드세요.** 그러면 내 비밀번호를 바꿔도 리모트가 끊기지 않습니다.
- **비밀번호를 바꾼 뒤에는 모든 리모트를 갱신하세요.** NAS 하나에 SMB 리모트와 SFTP 리모트가 있고 비밀번호가 각각 저장되어 있을 수 있습니다.
- **실행이 실패하면 알림을 받으세요.** Job Scheduling (PLUS — 14일 무료 체험에 포함)으로 NAS를 클라우드에 복사한다면 새벽 2시에는 아무도 지켜보지 않습니다. 이메일 알림을 켜세요. 자체 SMTP 서버는 무료이고, RcloneView Email Relay (PLUS)는 SMTP 설정이 필요 없습니다.

로그인 실패가 여러 번 이어진 뒤 NAS가 응답하지 않는다면 다른 문제입니다. [Synology가 IP를 차단했나요?](https://rcloneview.com/support/blog/synology-auto-block-ip-rclone-sign-in-failures-rcloneview)를 참고하세요.

## 아직 해결되지 않았나요?

1. Settings > **Embedded Rclone**으로 이동해 **Enable rclone Logging**을 선택합니다.
2. 로그 수준을 **DEBUG**로 설정하고 **Restart Embedded Rclone**을 클릭합니다. 실행 중인 마운트와 전송이 중단됩니다.
3. SMB 리모트를 한 번 열어 오류를 재현합니다.
4. **Open log folder**를 클릭하고 `couldn't connect SMB`가 있는 줄을 찾습니다.

그 줄과 NAS 모델, **domain** 값을 [RcloneView 포럼](https://forum.rcloneview.com)에 올려 주세요. 사용자 이름과 주소는 먼저 지우세요.

## FAQ

**Windows에서는 공유가 열리는데 왜 여기서는 안 되나요?** Windows는 저장된 자격 증명이나 다른 도메인으로 로그인할 수 있습니다. Windows가 쓰는 계정을 리모트의 **user** 및 **domain**과 비교하세요.

**대신 SFTP나 WebDAV를 써도 되나요?** NAS가 제공한다면 됩니다. 둘 다 RcloneView에서 무료이고, 틀릴 수 있는 **domain** 필드가 없습니다. [SFTP 설정](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)을 참고하세요.

## 무료 기능과 PLUS가 필요한 기능

- SMB, SFTP, WebDAV 리모트: 무료.
- **Edit Remote**와 **Retry**를 제공하는 로그인 실패 보호: 무료.
- 자체 SMTP 서버를 통한 이메일 알림: 무료.
- Job Scheduling과 RcloneView Email Relay: PLUS.

PLUS 기능은 14일 무료 체험에 포함됩니다. [가격 안내](https://rcloneview.com/src/pricing.html)를 참고하세요.

## 다음 단계

공유가 열리면 이제 사본을 하나 더 만드세요. [집에서 하는 3-2-1 백업](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)은 NAS 리모트에서 클라우드 사본까지 안내합니다.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료입니다.

**출처:** [Microsoft: NTSTATUS 값](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-erref/596a1078-e883-4972-9bbc-49e60bebca55) · [rclone: SMB](https://rclone.org/smb/) · [Synology: SMB 설정](https://kb.synology.com/en-us/DSM/help/SMBService/smbservice_smb_settings) · [Synology: 애플리케이션 권한](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/application_appprivilege)

---

**관련 가이드:**

- [Synology NAS 연동: 자동 감지, 설정 및 파일 전송](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [RcloneView에서 리모트 스토리지 추가 및 관리](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [집에서 하는 3-2-1 백업: NAS와 클라우드 하나](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [SFTP와 SMB를 로컬 드라이브로 마운트하기](https://rcloneview.com/support/blog/mount-sftp-smb-local-drive-rcloneview)

<CloudSupportGrid />
