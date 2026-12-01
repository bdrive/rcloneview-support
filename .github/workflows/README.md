# 워크플로 설정

## deploy-www.yml — support 빌드 산출물을 rcloneview_www 로 동기화

`rcloneview-support` main 이 갱신되면 9로케일 빌드를 돌리고, 그 결과로
`bdrive/rcloneview_www` 의 `support/` 를 통째로 교체하는 PR 을 만들어 곧바로 머지한다.
Cloudflare Pages 가 www main 을 프로덕션에 배포한다.

블로그 루틴이 올린 `blog/verified/*` PR 도 사람 손 없이 머지된다 (2026-12 부터).
아래 "블로그 PR 자동 머지" 참고.

설계 배경은 비공개 리포 `bdrive/rcloneview-blog-automation` 의 `specs/2026-07-28-support-www-sync-design.md` 를 참고한다.

## 최초 1회 설정 (사람이 수행)

### 1. GitHub App 만들기

bdrive 조직 → Settings → Developer settings → GitHub Apps → **New GitHub App**

- Homepage URL: 아무 값 (예: `https://rcloneview.com`)
- Webhook: **Active 체크 해제**
- Repository permissions:
  - **Contents: Read and write**
  - **Pull requests: Read and write**
- Where can this GitHub App be installed?: Only on this account

### 2. 설치

만든 앱의 Install App → bdrive → **Only select repositories** →
**`rcloneview_www` 만** 선택해 설치한다. support 에는 설치하지 않는다.

### 3. 시크릿 등록

앱 설정 화면에서 App ID 를 확인하고, Private keys → Generate a private key 로
`.pem` 파일을 받는다.

`rcloneview-support` → Settings → Secrets and variables → Actions → New repository secret

| 이름 | 값 |
|---|---|
| `APP_ID` | 앱 설정 화면의 App ID (숫자) |
| `APP_PRIVATE_KEY` | 받은 `.pem` 파일의 내용 전체 (`-----BEGIN...` 줄 포함) |

봇 커밋 아이덴티티는 워크플로가 앱 슬러그에서 유도하므로 따로 설정할 것이 없다.

### 4. 확인

Actions 탭 → **Deploy support build to www** → Run workflow 로 수동 실행한 뒤,
`bdrive/rcloneview_www` 에 `deploy/support` 브랜치와 PR 이 생기는지 확인한다.

## 블로그 PR 자동 머지

```
루틴 → blog/verified/{날짜} PR → build-and-sync (npm test + prebuild 게이트 + 9로케일 빌드)
     → auto-merge-blog: hold 라벨? → blog-pr-gate → 머지 → main 배포 workflow_dispatch
     → build-and-sync (main) → www PR 생성 → www PR 머지 → Cloudflare Pages
```

자동 머지 조건 (`scripts/blog-pr-gate.mjs`):

- 같은 저장소의 `blog/verified/*` 브랜치이고 PR 빌드가 성공했다
- 모든 파일이 **새로 추가된** `blog/YYYY-MM-DD-*.md` 와 그 8로케일 번역뿐이다
  (기존 글 수정, tags.yml·설정·스크립트·워크플로·이미지 변경이 있으면 멈춘다)
- 원문마다 8개 번역이 다 있다
- PR 에 `hold` 라벨이 없다

빌드에서 막는 것 (prebuild — 루틴의 로컬 빌드와 PR 빌드 양쪽에서 돈다):

- `check-image-refs.mjs` — 없는 이미지 참조
- `check-provider-support.mjs` — 미지원 스토리지, Google Photos 라이브러리 이전
- `check-duplicate-slugs.mjs` — 이미 있는 slug 로 다시 발행 (2026-11 중복 발행 사고)

**자동 머지를 멈추려면** 빌드가 끝나기 전(PR 생성 후 약 25분 안)에 PR 에 `hold` 라벨을
붙인다. 이미 지나갔으면 support 에서 revert 한다(아래 "문제가 생기면"). `hold` 를 뗀 뒤에는
자동으로 다시 돌지 않으므로 사람이 머지한다.

