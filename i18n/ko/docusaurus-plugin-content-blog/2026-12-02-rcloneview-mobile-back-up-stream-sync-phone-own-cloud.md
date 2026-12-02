---
slug: rcloneview-mobile-back-up-stream-sync-phone-own-cloud
title: "RcloneView Mobile: 내 클라우드로 휴대폰을 백업, 스트리밍, 동기화하기"
authors:
  - kai
description: "RcloneView Mobile은 휴대폰 사진을 백업하고, 미디어를 스트리밍하고, Google Drive, OneDrive, Amazon S3 또는 NAS와 폴더를 동기화합니다 — 68개 클라우드, 계정 불필요."
keywords:
  - RcloneView Mobile
  - 내 클라우드로 휴대폰 백업
  - Google Drive로 휴대폰 사진 백업
  - 휴대폰에서 클라우드 동영상 스트리밍
  - Amazon S3와 휴대폰 동기화
  - Synology NAS로 휴대폰 백업
  - Android 및 iPhone용 rclone 앱
  - RcloneView Photo Backup
  - 휴대폰으로 rclone 리모트 가져오기
tags:
  - RcloneView
  - mobile
  - android
  - ios
  - backup
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# RcloneView Mobile: 내 클라우드로 휴대폰을 백업, 스트리밍, 동기화하기

> 휴대폰의 사진, 동영상, 폴더를 이미 비용을 내고 직접 관리하는 스토리지에 넣으세요 — 명령어도, 새 계정도 필요 없습니다.

대부분의 휴대폰 백업 앱은 자체 클라우드를 쓰도록 유도합니다. RcloneView Mobile은 반대로 동작합니다. 중간 서버나 로그인 없이 Google Drive, OneDrive, Amazon S3, 그리고 내 NAS를 포함한 68개 클라우드와 직접 통신합니다. 클라우드 백업을 한 번도 설정해 본 적이 없다면, 이 가이드에서 앱이 무엇을 하는지, 그리고 몇 분 만에 첫 백업을 실행하는 방법을 보여 드립니다.

**RcloneView Mobile 받기** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

<!-- truncate -->

## 두 가지 방법으로 클라우드 연결하기

두 방법 모두 무료입니다. **Add manually**는 "Add a cloud" 선택 화면을 열며, Frequently used, Object Storage, File Servers, Cloud Drives, Wrappers로 분류되어 있습니다. Google Drive와 OneDrive는 브라우저로 로그인하고, Amazon S3는 액세스 키를 입력하며, Synology NAS는 File Servers에서 SFTP나 WebDAV 등으로 추가할 수 있습니다.

<img src="/support/images/en/captures/ios/add-cloud-picker-ios-dark-01.png" alt="iPhone의 RcloneView Mobile: Frequently used·Object Storage 그룹이 있는 Add a cloud 선택 화면" class="img-phone img-center" />

컴퓨터에서 이미 RcloneView를 사용하고 있다면 **Import from Desktop**이 더 빠릅니다. 데스크톱에서 **Send to Mobile**을 선택하고, "Start QR Scan"으로 QR 코드를 스캔한 뒤 6자리 PIN을 입력하세요. QR은 암호화되어 있고 60초 후 만료되며, 어떤 서버도 거치지 않습니다. 자격 증명은 iOS Keychain 또는 Android Keystore에 보관됩니다.

<img src="/support/images/en/captures/ios/qr-import-desktop-ios-dark-01.png" alt="iPhone의 RcloneView Mobile: Start QR Scan 버튼이 있는 Import from Desktop 안내 화면" class="img-phone img-center" />

무료 버전에서도 연결된 모든 클라우드에서 파일을 탐색, 업로드, 다운로드, 이름 변경, 삭제할 수 있습니다.

## 사진과 동영상 자동 백업하기

