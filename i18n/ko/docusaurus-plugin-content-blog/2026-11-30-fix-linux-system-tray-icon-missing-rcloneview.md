---
slug: fix-linux-system-tray-icon-missing-rcloneview
title: "Linux에서 사라진 시스템 트레이 아이콘 해결 — RcloneView 백그라운드 접근 복구하기"
authors:
  - alex
description: "Linux에서 RcloneView 트레이 아이콘이 보이지 않나요? AppIndicator 라이브러리, 데스크톱의 트레이 지원, Start minimized 설정을 확인해 트레이와 마운트를 되찾으세요."
keywords:
  - rcloneview 트레이 아이콘 사라짐 linux
  - linux 시스템 트레이 아이콘 표시 안 됨
  - libayatana-appindicator3
  - libappindicator3 linux
  - rcloneview start minimized linux
  - rclone gui 시스템 트레이 linux
  - appindicator 트레이 아이콘 해결
  - rcloneview linux 문제 해결
  - linux 백그라운드 클라우드 동기화
tags:
  - RcloneView
  - troubleshooting
  - tips
  - linux
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Linux에서 사라진 시스템 트레이 아이콘 해결 — RcloneView 백그라운드 접근 복구하기

> Linux에서 RcloneView 트레이 아이콘이 나타나지 않는다면, 원인은 거의 항상 인디케이터 라이브러리 누락, 트레이를 지원하지 않는 데스크톱, 또는 창을 숨겨 버리는 설정 조합입니다.

RcloneView의 시스템 트레이 아이콘은 많은 일을 합니다. 트레이에서 마운트된 드라이브를 확인하고, 마운트를 켜고 끄고, 새 마운트를 시작하고, 작업이 백그라운드에서 계속 실행되는 동안 메인 창을 다시 열 수 있습니다. Linux에서 트레이 아이콘은 하나의 공통 API가 아니라 AppIndicator 스택과 D-Bus에 의존하기 때문에, 최소 구성의 데스크톱에 새로 설치하면 아이콘이 아예 보이지 않을 때가 있습니다. 아래 해결 방법은 몇 분이면 끝나며 리모트나 작업에는 손대지 않습니다.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## RcloneView에 필요한 AppIndicator 라이브러리 설치하기

RcloneView는 Flutter 데스크톱 앱입니다. Linux에서는 GTK+ 3.0, 실행 중인 X11 또는 Wayland 디스플레이 서버, 그리고 트레이용 인디케이터 라이브러리인 **libayatana-appindicator3-1** 또는 **libappindicator3-1**이 필요합니다. 이 중 하나가 없으면 메인 창은 열리더라도 트레이 아이콘이 등록될 곳이 없습니다.

배포판의 패키지 관리자로 이 패키지 중 하나를 설치한 다음, RcloneView를 완전히 종료하고 다시 시작하세요. [rcloneview.com](https://rcloneview.com/src/download.html)에서 받는 .deb와 .rpm 패키지는 패키지 저장소를 거치지 않고 직접 설치되므로, 앱 자체는 문제없이 설치되었더라도 경량화된 시스템에서는 의존성이 빠져 있을 수 있습니다. RcloneView의 테스트 기준 환경은 Ubuntu 22.04 LTS입니다. 다른 배포판에서는 해당 배포판 저장소에서 인디케이터 패키지 이름을 확인하세요.

<img src="/support/images/en/blog/new-remote.png" alt="Linux 데스크톱에서 실행 중인 RcloneView 메인 창" class="img-large img-center" />

## 데스크톱이 실제로 트레이 아이콘을 표시하는지 확인하기

일부 데스크톱 환경과 창 관리자는 기본 상태에서 AppIndicator 아이콘을 표시하지 않으며, 먼저 트레이 확장, 패널 애플릿, 또는 상태 표시줄 모듈을 켜야 합니다. 다른 앱의 트레이 아이콘도 보이지 않는다면 문제는 RcloneView가 아니라 데스크톱 세션입니다. 사용 중인 환경의 인디케이터 또는 status-notifier 지원을 켜고, 로그아웃 후 다시 로그인한 다음 RcloneView를 다시 실행하세요.

간단한 테스트: 메인 창이 열리고 **Mount Manager**에서 마운트를 사용할 수 있다면 앱 자체는 정상이고 트레이만 빠진 것입니다.

<img src="/support/images/en/howto/rcloneview-basic/mount-from-mount-manager.png" alt="트레이 아이콘을 사용할 수 없을 때 Mount Manager에서 마운트 관리하기" class="img-large img-center" />

## "Start minimized" 함정 주의하기

Settings > General에서 **Start minimized**는 RcloneView를 곧바로 트레이로 실행하고, **Launch at login**은 로그인 시 자동으로 시작합니다. 트레이 아이콘이 나타날 수 없는 상황에서 이 두 설정을 함께 켜 두면, 앱이 창도 아이콘도 없이 실행 중이기 때문에 마치 시작되지 않은 것처럼 보입니다. 애플리케이션 메뉴에서 RcloneView를 실행하세요. 그래도 창이 나타나지 않으면 트레이가 작동할 때까지 **Start minimized**를 끄세요. 마찬가지로 트레이가 없는 동안에는 **Quit on close**를 켜서, 닫기 버튼이 앱을 손댈 수 없는 곳에 숨기는 대신 실제로 종료하도록 하세요.

<img src="/support/images/en/howto/rcloneview-basic/job-history.png" alt="RcloneView에서 Job History로 백그라운드 작업 실행 여부 확인하기" class="img-large img-center" />

## 백그라운드 작업이 계속 실행되는지 확인하기

작업은 트레이 아이콘 표시 여부와 관계없이 계속 실행됩니다. **Job History**를 열어 최근 실행이 Completed 상태로 끝났는지 확인하세요. 지원 요청에 로그가 필요하다면 Settings > Embedded Rclone에서 rclone 로깅을 켜고 로그 수준을 DEBUG로 설정하세요.

## 시작하기

1. [rcloneview.com](https://rcloneview.com/src/download.html)에서 **RcloneView를 다운로드**하세요.
2. libayatana-appindicator3-1 또는 libappindicator3-1을 설치하고 GTK+ 3 데스크톱 세션이 실행 중인지 확인하세요.
3. 데스크톱의 트레이 또는 인디케이터 지원을 켠 다음 RcloneView를 다시 실행하세요.
4. 트레이 아이콘이 나타난 뒤에만 **Start minimized**를 다시 켜세요.

RcloneView는 Windows, macOS, Linux에서 하나의 창으로 90개 이상의 프로바이더를 마운트하고 동기화하며, 트레이는 이 모든 기능을 클릭 한 번 거리에 둡니다.

---

**관련 가이드:**

- [시스템 트레이와 백그라운드 동기화 — RcloneView에서 클라우드 작업 계속 실행하기](https://rcloneview.com/support/blog/system-tray-background-sync-rcloneview)
- [Debian Linux에서 RcloneView 사용하기 — 클라우드 스토리지 동기화 및 백업](https://rcloneview.com/support/blog/rcloneview-debian-linux-cloud-sync)
- [Linux Mint에서 RcloneView를 설치하고 클라우드 동기화에 사용하기](https://rcloneview.com/support/blog/rcloneview-linux-mint-cloud-sync)

<CloudSupportGrid />
