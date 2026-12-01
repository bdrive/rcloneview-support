---
sidebar_position: 13
description: Google Cloud 콘솔에서 Google Drive용 OAuth 클라이언트 ID를 직접 만들어 RcloneView에 입력하면, Google Drive 리모트가 더 이상 rclone 공용 클라이언트 ID를 쓰지 않습니다.
keywords:
  - rcloneview
  - rclone
  - google drive
  - client_id
  - client_secret
  - OAuth
  - google cloud console
  - 403
  - rate limit
  - Remote Connection
  - remote storage
tags:
  - Remote-Storage
  - google-drive
  - OAuth
  - remote-connection
  - cloud-storage
date: 2026-12-02
author: Jay
---

# Google Drive 자체 클라이언트 ID 사용하기

Google Drive 리모트에 `client_id`가 없으면 rclone은 **rclone 공용 클라이언트 ID**로 로그인합니다. 이 클라이언트 ID의 요청 한도는 많은 rclone 사용자가 함께 쓰기 때문에, 공용 ID를 쓰는 리모트는 느려지거나 **403** 오류로 실패할 수 있습니다. rclone 문서에 따르면 공용 클라이언트 ID는 폐기 중이며 2026년 중에 동작을 멈춥니다.

`client_id`가 비어 있으면 RcloneView는 **Add Google Drive** 대화상자와 **Edit Remote** 대화상자에 다음 안내를 표시합니다.

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-light-02.png" alt="Add Google Drive dialog showing the shared client ID notice and the How to create your own client ID link" class="img-medium img-center" />

이 가이드는 자체 클라이언트 ID와 클라이언트 시크릿을 만들어 RcloneView에 입력하고 다시 로그인하는 방법을 설명합니다.

---

## 1단계: Google Cloud 콘솔에서 클라이언트 ID 만들기

