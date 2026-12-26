---
slug: icloud-drive-http-error-400-connect-fix-rcloneview
title: "rclone 연결 시 iCloud Drive \"HTTP error 400\" — 시도해 볼 방법"
authors:
  - kai
description: "rclone과 RcloneView에서 iCloud Drive \"HTTP error 400\" 또는 \"Invalid Session Token\"이 나올 때: rclone 버전을 확인하고 다시 로그인하는 방법과 사용자들이 효과를 봤다는 방법을 정리했습니다."
keywords:
  - 'rclone 연결 시 iCloud Drive "HTTP error 400"'
  - 'rclone iCloud Invalid Session Token'
  - 'rclone iclouddrive 400 Bad Request'
  - 'rclone config reconnect icloud 오류'
  - 'rclone authSRPInit HTTP error 400'
  - 'iCloud Drive rclone Mac'
  - 'rclone iCloud user-agent 우회 방법'
  - 'rclone iCloud 2FA 요청 안 뜸'
  - 'RcloneView iCloud Drive 설정'
tags:
  - RcloneView
  - troubleshooting
  - rclone
  - macos
  - cli
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# rclone 연결 시 iCloud Drive "HTTP error 400" — 시도해 볼 방법

:::tip[빠른 답변]

- 메시지에 `Invalid Session Token`이 있으면 rclone 버전을 확인하세요. rclone은 v1.74.0에서 iCloud 로그인 방식을 교체했으며, 이 메시지에 대한 보고는 그보다 오래된 버전에서 나왔습니다. 업데이트한 다음 리모트를 다시 만드세요.
- v1.74 이상인데도 400이 나오면 깨끗한 리모트로 다시 시도하세요. 이 경우에는 확인된 해결책이 없으므로, Mac에서 로그인을 거치지 않는 방법도 소개합니다.
- RcloneView의 Terminal 탭에서 최대 다섯 단계이며, iPhone이나 다른 신뢰할 수 있는 기기를 가까이 두세요. 모든 단계는 무료입니다.

:::

Mac에서 `rclone config`에 Apple ID와 비밀번호를 입력했는데, rclone이 2FA 코드를 묻는 대신 `HTTP error 400 (400 Bad Request)`로 멈췄습니다. 또는 한 달 동안 잘 되던 리모트가 이제 다시 연결되지 않습니다. 비밀번호에는 문제가 없을 수 있습니다. 이 오류를 겪은 사람 중 일부는 iCloud.com에는 여전히 로그인할 수 있었습니다.

<!-- truncate -->

