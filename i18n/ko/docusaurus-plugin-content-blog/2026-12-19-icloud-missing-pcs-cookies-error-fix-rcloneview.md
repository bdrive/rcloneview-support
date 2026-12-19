---
slug: icloud-missing-pcs-cookies-error-fix-rcloneview
title: "iCloud \"Missing PCS cookies from the request\" (HTTP 423) — rclone과 RcloneView에서 해결하기"
authors:
  - casey
description: "rclone과 RcloneView에서 iCloud \"Missing PCS cookies from the request\" (HTTP 423) 오류 해결: 웹 접근, 고급 데이터 보호 승인, 깨끗한 재연결."
keywords:
  - 'iCloud "Missing PCS cookies from the request" (HTTP 423) 해결'
  - '"Missing PCS cookies from the request" rclone'
  - rclone iCloud HTTP 오류 423 Locked
  - rclone iclouddrive requestPCS 오류
  - iCloud 고급 데이터 보호 rclone
  - Access iCloud Data on the Web rclone
  - rclone config reconnect iCloud
  - RcloneView에서 iCloud Drive 리모트가 작동하지 않음
  - rclone iCloud trust_token cookies 초기화
tags:
  - RcloneView
  - troubleshooting
  - rclone
  - cli
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# iCloud "Missing PCS cookies from the request" (HTTP 423) — rclone과 RcloneView에서 해결하기

:::tip[빠른 답변]

- Apple이 rclone에 iCloud Drive를 읽는 데 필요한 추가 키를 넘겨주지 않은 것입니다. **Access iCloud Data on the Web**을 켜고, iPhone에서 프롬프트를 승인한 뒤 리모트에 `rclone config reconnect`를 실행하세요. 그래도 안 되면 리모트를 삭제하고 다시 만드세요.
- RcloneView의 **Terminal** 탭에서 최대 다섯 단계이며, iPhone을 가까이 두어야 합니다. Apple 설정 변경은 적용되기까지 몇 시간이 걸릴 수 있습니다.
- 여기 나오는 모든 단계는 무료입니다. 예약 실행(PLUS)과 RcloneView Email Relay(PLUS)는 14일 무료 체험에 포함됩니다.

:::

iCloud Drive용 `rclone config`를 마쳤고, 2FA 코드도 받아들여졌고, 리모트가 RcloneView에 나타납니다. 그런데 첫 목록 조회가 `HTTP error 423 (423 Locked)`와 `"errorReason":"Missing PCS cookies from the request"`로 실패합니다. 고급 데이터 보호가 꺼져 있다고 확신하는데도 이 오류를 보는 사람이 있습니다. 이 메시지의 의미와 해결 방법을 정리했습니다.

<!-- truncate -->

## "Missing PCS cookies from the request"의 의미

