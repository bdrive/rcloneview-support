---
slug: email-smtp-job-notifications-rcloneview
title: "이메일 SMTP 작업 알림 — RcloneView에서 동기화 상태를 실시간으로 확인하기"
authors:
  - tayson
description: "자체 SMTP 서버로 RcloneView 이메일 알림을 무료로 설정하여 동기화 작업 완료 알림을 받고, 여러 수신자에게 알리고, 무인 백업 작업을 이메일로 모니터링하는 방법을 알아보세요."
keywords:
  - RcloneView 이메일 알림
  - SMTP 동기화 알림
  - 클라우드 동기화 이메일 알림
  - 작업 알림 SMTP
  - 백업 모니터링 이메일
  - RcloneView 무료 이메일 알림
  - 동기화 완료 알림
  - rclone 이메일 알림
tags:
  - RcloneView
  - feature
  - automation
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 이메일 SMTP 작업 알림 — RcloneView에서 동기화 상태를 실시간으로 확인하기

> RcloneView는 자체 SMTP 서버를 통해 모든 동기화 작업의 결과를 이메일로 보내 줍니다. 모든 라이선스에서 무료이므로, 수동으로 확인하지 않아도 팀이 백업 완료 또는 실패 여부를 항상 알 수 있습니다.

클라우드 동기화 및 백업 작업을 예약하여 실행하는 것은 자동화의 절반에 불과합니다. 나머지 절반은 애플리케이션을 열고 작업 기록을 수동으로 확인하지 않아도 결과를 아는 것입니다. RcloneView는 자체 SMTP 서버를 통한 이메일 알림을 무료로 제공하여, 작업이 완료되는 즉시 동기화 상태 메시지를 받은편지함으로 바로 전달합니다. PLUS 사용자는 SMTP 설정이 필요 없는 RcloneView Email Relay 서비스를 대신 사용할 수도 있습니다. 이를 통해 개인과 팀 모두 무인 백업 모니터링을 실용적으로 수행할 수 있습니다.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## RcloneView에서 SMTP 설정하기

이메일 알림을 설정하려면 **Settings**를 열고 **Interfaces & Notifications** 탭에서 **Email notifications** 항목으로 이동합니다. **Send email when job completes**를 켠 다음 **Email Service Type**을 선택합니다. **Own SMTP Server**(기본값, 모든 사용자 무료) 또는 **RcloneView Email Relay Service**(PLUS 전용, SMTP 설정 불필요) 중 하나입니다. 자체 서버를 쓰는 경우 **SMTP Settings**에 다음을 입력합니다.

- **SMTP host**: 이메일 제공업체의 발신 메일 서버(예: Gmail의 경우 `smtp.gmail.com` 또는 조직의 Exchange/SMTP 서버).
- **포트**: 일반적으로 STARTTLS(권장)의 경우 **587** 포트, SSL의 경우 465 포트를 사용합니다. 대부분의 소비자 및 클라우드 환경에서는 포트 25가 일반적으로 차단되므로 사용을 피하세요.
- **Username** 및 **Password / App key**: 이메일 로그인 계정과 비밀번호 또는 앱 전용 비밀번호입니다. Gmail의 경우 계정에 2FA가 활성화되어 있으면 앱 비밀번호를 사용하세요.
- **From email address**: 알림 이메일에 표시될 발신자 주소입니다.

세부 정보를 입력한 후 **Send test email**을 클릭하여 테스트 이메일을 보내고, 실제 알림에 사용하기 전에 SMTP 연결이 정상적으로 작동하는지 확인하세요.

<img src="/support/images/en/captures/macos/email-notifications-mac-dark-01.png" alt="Email notifications in RcloneView Settings with Send email when job completes turned on and Own SMTP Server selected" class="img-large img-center" />

## 수신자 추가 및 크기 임계값 설정

