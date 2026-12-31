---
slug: sftp-no-supported-methods-remain-nas-fix-rcloneview
title: "SFTP \"unable to authenticate ... no supported methods remain\" — NAS와 서버에서 해결하는 방법"
authors:
  - morgan
description: "SFTP에서 unable to authenticate, no supported methods remain 오류가 나오나요? 오류의 대괄호를 읽고 RcloneView에서 NAS의 비밀번호나 SSH 키를 바로잡으세요."
keywords:
  - 'SFTP "unable to authenticate ... no supported methods remain"'
  - 'ssh handshake failed unable to authenticate'
  - 'attempted methods none password'
  - 'attempted methods none publickey'
  - 'rclone SFTP no supported methods remain'
  - 'Synology SFTP 로그인 실패'
  - 'rclone SFTP key_file'
  - 'NAS SFTP 비밀번호 또는 SSH 키'
  - 'RcloneView SFTP 로그인 실패'
tags:
  - RcloneView
  - sftp
  - nas
  - synology
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# SFTP "unable to authenticate ... no supported methods remain" — NAS와 서버에서 해결하는 방법

:::tip[빠른 답변]

- 서버가 응답했지만 로그인을 거부한 것입니다. "attempted methods" 뒤 대괄호 안의 단어를 보세요. `password`는 비밀번호를, `publickey`는 키를 거부했다는 뜻이고, `none`만 있으면 설정한 로그인 방식을 서버가 받지 않는다는 뜻입니다.
- RcloneView에서 **Edit Remote**를 열어 **user**와 **pass**를 바로잡거나 키 파일로 바꾼 뒤 리모트를 다시 여세요. 비밀번호를 고치는 데는 터미널이 필요 없습니다.
- SFTP 리모트와 로그인 실패 보호는 무료입니다.

:::

NAS의 폴더를 클라우드에 복사하려고 컴퓨터를 SFTP로 NAS에 연결하는 중입니다. 주소도 맞고 NAS도 켜져 있는데, "no supported methods remain"으로 끝나는 긴 줄이 계속 나옵니다. 같은 정보로 다시 시도해도 소용이 없고, NAS에서는 내 컴퓨터가 차단될 수도 있습니다.

<!-- truncate -->

## "unable to authenticate ... no supported methods remain"의 의미

전체 메시지는 다음과 같습니다.

```text
NewFs: couldn't connect SSH: ssh: handshake failed: ssh: unable to authenticate, attempted methods [none password], no supported methods remain
```

SFTP는 SSH 위에서 동작하고, 이 줄은 RcloneView 안의 엔진인 rclone이 보낸 것입니다. 컴퓨터가 서버에 도달했으므로 호스트와 포트는 SSH 서비스로 이어집니다. 실패한 것은 로그인입니다. 리모트가 제시할 수 있는 방식을 모두 써 버렸다는 뜻입니다.