2FA 로그인으로 rclone은 세션을 얻습니다. iCloud Drive 파일을 읽으려면 Apple의 PCS 쿠키도 필요합니다. 고급 데이터 보호(ADP)를 켜 두었다면 rclone은 2FA 후에 이 쿠키를 요청하며, Apple은 먼저 신뢰할 수 있는 기기에서 승인하라고 요구할 수 있습니다. 쿠키가 오지 않으면 모든 요청이 HTTP 423 "Locked"로 응답됩니다. rclone 문서는 이렇게 설명합니다. 이 오류나 `requestPCS:` 오류는 "the ADP approval flow did not complete successfully"를 뜻합니다([rclone: iCloud Drive 문제 해결](https://rclone.org/iclouddrive/#troubleshooting), 2026년 12월 기준).

Apple 쪽 설명: ADP를 켜면 iCloud.com을 통한 데이터 접근은 기본적으로 꺼져 있으며, 직접 켜야 합니다([Apple: iCloud 데이터 보안 개요](https://support.apple.com/en-us/102651), 2026년 12월 기준).

RcloneView에서는 Explorer 창에서 iCloud Drive 리모트를 열 때, 또는 그 리모트에서 읽는 작업이 Job History에서 **Errored**로 끝날 때 나타납니다. **Terminal** 탭에서 `rclone lsd icloud:`를 실행하면 전체 메시지가 보입니다.

iCloud Drive는 rclone에서 실험 단계의 백엔드라는 점을 기억하세요(Tier 4, [rclone support tiers](https://rclone.org/tiers/)). Apple이 서비스를 바꾸면 동작하지 않거나 달라질 수 있으며, RcloneView에는 이를 위한 양식이 없어 리모트는 `rclone config`로 만듭니다.

## 원인과 해결

| 원인 | 확인 방법 | 해결 |
|---|---|---|
| **Access iCloud Data on the Web**이 꺼져 있음 | iPhone: 설정 > [사용자 이름](Apple 계정) > iCloud | 켜기(2단계) |
| ADP가 켜져 있고 신뢰할 수 있는 기기 승인을 놓침 | 설정 직후 오류 발생, iPhone이나 Mac에서 승인 프롬프트를 수락하지 않음 | 재연결하고 프롬프트 승인(3단계) |
| 리모트에 오래된 쿠키나 신뢰 토큰이 남아 있음 | 2단계와 3단계를 했는데도 오류가 계속됨 | 리모트를 삭제하고 다시 만들기(4단계) |
| Apple이 변경된 설정을 아직 적용하지 않음 | 지난 하루 안에 웹 접근이나 ADP를 바꿨음 | 기다린 후 3단계나 4단계 반복(5단계) |
| 오래된 rclone을 사용 중 | Terminal에서 `rclone version`, **Rclone Connections**의 오래된 외부 rclone | 내장 rclone을 사용하거나 외부 rclone 업데이트 |

ADP에 대한 안내는 시간이 지나며 바뀌었습니다. 2025년 1월, rclone 개발자는 포럼에서 ADP는 지원되지 않으며 꺼야 한다고 답했습니다([rclone 포럼](https://forum.rclone.org/t/rclone-1-69-icloud-issue-http-error-423-missing-pcs-cookies-from-the-request/49494)). 현재 rclone 문서는 승인 단계를 거치면 ADP가 지원된다고 말합니다. 먼저 승인 경로를 시도하고, ADP 끄기는 마지막 수단으로 남겨 두세요.

## 단계별 해결

### 1단계 — PCS 오류인지 확인하기

1. RcloneView에서 아래쪽의 **Terminal** 탭을 클릭합니다.
2. `rclone listremotes`를 실행해 리모트의 정확한 이름을 확인합니다.
3. `rclone lsd icloud:`를 실행합니다(본인의 리모트 이름 사용).

이제 iCloud Drive 폴더(고칠 것 없음)나 `423 Locked` / `Missing PCS cookies from the request` 메시지 중 하나가 보입니다. 잘못된 암호 같은 다른 오류는 [iCloud Drive 동기화 오류 해결](https://rcloneview.com/support/blog/fix-icloud-drive-sync-errors-rcloneview)에서 다룹니다. 탭 자체는 [Terminal 가이드](https://rcloneview.com/support/howto/rcloneview-basic/using-terminal-in-rcloneview)를 참고하세요.

### 2단계 — iCloud 데이터 웹 접근 켜기

1. iPhone에서 **설정**을 열고 사용자 이름을 탭합니다.
2. **iCloud**를 탭합니다.
3. **Access iCloud Data on the Web**을 켭니다.

이제 스위치가 켜진 것이 보입니다. ADP가 켜져 있으면 이 설정은 기본적으로 꺼져 있으므로, 직접 건드린 적이 없더라도 확인하세요.

### 3단계 — 경로 A: 재연결하고 기기에서 승인하기

1. iPhone(또는 다른 신뢰할 수 있는 Apple 기기)의 잠금을 풀어 옆에 둡니다.
2. Terminal에서 다음을 실행합니다:

```
rclone config reconnect icloud:
```

3. rclone이 `config_2fa`를 물으면 2FA 코드를 입력합니다. 문자 메시지로 코드를 받으려면 대신 `sms`를 입력하세요.
4. iPhone이나 Mac에 승인 프롬프트가 나타나면 승인합니다.
5. `rclone lsd icloud:`를 다시 실행합니다.

이제 iCloud Drive의 최상위 폴더가 보입니다. 423이 계속되면 4단계로 가세요.

### 4단계 — 경로 B: 깨끗한 로그인으로 리모트 다시 만들기

rclone 문서에 따르면 오래된 인증 상태는 재연결 후에도 남을 수 있습니다. `cookies`와 `trust_token` 필드를 지우거나, 리모트를 삭제하고 다시 만드세요. 다시 만드는 쪽이 더 간단합니다:

1. **Remote** 탭에서 **Remote Manager**를 열고 iCloud 리모트를 삭제합니다. iCloud의 파일은 영향을 받지 않습니다.
2. Terminal에서 `rclone config`를 실행하고 새 리모트에 `n`을 선택합니다.
3. 저장된 작업이 계속 찾을 수 있도록 이전과 **같은 이름**(예: `icloud`)을 사용합니다.
4. `Storage>`에서 `iclouddrive`를 입력합니다. `service`는 기본값 `drive`로 둡니다. Apple ID와 일반 암호를 입력합니다(rclone은 앱 전용 암호를 받지 않습니다).
5. 2FA 코드를 입력하고, 기기의 프롬프트를 승인한 뒤 `y`로 확인합니다.

이제 **Remote Manager**에 리모트가 다시 보이고, `rclone lsd icloud:`가 폴더를 나열합니다. [iCloud Drive 가이드](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)에 `rclone config`의 모든 프롬프트가 나와 있습니다.

이 작업에 **New Remote**를 시도하면 macOS용 RcloneView(1.7.7)는 아래 대화상자를 표시합니다. iCloud Drive는 대신 Terminal에서 설정합니다.

<img src="/support/images/en/captures/macos/new-remote-icloud-drive-mac-dark-01.png" alt="New Remote 프로바이더 목록 위에 표시된 macOS용 RcloneView의 Add iCloud Drive 대화상자. iclouddrive는 명령줄 인터페이스로만 추가할 수 있다는 안내와 Use CLI instead, Cancel 버튼이 있음" class="img-large img-center" />

### 5단계 — 경로 C: Apple에 시간을 주거나 ADP 끄기

1. **Access iCloud Data on the Web**이나 ADP를 방금 바꿨다면 기다리세요. rclone 개발자는 변경이 "may not take effect immediately"이며 몇 시간이나 하루가 걸리기도 한다고 했고, 작동할 때까지 설정을 지우고 재연결하라고 제안했습니다([포럼 답변](https://forum.rclone.org/t/rclone-1-69-icloud-issue-http-error-423-missing-pcs-cookies-from-the-request/49494)).
2. ADP가 켜진 상태에서 경로 A와 경로 B가 계속 실패하면, iPhone에서 ADP를 끄고(설정 > [사용자 이름] > iCloud > **Advanced Data Protection**) 4단계를 반복할 수 있습니다. ADP는 더 많은 iCloud 데이터에 종단 간 암호화를 적용하므로([Apple](https://support.apple.com/en-us/102651)), 바꾸기 전에 그 절충을 받아들일지 결정하세요.

rclone 포럼의 한 사용자는 ADP가 이미 꺼져 있고 웹 접근이 켜진 상태에서도 같은 423을 보고했습니다([스레드](https://forum.rclone.org/t/missing-pcs-cookies-from-the-request-even-with-adp-disabled-prior-to-ever-using-rclone/52868)). 이 경우 남은 방법은 4단계와 5단계(깨끗한 리모트, 그리고 시간)입니다.

## 해결됐는지 확인하기

1. Terminal에서 `rclone lsd icloud:`가 423 없이 폴더를 나열합니다.
2. Explorer 창에서 iCloud 리모트를 열고 폴더 두세 개를 열어 봅니다.
3. 실패했던 작업을 실행합니다. **Job Manager**를 열고 그 옆의 **History** 아이콘을 클릭해 새 실행이 **Completed**인지 확인합니다.

<RvCta title="앱을 떠나지 않고 iCloud Drive 다시 연결하기" subtitle="RcloneView는 자체 Terminal에서 rclone config reconnect를 실행하고, Explorer와 Job History에서 iCloud Drive가 다시 응답하는지 바로 보여 줍니다." bullets={["번들 rclone을 실행하는 내장 Terminal", "Job History에서 실패한 실행은 Errored로 표시", "이메일 알림이 있는 예약 작업(PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 다음에 다시 생기지 않게 하기

- **웹 접근을 켜 둔 채로 두세요.** 나중에 **Access iCloud Data on the Web**을 끄면 오류가 다시 생길 수 있습니다.
- **매달 다시 로그인할 것을 예상하세요.** [rclone 문서](https://rclone.org/iclouddrive/)에 따르면 iCloud 신뢰 토큰은 30일간 유효합니다(2026년 12월 기준). 그 후에는 `rclone config reconnect icloud:`를 다시 실행하세요.
- **먼저 미리 보세요.** 작업의 무료 **Dry run**은 복사 전에 iCloud의 파일을 나열하므로, 로그인이 깨졌으면 실제 실행 전에 드러납니다.
- **당일에 알아차리세요.** 자체 SMTP 서버를 통한 이메일 알림은 무료입니다. RcloneView Email Relay(PLUS — 14일 무료 체험에 포함)는 SMTP 서버 없이 알림을 보냅니다. Job Scheduling(PLUS)으로 작업이 밤에 실행된다면, 다음 실행 전에 iCloud 리모트에 조치가 필요하다는 것을 이메일로 알 수 있습니다.

## 그래도 해결되지 않나요?

1. Settings → **Embedded Rclone**을 열고 **Enable rclone Logging**을 켭니다.
2. **Log level**을 DEBUG로 설정하고 **Restart Embedded Rclone**을 클릭합니다.
3. `rclone lsd icloud:`나 실패하는 작업을 다시 실행합니다.
4. **Open log folder**를 클릭한 다음, 로그를(Apple ID는 지우고) rcloneview@bdrive.com으로 보내거나 [RcloneView 포럼](https://forum.rcloneview.com)에 올리세요.

## FAQ

**리모트를 삭제하면 iCloud 데이터가 위험한가요?** 아닙니다. Remote Manager에서 리모트를 삭제하면 연결 설정만 제거됩니다.

**iCloud Photos에도 해당되나요?** RcloneView에서 iCloud Photos는 별도의 읽기 전용 Beta 리모트입니다. 이 글은 iCloud Drive용 `iclouddrive` 리모트를 다룹니다.

**앱 전용 암호를 쓰면 이 문제를 피할 수 있나요?** 아닙니다. rclone 문서에 따르면 2FA와 함께 일반 Apple ID 암호만 사용할 수 있습니다.

## 무료 기능과 PLUS가 필요한 기능

- Terminal 탭, Remote Manager, 리모트 재연결: 무료.
- Dry Run, Job History, rclone 로깅: 무료.
- 자체 SMTP 서버를 쓰는 이메일 알림: 무료. RcloneView Email Relay: PLUS.
- Job Scheduling: PLUS.

PLUS 기능은 14일 무료 체험에 포함됩니다. [가격](https://rcloneview.com/src/pricing.html)을 확인하세요.

## 다음 단계

iCloud Drive가 다시 응답하면 시작했던 작업을 이어 가세요. 예를 들어 [iCloud Drive를 Google Drive로 마이그레이션](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview)으로 파일을 복사해 낼 수 있습니다.

**[RcloneView 다운로드](https://rcloneview.com/src/download.html?utm_content=end)** — Windows, macOS, Linux에서 무료.

**출처:** [rclone: iCloud Drive](https://rclone.org/iclouddrive/) · [Apple: iCloud 데이터 보안 개요](https://support.apple.com/en-us/102651) · [rclone 포럼: HTTP error 423 "Missing PCS cookies from the request"](https://forum.rclone.org/t/rclone-1-69-icloud-issue-http-error-423-missing-pcs-cookies-from-the-request/49494)

---

**관련 가이드:**

- [iCloud Drive(CLI로 연결)](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)
- [RcloneView에서 Terminal 사용하기](https://rcloneview.com/support/howto/rcloneview-basic/using-terminal-in-rcloneview)
- [iCloud Drive를 Google Drive로 마이그레이션](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview)
- [이메일 SMTP 작업 알림](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [전송 전에 Dry Run으로 동기화 미리 보기](https://rcloneview.com/support/blog/dry-run-preview-sync-before-transfer-rcloneview)

<CloudSupportGrid />