:::caution[iCloud Drive는 실험적인 rclone 백엔드입니다]
rclone은 이 백엔드를 Tier 4, "Experimental"로 분류합니다([rclone 지원 등급](https://rclone.org/tiers/), 2026년 12월 기준). Apple이 로그인 방식을 바꿀 때마다 작동이 멈추거나 달라질 수 있습니다. 아래 해결 방법은 변경 로그에 기록된 내용과 사용자들이 보고한 내용이며, 보장된 것은 아닙니다.
:::

## "HTTP error 400"의 의미

로그인이 끝나기 전에 Apple의 로그인 서버가 rclone의 요청을 거부했다는 뜻입니다. 그래서 2FA 요청이 뜨지 않는 경우가 많습니다. 이 오류는 `rclone config`로 리모트를 만들 때, 또는 이전 세션이 끝난 뒤 `rclone config reconnect`를 실행할 때 나타납니다. 메시지는 두 가지 형태로 알려져 있습니다.

```
HTTP error 400 (400 Bad Request) returned body: "{\"success\":false,\"error\":\"Invalid Session Token\"}"
```

이 메시지는 2025년 7월부터 2026년 2월까지 이어진 [rclone 포럼의 게시물 60개짜리 스레드](https://forum.rclone.org/t/icloud-connect-not-working-http-error-400/52019)에 가득하며, macOS, Linux, Windows에서 모두 나타났습니다. 그 스레드에 올라온 버전 번호는 v1.70부터 v1.72까지입니다.

```
authSRPInit: HTTP error 400
"serviceErrors": [{"code": "-900007"}]
```

여기서는 줄여서 옮긴 이 메시지는 새 로그인 코드에서 나옵니다. 한 사용자가 Apple 실리콘 Mac의 rclone v1.76.0에서 [2026년 12월에 보고했습니다](https://forum.rclone.org/t/icloud-drive-sign-in-fails-with-http-401-20283-on-rclone-v1-76-0/54580).

## 원인과 해결 방법

| 원인 | 확인 방법 | 해결 방법 |
|---|---|---|
| rclone이 v1.74.0보다 오래되어 이전 로그인 방식을 사용함 | 메시지에 `Invalid Session Token`이 있고, `rclone version`이 v1.73 이하로 나옴 | rclone 업데이트 (1, 2단계) |
| 저장된 세션이 끝남 | 리모트를 만든 지 한 달쯤 됨. 신뢰 토큰은 30일 동안 유효함 | 다시 연결 (3단계) |
| 이전 로그인 데이터가 리모트에 남아 있음 | 다시 연결해도 같은 오류가 나옴 | 리모트 다시 만들기 (4단계) |
| Apple이 새 로그인 방식의 첫 요청을 거부함 | v1.74 이상에서 `authSRPInit`과 `-900007`이 나옴 | 기다렸다가 다시 시도하거나, 로그인을 건너뛰기 (4, 5단계) |
| 앱 암호 | Apple 계정 페이지에서 특정 앱용으로 만든 비밀번호임 | 일반 Apple ID 비밀번호를 사용하세요. [rclone 문서](https://rclone.org/iclouddrive/)에 따르면 앱 암호는 받아들여지지 않습니다 |

## 단계별 해결 방법

### 1단계 — 어떤 rclone이 실행 중인지 확인

1. RcloneView 창의 푸터를 봅니다. 연결된 rclone이 `rclone v1.76.0`처럼 표시됩니다.
2. 하단의 **Terminal** 탭을 클릭하고 다음을 실행합니다.

```
rclone version
```

이제 두 곳 모두 v1.74.0 이상으로 보여야 합니다. iCloud Drive는 v1.69부터 있었지만, [rclone 변경 로그](https://rclone.org/changelog/)에는 v1.74.0(2026년 5월) 항목에 "Replace plaintext signin with SRP authentication"이 올라 있습니다. 이후 릴리스에서도 수정이 이어졌습니다. v1.74.3에서는 Advanced Data Protection 사용 시의 승인이, v1.75.0에서는 올바른 2FA 코드가 409로 실패하던 문제가 고쳐졌습니다.

번호가 서로 다르거나 다른 터미널 앱에서 400이 나왔다면, Mac에 더 오래되었을 수 있는 rclone이 하나 더 있는 것입니다.

### 2단계 — 오래된 rclone 업데이트

1. RcloneView 자체를 업데이트합니다. **Help** 탭 → **Check for Updates**. 현재 빌드에는 rclone v1.76.0이 포함되어 있습니다.
2. rclone만 업데이트하려면 **Settings** → **Rclone Connections**를 열고 내장 연결에서 **Self Update**를 클릭한 다음 **Install Stable**을 클릭합니다. 화면은 [연결 가이드](https://rcloneview.com/support/howto/rcloneview-basic/connection-manager)에 나와 있습니다. Linux에서는 포함된 rclone을 이 방법으로 바꿀 수 없으므로 새 RcloneView 패키지를 다운로드하세요.
3. `rclone version`을 다시 실행합니다.

이제 새 번호가 보여야 합니다. 이미 v1.74 이상이었다면 3단계로 넘어가세요.

### 3단계 — 방법 A: 기존 리모트 다시 연결

리모트를 처음 만드는 중인가요? 4단계로 가세요.

1. iPhone에서 설정 > Apple 계정 > iCloud를 열고 **Access iCloud Data on the Web**(웹에서 iCloud 데이터에 접근)을 켭니다. rclone에 필요한 설정입니다.
2. Terminal에서 `rclone listremotes`를 실행해 정확한 리모트 이름을 확인합니다.
3. 자신의 리모트 이름 끝에 콜론을 붙여 다음을 실행합니다.

```
rclone config reconnect icloud:
```

4. `config_2fa>`에 코드를 입력합니다. 가까이에 Apple 기기가 없나요? `sms`를 입력하면 문자 메시지로 받을 수 있습니다.

이제 명령이 오류 없이 끝나야 합니다. 휴대폰에 2FA 팝업이 두 번 떴다는 사용자가 여럿 있었고, 그들에게는 첫 번째 코드가 통했습니다.

### 4단계 — 방법 B: 리모트 다시 만들기

rclone 문서는 오래된 상태가 남아 있을 때 이전 로그인 데이터를 지우거나, 리모트를 삭제하고 다시 만들 것을 제안합니다.

1. **Remote** 탭에서 **Remote Manager**를 열고 iCloud 리모트를 삭제합니다. 연결만 제거되며 파일은 그대로입니다.
2. Mac에서 **New Remote** → **iCloud Drive**로 시작하면 RcloneView 1.7.7은 명령줄을 사용하라고 안내합니다.

<img src="/support/images/en/captures/macos/new-remote-icloud-drive-mac-dark-01.png" alt="macOS용 RcloneView의 Add iCloud Drive 대화 상자. iclouddrive는 명령줄 인터페이스로만 추가할 수 있다고 알리며 Use CLI instead와 Cancel 버튼을 보여 준다" class="img-large img-center" />

3. **Terminal** 탭에서 `rclone config`를 실행하고 `n`을 입력합니다.
4. 저장된 작업이 계속 맞도록 이전과 같은 이름을 입력합니다. `Storage>`에는 `iclouddrive`를 입력합니다.
5. `service>`는 `drive`로 둡니다. Apple ID를 입력하고, 비밀번호를 직접 입력하도록 `y`로 답한 다음, 일반 비밀번호를 입력합니다.
6. 고급 설정에는 `n`으로 답하고, 2FA 코드를 입력한 뒤 `y`로 확인합니다. `q`를 입력해 설정을 마칩니다.

이제 **Remote Manager**에 리모트가 보여야 합니다. 각 프롬프트는 [iCloud Drive 가이드](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)에 나와 있습니다.

여전히 `-900007`인가요? 잠시 두었다가 다시 실행하세요. 12월에 보고한 사용자의 경우 같은 Mac에서 두 번 시도했을 때 서로 다른 지점에서 실패했으므로, 한 번의 실패로 알 수 있는 것은 많지 않습니다.

### 5단계 — 방법 C: Mac에서 로그인 건너뛰기

Mac의 Finder에는 이미 iCloud Drive가 있습니다. 파일을 다른 클라우드나 NAS로 옮기는 것이 목적이라면 rclone 백엔드를 거치지 않아도 됩니다.

1. Finder에서 **iCloud Drive**를 열고 필요한 폴더를 일반 폴더(예: `~/icloud-export`)로 복사합니다. Mac에 공간이 충분한지 확인하세요.
2. Finder가 복사를 마칠 때까지 기다립니다.
3. RcloneView에서 한 패널에는 그 로컬 폴더를, 다른 패널에는 대상 위치를 엽니다.
4. **Home** 탭에서 **Copy**를 클릭하고, **Dry run**을 실행한 다음 **Run**을 클릭합니다.

이제 **Transfer** 탭에 파일이 도착하는 것이 보여야 합니다. 로컬 폴더가 비어 보인다면 macOS가 접근을 막고 있는 것입니다. [Mac에서 로컬 폴더가 보이지 않을 때](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac)를 참고하세요.

## 더 이상 도움이 되지 않는 우회 방법

- **임의의 문자열을 쓴 `--user-agent`.** 2025년 9월에는 사용자들이 효과를 확인했습니다. 2025년 11월에 이 방법을 올린 사람이 이제 Apple이 막는 것 같다고 썼고, 이후 답글들도 같은 의견입니다.
- **소스에서 rclone 빌드하기.** 어떤 사람에게는 도움이 되었고 어떤 사람에게는 그렇지 않았으며, 새 로그인 방식 이전 버전에 대한 방법입니다.
- **브라우저에서 쿠키를 복사하는 스크립트.** 2026년 2월까지 성공했다는 보고가 있었습니다. 활성 iCloud 세션을 제3자 스크립트에 넘기는 방식이므로, 고려하기 전에 최신 rclone을 먼저 써 보세요.

## 해결되었는지 확인

1. Terminal에서 `rclone lsd icloud:`를 실행합니다. 최상위 iCloud Drive 폴더가 나열되어야 합니다.
2. Explorer 패널에서 리모트를 열고 폴더 두세 개에 들어가 봅니다.
3. 실패했던 작업을 실행합니다. **Job History**에 **Completed**가 표시되어야 합니다.

대신 `Missing PCS cookies`로 목록 조회가 실패한다면, 400은 해결되었고 다른 문제가 있는 것입니다. [PCS 쿠키 오류 해결](https://rcloneview.com/support/blog/icloud-missing-pcs-cookies-error-fix-rcloneview)을 참고하세요.

<RvCta title="iCloud 로그인을 한 창에서 테스트하세요" subtitle="RcloneView는 푸터에 rclone 버전을 보여 주고 자체 Terminal에서 rclone config를 실행하므로, 한곳에서 확인하고 다시 연결하고 iCloud Drive를 둘러볼 수 있습니다." bullets={["rclone config를 위한 내장 Terminal", "푸터에 표시되는 rclone 버전", "자체 릴레이를 통한 이메일 알림 (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 다음에는 예방하기

- **매달 한 번 로그인할 계획을 세우세요.** 신뢰 토큰은 30일 동안 유효합니다([rclone 문서](https://rclone.org/iclouddrive/), 2026년 12월 기준). 만료되기 전에 `rclone config reconnect icloud:`를 캘린더에 적어 두세요.
- **실행이 실패하면 알림을 받으세요.** Job Scheduling (PLUS — 14일 무료 체험에 포함)으로 매일 밤 iCloud Drive를 복사한다면, 세션이 만료되는 순간 백업이 멈춥니다. 자신의 SMTP 서버를 통한 이메일 알림은 무료이고, RcloneView Email Relay (PLUS)는 서버가 필요 없습니다.

## 아직 해결되지 않았나요?

1. **Settings** → **Embedded Rclone**을 열고 **Enable rclone Logging**을 켭니다.
2. **Log level**을 DEBUG로 설정하고 **Restart Embedded Rclone**을 클릭합니다.
3. 오류가 기록되도록 iCloud 리모트를 다시 엽니다. 설정 중에 실패했다면 Terminal에서 `rclone config -vv`를 실행하고 마지막 줄들을 복사합니다.
4. **Open log folder**를 클릭합니다. 텍스트에서 Apple ID, 쿠키, 토큰을 지운 다음, rclone 버전과 함께 [RcloneView 포럼](https://forum.rcloneview.com)에 올리세요.

## FAQ

**Apple이 제 계정을 차단한 건가요?** 보고된 내용으로는 그렇게 보이지 않습니다. 확인해 본 사용자들은 rclone이 거부되는 동안에도 iCloud.com에 로그인할 수 있었습니다.

**`iCloud.com.cn`과 함께 HTTP error 302가 나옵니다. 같은 문제인가요?** 아닙니다. 그 응답은 중국 본토 계정과 관련된 것입니다. 2025년 10월에 한 포럼 자원봉사자가 rclone은 이 계정을 지원하지 않는다고 확인했습니다.

## 무료 기능과 PLUS가 필요한 기능

- Terminal 탭, Remote Manager, rclone 업데이트: 무료.
- Copy 작업, Dry Run, Job History: 무료.
- 자신의 SMTP 서버를 통한 이메일 알림: 무료. RcloneView Email Relay: PLUS.
- Job Scheduling: PLUS.

PLUS 기능은 14일 무료 체험에 포함됩니다. [가격 안내](https://rcloneview.com/src/pricing.html)를 참고하세요.

## 다음 단계

`rclone lsd icloud:`로 폴더가 나열되면, 세션이 유효할 때 두 번째 사본을 만들어 두세요. [iCloud Drive를 Google Drive로 마이그레이션](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview)을 참고하세요.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [rclone: iCloud Drive](https://rclone.org/iclouddrive/) · [rclone 변경 로그](https://rclone.org/changelog/) · [rclone 포럼: iCloud HTTP error 400](https://forum.rclone.org/t/icloud-connect-not-working-http-error-400/52019) · [rclone 포럼: v1.76.0에서 로그인 실패](https://forum.rclone.org/t/icloud-drive-sign-in-fails-with-http-401-20283-on-rclone-v1-76-0/54580)

---

**관련 가이드:**

- [iCloud Drive (CLI로 연결)](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)
- [RcloneView에서 Terminal 사용하기](https://rcloneview.com/support/howto/rcloneview-basic/using-terminal-in-rcloneview)
- [iCloud "Missing PCS cookies from the request" (HTTP 423) — 해결 방법](https://rcloneview.com/support/blog/icloud-missing-pcs-cookies-error-fix-rcloneview)
- [iCloud Drive를 Google Drive로 마이그레이션](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview)

<CloudSupportGrid />