**Media Backup**(PLUS)은 새 사진과 동영상, 기존 사진과 동영상을 선택한 하나의 클라우드 폴더로 업로드합니다. 설정 과정에서 "Where do we back up?"을 묻고, 이어서 폴더 구성을 정합니다 — 기본값은 "Year / Month folders"입니다. 파일은 원본 형식을 유지하며(HEIC는 변환되지 않음), 앱은 클라우드 파일을 절대 삭제하지 않습니다.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="iPhone의 RcloneView Mobile Media Backup: 사진과 동영상을 백업할 위치를 고르는 화면" class="img-phone img-center" />

기본 설정이 데이터 요금을 보호합니다. "Only on Wi-Fi"가 켜져 있고 "Minimum battery"는 30%입니다. Android에서는 백업이 포그라운드 서비스로 실행되며, iPhone에서는 앱이 백그라운드에서 언제 작업할지 iOS가 결정하므로 대부분의 업로드는 앱이 열려 있는 동안 이루어집니다. 항목이 클라우드에서 검증되면 **Free up space**(PLUS, Android에서는 Android 11+)가 일치하는 사본만 휴대폰에서 제거합니다.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="iPhone의 RcloneView Mobile 백업 규칙: Only on Wi-Fi와 최소 배터리 30%" class="img-phone img-center" />

## 다운로드 없이 스트리밍하기

**Streaming**(PLUS)은 휴대폰에 파일을 저장하지 않고 클라우드에서 바로 동영상, 음악, 사진을 재생합니다 — OneDrive의 여행 동영상이나 S3의 음악 폴더 같은 것들입니다. 이어보기 지점, 자막, 백그라운드 오디오가 포함됩니다.

<img src="/support/images/en/captures/ios/video-player-ios-dark-01.png" alt="iPhone의 RcloneView Mobile에서 NAS의 동영상을 바로 재생하는 화면(자막·오디오 조작 포함)" class="img-phone img-center" />

## 폴더 동기화 유지하기

**Sync tab**(PLUS)은 클라우드 간 또는 휴대폰과 클라우드 간에 폴더 작업을 실행합니다. **Backup**(대상은 절대 삭제되지 않음) 또는 **Sync**(대상을 소스와 일치시킴)를 선택하고, 첫 실행 전에 "Preview changes"를 확인하세요. 일정에는 "Notify me"를 사용할 수 있으며, 이는 탭하면 실행되는 알림을 보내 줍니다. "Run automatically"는 작업을 스스로 시작합니다. Android에서는 정해진 시간에 실행되고, iPhone에서는 iOS가 실행 시점을 정하며 1시간 안에 실행하지 못하면 탭해서 실행하는 알림이 옵니다.

<img src="/support/images/en/captures/ios/sync-new-job-schedule-ios-dark-01.png" alt="iPhone의 RcloneView Mobile: Sync 작업에 Manual only, Notify me, Run automatically 중 하나를 고르는 화면" class="img-phone img-center" />

## 시작하기

1. [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) 또는 [App Store](https://apps.apple.com/app/id6773249753)에서 **RcloneView: Photo Backup을 설치**합니다.
2. 클라우드를 직접 추가하거나, QR 하나로 RcloneView Desktop의 모든 리모트를 가져옵니다 — PLUS 라이선스 하나로 두 앱을 모두 사용할 수 있습니다.
3. PLUS를 활성화합니다. Android에서는 라이선스 키 또는 데스크톱에서 QR 가져오기로, iPhone에서는 앱 안에서도 가능합니다.
4. Media Backup을 열고 대상 폴더를 선택한 뒤 첫 백업을 시작합니다.

휴대폰 속 추억이 내가 고른 클라우드에, 원하는 방식으로 정리되어 보관됩니다.

---

**관련 가이드:**

- [Google Photos를 외장 드라이브 또는 NAS에 백업하는 방법 — Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)
- [RcloneView로 Rclone 설정 백업, 마이그레이션 및 관리하기](https://rcloneview.com/support/blog/backup-migrate-rclone-config-rcloneview)
- [GUI로 Synology NAS에서 rclone 사용하기: SSH 불필요](https://rcloneview.com/support/blog/rcloneview-synology-rclone-gui)

<CloudSupportGrid />