rclone은 비밀번호, 키 파일, ssh-agent로 로그인할 수 있습니다([rclone SFTP 문서](https://rclone.org/sftp/), 2026년 12월 기준). 대괄호에는 시도한 방식이 표시됩니다. 각 경우를 rclone 1.76과 테스트 서버로 확인했습니다.

| 대괄호 안의 내용 | 일어난 일 | 이동할 곳 |
|---|---|---|
| `[none password]`, 뒤에 `keyboard-interactive`가 붙기도 함 | 비밀번호를 보냈지만 거부됨 | 2단계와 3단계 |
| `[none publickey]` | 키를 제시했지만 거부됨 | 4단계 |
| `[none]` | 설정한 방식을 서버가 받지 않음(예: 키만 받는 서버에 비밀번호 사용) | 4단계 |

`none`은 항상 나옵니다. 서버에 어떤 방식을 받는지 묻는 첫 요청입니다.

## 원인과 해결 방법

| 원인 | 확인 방법 | 해결 방법 |
|---|---|---|
| 비밀번호가 틀렸거나 예전 것임 | 같은 계정으로 NAS 웹 페이지에 로그인해 봅니다 | **pass**에 다시 입력합니다(2단계) |
| 사용자 이름이 틀림 | **user**에 컴퓨터의 사용자 이름이 들어 있습니다 | NAS 계정 이름을 입력합니다(2단계) |
| 계정에 SFTP 사용 권한이 없음 | 다른 계정은 연결됩니다 | NAS에서 허용합니다(3단계) |
| 서버가 키만 받음 | 대괄호에 `[none]`이 표시됩니다 | 키 파일을 추가합니다(4단계) |
| 서버가 내 키를 모름 | 대괄호에 `[none publickey]`가 표시됩니다 | 해당 계정에 공개 키를 등록합니다(4단계) |
| 비밀번호를 `rclone.conf`나 Docker 파일에 그대로 붙여 넣음 | 리모트를 양식에서 만들지 않았습니다 | **Edit Remote**에서 입력하거나 먼저 `rclone obscure`로 변환합니다 |
| 서버가 특정 네트워크만 허용함 | 어떤 네트워크에서는 되고 다른 곳에서는 안 됩니다 | 관리자에게 내 주소를 허용해 달라고 요청합니다 |

마지막 두 가지는 실제 사례입니다. 한 Synology 사용자는 Docker 볼륨에 쓸 [비밀번호를 base64로 인코딩](https://forum.rclone.org/t/cannot-mount-sftp-volume-with-docker-compose/53016)했다가 대신 `rclone obscure`를 쓰라는 답을 받았습니다. 다른 스레드에서는 rclone 포럼의 한 사용자가 로그는 비밀번호를 가리켰지만 [SFTP 서버 쪽에서 자기 네트워크를 허용](https://forum.rclone.org/t/unable-to-connect-to-sftp-no-supported-methods-remain/52976)하자 오류가 사라졌다고 알렸습니다.

## 단계별 해결 방법

NAS 또는 서버의 계정 이름, 그 계정의 비밀번호나 개인 키, 그리고 내 컴퓨터에 설치된 RcloneView 1.7 이상이 필요합니다. RcloneView는 네트워크로 접속하는 데스크톱 앱이므로 NAS에 설치하지 마세요.

### 1단계 — 메시지를 읽고, 아직 Retry는 누르지 않기

1. Explorer 패널에서 SFTP 리모트를 엽니다. 비밀번호가 거부되면 **Sign-in failed**와 그 아래에 rclone의 메시지가 표시됩니다.
2. 대괄호 안의 단어를 확인합니다.

이제 메시지 아래에 **Edit Remote**와 **Retry**가 보여야 합니다.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-01.png" alt="SFTP 리모트 Office NAS를 연 RcloneView Explorer 패널. Sign-in failed와 ssh: unable to authenticate, attempted methods none password, no supported methods remain 메시지, Edit Remote와 Retry 버튼이 보임" class="img-large img-center" />

같은 비밀번호로 다시 시도할 때마다 로그인 실패가 하나씩 늘어납니다. Synology의 자동 차단(Auto Block) 기능은 실패가 너무 많으면 IP 주소를 차단합니다([Synology](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection), 2026년 12월 기준). RcloneView 1.6 이상은 비밀번호를 한 번 확인하고 거부되면 멈춥니다. 같은 컴퓨터의 다른 도구는 계속 시도할 수 있으니 일시 중지하세요.

### 2단계 — 사용자 이름과 비밀번호 바로잡기

1. **Edit Remote**를 클릭합니다.
2. **user**를 확인합니다. rclone은 기본값으로 컴퓨터의 사용자 이름을 채우는데, NAS 계정과 다른 경우가 많습니다.
3. **pass**를 지우고 비밀번호를 직접 입력합니다. 복사한 비밀번호는 끝에 공백이 붙을 수 있습니다.
4. **host**와 **port**를 확인합니다. SFTP 기본값은 `22`이지만 NAS가 다른 포트를 쓸 수 있습니다.
5. 변경 내용을 저장하고 리모트를 다시 엽니다.

이제 NAS 폴더가 보여야 합니다. 필드는 **Add SFTP** 양식과 같습니다.

<img src="/support/images/en/captures/macos/new-remote-sftp-mac-dark-01.png" alt="RcloneView의 Add SFTP 양식. Remote name은 Synology SFTP, host는 192.168.1.20, port는 22, user는 demo이고, 비어 있는 pass 필드에 SSH password, leave blank to use ssh-agent 설명이 있으며 Show advanced options 링크가 보임" class="img-large img-center" />

새로 연결한다면 [SFTP 설정 가이드](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)를 따라 하세요.

### 3단계 — NAS에서 계정에 SFTP 허용하기

비밀번호가 NAS 웹 페이지에서는 되는데 여기서는 안 된다면 계정의 권한을 확인하세요. Synology DSM 7 기준입니다.

1. **Control Panel** > **File Services** > **FTP**로 가서 SFTP 항목을 찾습니다. **Enable SFTP service**가 선택되어 있고 포트가 리모트와 같아야 합니다.
2. **Control Panel** > **User & Group**으로 가서 계정을 선택하고 **Edit**를 클릭합니다.
3. 계정이 비활성화되어 있지 않은지, 응용 프로그램 권한에서 SFTP가 허용되는지 확인합니다. 계정이 여러 그룹에 속해 있다면 거부(Deny)가 있는지 살펴보세요. [Synology에서는 거부가 허용보다 우선합니다](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_user_create).

이제 **Retry**로 리모트를 열 수 있어야 합니다. Linux 서버라면 관리자에게 `PasswordAuthentication`과 `AllowUsers`를 문의하세요. 앞의 것은 비밀번호 로그인을 켜고 끄며, 뒤의 것은 로그인할 수 있는 사용자를 제한합니다([sshd_config 매뉴얼](https://man.openbsd.org/sshd_config)).

### 4단계 — 다른 방법: 키로 로그인하기

대괄호에 `[none]` 또는 `[none publickey]`가 표시될 때 사용하세요.

1. **user**에 적은 계정에 **공개** 키(`.pub` 파일)가 서버에 등록되어 있는지 확인합니다. Synology의 [키 쌍 튜토리얼](https://kb.synology.com/en-us/DSM/tutorial/How_to_log_in_to_DSM_with_key_pairs_as_admin_or_root_permission_via_SSH_on_computers)이 관리자 계정을 예로 방법을 보여 줍니다. 이 과정에는 터미널이 필요합니다.
2. **Edit Remote**에서 **pass**를 비우고 **Show advanced options**를 클릭합니다.
3. `key_file`에 **개인** 키의 전체 경로를 입력합니다. 예: `C:\Users\you\.ssh\id_rsa` 또는 `~/.ssh/id_rsa`.
4. 변경 내용을 저장하고 리모트를 다시 엽니다.

이제 폴더가 보여야 합니다. 메시지가 "no key found"로 바뀌면 경로가 `.pub` 파일이나 키가 아닌 파일을 가리키는 것입니다.

키에 암호문(passphrase)이 있다면 `key_file_pass`에 입력하세요. [rclone 문서](https://rclone.org/sftp/)(2026년 12월 기준)에는 새 OpenSSH 형식의 암호문 보호 키를 쓸 수 없다고 되어 있지만, rclone 1.76으로 테스트했을 때는 열렸습니다. 거부된다면 컴퓨터의 ssh-agent에 키를 불러오고 **pass**와 `key_file`은 비워 두세요. Windows에서 rclone이 지원하는 에이전트는 PuTTY의 Pageant뿐입니다.

## 해결되었는지 확인

1. 리모트를 열고 공유 폴더로 들어갑니다. 파일 목록이 나와야 합니다.
2. **Remote** 탭에서 **Remote Manager**를 엽니다. 비밀번호가 거부된 리모트에는 다른 리모트의 저장 공간이 표시되는 자리에 **Sign-in failed** 배지가 있습니다. 내 리모트에는 더 이상 없어야 합니다.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-02.png" alt="RcloneView Remote Manager. MEGA, Google Drive, Home NAS에는 저장 공간 사용량 링이 표시되고, SFTP 리모트 Office NAS에는 자물쇠 아이콘과 확인해야 할 Sign-in failed 배지가 표시됨" class="img-large img-center" />

3. 작은 파일 하나를 NAS로 복사했다가 다시 가져옵니다. 계정이 읽기뿐 아니라 쓰기도 할 수 있다는 확인이 됩니다.

<RvCta title="NAS가 로그인을 거부한 이유를 확인하세요" subtitle="RcloneView는 rclone의 메시지를 Edit Remote 버튼과 함께 그대로 보여 주고, 비밀번호가 한 번 거부되면 멈춥니다." bullets={["SFTP, FTP, WebDAV, SMB 리모트", "하나의 양식에서 키 파일 또는 비밀번호", "Windows, macOS, Linux에서 무료"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 다음번에 예방하려면

- **복사 전용 NAS 계정을 따로 만드세요.** 내 비밀번호를 바꿔도 리모트가 끊기지 않습니다.
- **비밀번호를 바꾼 뒤에는 모든 리모트를 업데이트하세요.** 같은 NAS의 SFTP 리모트와 SMB 리모트는 비밀번호를 각각 따로 보관합니다.
- **실패하면 알림을 받으세요.** Job Scheduling (PLUS — 14일 무료 체험에 포함)으로 밤에 NAS를 복사한다면 이메일 알림도 켜세요. 자체 SMTP 서버를 쓰면 무료입니다. Remote Control (PLUS)은 작업 상태를 Slack, Discord, Telegram으로 보냅니다.

## 아직 해결되지 않았나요?

1. 설정에서 **Embedded Rclone**을 열고 **Enable rclone Logging**을 선택합니다.
2. **Log level**을 **DEBUG**로 설정하고 내장 rclone을 다시 시작합니다.
3. 리모트를 한 번 연 다음 **Open log folder**를 클릭합니다.
4. 호스트 이름과 사용자 이름을 지우고 "handshake failed" 주변의 줄을 [forum.rcloneview.com](https://forum.rcloneview.com)에 올려 주세요.

서버 자체의 로그도 요청하세요. 로그인을 거부한 이유가 대개 기록되어 있는데, 클라이언트에서는 볼 수 없는 내용입니다.

## FAQ

**같은 로그인이 WinSCP에서는 되는데 왜 여기서는 안 되나요?** 두 앱이 보내는 정보를 비교하세요. 사용자 이름, 포트, 그리고 WinSCP가 저장된 키를 쓰는지 확인합니다. 두 앱이 같은 컴퓨터에서 실행되는지도 확인하세요. 특정 주소만 허용하는 서버는 두 컴퓨터를 다르게 취급합니다.

**연결은 되었는데 Synology에서 rclone 명령이 이상하게 실패합니다. 왜 그런가요?** `rclone lsd "Synology SFTP:/"`처럼 경로를 슬래시로 시작하세요. [rclone 문서](https://rclone.org/sftp/)는 Synology를 앞에 `/`가 필요한 서버의 예로 듭니다.

**"connection refused"도 같은 문제인가요?** 아니요. 그 경우에는 로그인이 시작되지도 않은 것입니다. [SFTP 연결 거부 및 시간 초과 오류 해결](https://rcloneview.com/support/blog/fix-sftp-connection-refused-timeout-rcloneview)을 참고하세요.

## 무료 기능과 PLUS가 필요한 기능

- 비밀번호 또는 키를 쓰는 SFTP 리모트: 무료.
- 로그인 실패 보호, **Edit Remote**, **Retry**: 무료.
- 자체 SMTP 서버를 통한 이메일 알림: 무료.
- Job Scheduling: PLUS.
- Remote Control(Slack, Discord, Telegram): PLUS.

PLUS 기능은 14일 무료 체험에 포함됩니다. [가격 안내](https://rcloneview.com/src/pricing.html)를 참고하세요.

## 다음 단계

NAS가 연결되었으니 활용해 보세요. [Synology NAS 연동](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)에서 NAS 폴더를 클라우드로 복사하는 방법을 볼 수 있습니다.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료입니다.

**출처(2026년 12월 기준):** [rclone: SFTP](https://rclone.org/sftp/) · [Synology: SFTP](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_ftp_sftp) · [Synology: 보호(자동 차단)](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection) · [OpenSSH: sshd_config](https://man.openbsd.org/sshd_config)

---

**관련 가이드:**

- [SFTP 리모트 설정](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [Synology가 내 IP를 차단했나요? 해제, 수정, 재연결](https://rcloneview.com/support/blog/synology-auto-block-ip-rclone-sign-in-failures-rcloneview)
- [집에서 하는 3-2-1 백업: NAS와 클라우드 하나](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