아래 절차는 rclone 가이드 [Making your own client_id](https://rclone.org/drive/#making-your-own-client-id)(**How to create your own client ID** 링크가 여는 페이지)를 따릅니다. Google은 콘솔 화면을 수시로 바꾸므로, 아래 이름이 화면과 다르면 rclone 가이드를 확인하세요.

1. [Google API Console](https://console.developers.google.com/)에 로그인합니다. 어떤 Google 계정이든 상관없으며, 연결하려는 Google Drive의 계정과 같을 필요는 없습니다.
2. 프로젝트를 선택하거나 새로 만듭니다.
3. **ENABLE APIS AND SERVICES**에서 "Drive"를 검색해 **Google Drive API**를 사용 설정합니다.
4. 왼쪽 패널에서 **Credentials**를 클릭합니다(마법사가 열리는 **Create credentials**가 아닙니다).
5. OAuth 동의 화면을 아직 구성하지 않았다면 **CONFIGURE CONSENT SCREEN**을 클릭한 뒤 **Get started**를 클릭합니다.
   - **Application name**(예: `rclone`)과 **User Support Email**(본인 이메일이면 됩니다)을 입력합니다.
   - **Audience**에서 **External**을 선택합니다. (Google Workspace 사용자는 **Internal**을 선택할 수도 있으며, 이 경우 조직 내 사용자만 쓸 수 있습니다.)
   - 연락처 정보를 입력하고 약관에 동의한 뒤 **Create**를 클릭합니다.
6. 범위(scope)를 추가합니다. 왼쪽 패널에서 **Data Access**를 클릭하고 **Add or remove scopes**를 클릭해 다음 세 범위를 추가(또는 **Manually add scopes**에 붙여넣기)한 뒤 **Save**를 클릭합니다.
   - `https://www.googleapis.com/auth/docs`
   - `https://www.googleapis.com/auth/drive`
   - `https://www.googleapis.com/auth/drive.metadata.readonly`
7. **Audience**를 클릭하고 **+ Add users**를 클릭해 본인을 테스트 사용자로 추가한 뒤 저장합니다.
8. **Overview**로 가서 **Create OAuth client**를 클릭하고 애플리케이션 유형으로 **Desktop app**을 선택한 뒤 **Create**를 클릭합니다. 이름은 기본값이면 됩니다.
9. Google이 **클라이언트 ID**와 **클라이언트 시크릿**을 보여 줍니다. 둘 다 복사해 안전한 곳에 보관합니다.
10. **External**을 선택했다면 **Audience**로 가서 **PUBLISH APP**을 클릭합니다. 버튼이 비활성화되어 있으면 먼저 **Branding**에 애플리케이션 홈페이지와 개인정보처리방침 링크를 입력해야 합니다. 자세한 내용은 rclone 가이드를 참고하세요. **Internal**을 선택했다면 이 단계는 건너뜁니다.

:::tip Testing과 게시(publish)
앱을 **Testing** 상태로 두어도 되지만, 그러면 Google 로그인 승인이 약 1주일 뒤 만료되어 다시 로그인해야 합니다. 앱을 게시하면 이 문제가 없습니다. 개인용이라면 Google 앱 인증(verification)이 필요 없으며, 로그인할 때 "unverified app" 경고가 표시될 뿐이므로 그대로 진행하면 됩니다.
:::

---

## 2단계: RcloneView에 클라이언트 ID 입력하기

### 새 Google Drive 리모트

1. **Remote** 메뉴에서 **`+ New Remote`**를 클릭하고 **Google Drive**를 선택합니다.

   <img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-light-01.png" alt="New Remote dialog with the list of providers including Google Drive" class="img-medium img-center" />

2. **Remote name**을 입력합니다.
3. **`Show advanced options`**를 클릭합니다. `client_id`와 `client_secret` 칸은 고급 옵션에 있습니다.
4. **`client_id`**에 클라이언트 ID를, **`client_secret`**에 클라이언트 시크릿을 붙여넣습니다.
5. **`Add Remote`**를 클릭합니다. 브라우저에 Google 로그인 페이지가 열립니다. 로그인하고 접근을 허용하면 리모트가 추가됩니다.

### 기존 Google Drive 리모트

1. 리모트의 **Edit Remote** 대화상자를 엽니다. 해당 리모트를 보여 주는 Explorer 패널 오른쪽 위의 **톱니바퀴 아이콘**을 클릭하거나, **Remote Manager**에서 리모트 카드의 **Edit**를 클릭합니다. [리모트 설정 편집](/howto/rcloneview-basic/remote-manager#리모트-설정-편집)을 참고하세요.
2. **`Show advanced options`**를 클릭합니다.
3. **`client_id`**에 클라이언트 ID를, **`client_secret`**에 클라이언트 시크릿을 붙여넣습니다.
4. **`Save`**를 클릭합니다.

---

## 3단계: 다시 로그인하기

공용 클라이언트 ID로 한 Google 로그인은 자체 클라이언트 ID로 이어지지 않으므로, 리모트는 새 ID로 다시 로그인해야 합니다.

- 기존 Google Drive 리모트를 저장하면 rclone이 로그인을 갱신하며, 처음 리모트를 추가했을 때처럼 브라우저에 Google 로그인 페이지가 열립니다. Google Drive를 소유한 계정으로 로그인하고 접근을 허용합니다.
- "unverified app" 경고가 보이면 1단계에서 만든 앱을 가리키는 것입니다. 그대로 진행하면 됩니다.
- 저장한 뒤에도 리모트가 실패하면, 같은 클라이언트 ID와 클라이언트 시크릿으로 새 Google Drive 리모트를 추가한 다음(2단계의 "새 Google Drive 리모트" 참고) **Remote Manager**에서 기존 리모트를 삭제합니다.

`client_id`에 값이 들어가면 대화상자에 공용 클라이언트 ID 안내가 더 이상 표시되지 않습니다.

:::note Google Photos
Google Photos 리모트도 자체 클라이언트 ID가 필요하며, 절차가 다릅니다(Photos Library API와 그 범위). rclone 가이드 [Google Photos: Making your own client_id](https://rclone.org/googlephotos/#making-your-own-client-id)를 참고하세요.
:::

:::info 외부 rclone
이 가이드는 컴퓨터에서 브라우저를 열어 로그인할 수 있는 RcloneView 내장 rclone을 기준으로 합니다. 브라우저가 없는 서버에서 실행되는 rclone이라면 [AWS EC2의 외부 Rclone에 Google Drive 추가](/howto/remote-storage-connection-settings/ec2-google-drive-connection)를 참고하세요.
:::

---

## 관련 가이드

- [자동 로그인 (OneDrive, Box 등)](/howto/remote-storage-connection-settings/add-oath-online-login)
- [리모트 설정 편집](/howto/rcloneview-basic/remote-manager#리모트-설정-편집)
- [Google 공유 드라이브 (CLI)](/howto/remote-storage-connection-settings/connect-using-cli/add-google-shared-drive)
- [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id)