**자동 머지가 멈추면**(빌드 실패, 게이트 불통과, 머지 실패) `deploy-failure` 이슈에 PR 번호와
로그가 남는다. PR 은 열린 채로 남으니 사유를 보고 직접 머지하거나 닫는다.

GITHUB_TOKEN 으로 머지하면 GitHub 이 main push 워크플로를 만들지 않는다. 그래서
auto-merge-blog 가 머지 직후 `gh workflow run deploy-www.yml --ref main` 으로 배포를
직접 호출한다. 게이트 스크립트는 PR 이 스스로를 통과시키지 못하도록 base 커밋에서 실행한다.

## 왜 support(public) 에서 도는가

bdrive 조직은 Free 플랜이라 private 저장소의 Actions 는 월 2,000분 한도다.
빌드 1회가 25분 안팎이라 80회면 소진된다. public 저장소는 무제한 무료다.

support 가 public 이어도 포크 PR 에 시크릿이 새지 않는 이유는 트리거 종류가 아니라
다음 두 가지다.

1. GitHub 은 포크에서 온 `pull_request` 실행에 시크릿을 아예 넘기지 않는다.
2. 토큰을 다루는 배포 스텝마다 `github.event_name != 'pull_request'` 가드가 붙어 있어
   PR 경로에서는 실행 자체가 되지 않는다.

그래서 `pull_request_target` 으로 바꾸면 안 된다. 그 트리거는 base 저장소 컨텍스트에서
시크릿을 들고 돌기 때문에 위 1번 보호가 통째로 사라진다.

앱을 `rcloneview_www` 하나에만 설치해 영향 범위도 좁혔다.

## 문제가 생기면

- 실패하면 support 저장소에 `deploy-failure` 라벨의 이슈가 열리고, 이후 실패는
  같은 이슈에 코멘트로 쌓인다.
- 워크플로를 잠시 끄려면 Actions 탭 → 해당 워크플로 → ⋯ → Disable workflow
- 잘못 배포된 내용은 **support 를 먼저 고친다.** support 가 소스 오브 트루스라,
  www 만 revert 하면 다음 push 때 바뀌지 않은 소스로 다시 빌드돼 방금 되돌린 내용이
  그대로 되살아난다. 순서는 이렇다.
  1. support 에서 문제 커밋을 revert 하거나 내용을 고쳐 main 에 머지한다.
     자동화가 www PR 을 만들어 바로 머지하므로 정상 상태가 배포된다.
  2. 그때까지 기다릴 수 없으면 1번과 별개로 www 의 해당 머지 커밋을 revert 한다.
     Pages 가 즉시 재배포하므로 프로덕션은 바로 복구되지만, 1번을 하지 않으면
     다음 배포에서 되돌아온다.
- 앱 권한을 회수하려면 조직 설정에서 설치를 제거하거나 private key 를 폐기한다.

## 알려진 제약

- 블로그 하루치는 PR 빌드 1회 + main 빌드 1회로 Actions 빌드가 두 번 돈다 (public 이라 무료).
- 자동 머지를 통째로 끄려면 Disable workflow 대신 deploy-www.yml 의 `auto-merge-blog` 잡을
  지우는 PR 을 머지한다 (Disable 하면 배포까지 멈춘다). www 자동 머지만 끄려면 `Merge www PR`
  스텝을 지운다.
- `deploy/support` 브랜치에도 Cloudflare Pages 가 프리뷰 배포를 붙인다.
  배포 1사이클당 CF 빌드가 프리뷰 1회 + 프로덕션 1회로 총 2회 소모된다.
- 머지된 배포 1건마다 www 저장소가 약 40MB 커진다. 자세한 내용과 대응책은
  설계 문서 10장에 있다.