SMTP 설정 아래의 **Notification recipients**에 알림을 받을 사람을 추가합니다. 주소를 입력한 뒤 Enter를 누르거나 Add를 클릭하면 여러 주소를 추가할 수 있습니다. 수신자 목록은 작업별이 아닌 전역 설정입니다. 어떤 작업이든 끝나면 목록의 모든 주소로 "[RcloneView] SUCCESS — …"(또는 FAILED, PARTIAL, CANCELLED)와 같은 제목의 결과 이메일이 발송됩니다.

**Only send email for jobs larger than**에 MB 또는 GB 단위로 크기를 지정할 수도 있습니다. 이 크기보다 작은 작업은 이메일을 보내지 않습니다. 수신자 목록과 마찬가지로 이 임계값도 모든 작업에 적용됩니다. 자주 실행되며 변경 사항 없이 완료되는 경우가 많은 작업에 유용합니다. 실제로 의미 있는 일이 발생했을 때만 알림을 받게 되어 알림 피로도를 줄일 수 있습니다.

<img src="/support/images/en/captures/macos/email-notifications-mac-dark-02.png" alt="SMTP settings, notification recipients, and the Only send email for jobs larger than threshold in RcloneView Settings" class="img-large img-center" />

## 이메일 알림 사용 사례

**무인 백업 모니터링**이 가장 주요한 사용 사례입니다. 로컬 파일을 Backblaze B2로 매일 밤 백업하도록 예약했다면, 개인 주소로 이메일 알림을 설정하세요. 네트워크 장애, 자격 증명 문제, 디스크 용량 부족 등으로 작업이 실패하면 몇 주 후 복구를 시도하다가 문제를 발견하는 대신 아침에 실패 이메일을 받게 됩니다.

**팀 인지도** 역시 그에 못지않게 중요합니다. 공유 클라우드 동기화 작업이 완료되면(예: 공유 프로젝트 폴더를 Amazon S3로 매주 동기화) 전체 팀에 알림을 보내면 누구도 RcloneView에 로그인할 필요 없이 동기화가 최신 상태임을 확인할 수 있습니다. 팀원 각자의 주소나 팀 공용 메일함을 수신자 목록에 추가하면 모두가 같은 작업 결과를 받아 볼 수 있습니다.

<img src="/support/images/en/howto/rcloneview-basic/job-history.png" alt="Job history in RcloneView listing completed sync jobs" class="img-large img-center" />

## 시작하기

1. [rcloneview.com](https://rcloneview.com/src/download.html)에서 **RcloneView를 다운로드**합니다. 자체 SMTP 서버를 통한 이메일 알림은 Free 라이선스에서도 사용할 수 있으며, Email Relay 서비스와 작업 예약은 PLUS(14일 무료 체험 포함)가 필요합니다.
2. **Settings** → **Interfaces & Notifications**를 열고 **Send email when job completes**를 켠 뒤 **Own SMTP Server**를 선택한 상태로 둡니다.
3. SMTP 호스트, 포트 587, 사용자 이름, 발신 주소, 비밀번호 또는 앱 키를 입력하고 **Send test email**을 클릭하여 연결을 확인합니다.
4. **Notification recipients**에 알림을 받을 이메일 주소를 추가합니다.
5. 선택적으로 **Only send email for jobs larger than**을 설정하여 상당한 양의 데이터가 이동될 때만 알림이 발생하도록 합니다.

RcloneView의 이메일 알림은 자체 SMTP 서버로 무료로 사용할 수 있으며, 자동화된 백업 모니터링의 마지막 고리를 완성합니다. 클라우드 동기화 작업이 성공적으로 실행되고 있다는 확신을 주거나, 그렇지 않을 때 즉시 알려줍니다.

---

**관련 가이드:**

- [RcloneView를 이용한 동기화 완료 알림](https://rcloneview.com/support/blog/notification-alerts-sync-complete-rcloneview)
- [RcloneView로 매일 클라우드 백업 자동화하기](https://rcloneview.com/support/blog/automate-daily-cloud-backups-with-rcloneview)
- [RcloneView 텔레그램 원격 제어](https://rcloneview.com/support/blog/rcloneview-telegram-remote-control)

<CloudSupportGrid />
