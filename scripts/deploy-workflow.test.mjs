// deploy-www.yml 의 구조 단언.
// YAML 문법 오류나 가드 누락을 GitHub 에 올리기 전에 잡는다.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';

// import.meta.dirname 은 Node 21.2+ 전용이라 쓰지 않는다 (러너는 Node 20)
const here = path.dirname(fileURLToPath(import.meta.url));
const wfPath = path.join(here, '..', '.github', 'workflows', 'deploy-www.yml');
const wf = yaml.load(fs.readFileSync(wfPath, 'utf8'));
const job = wf.jobs['build-and-sync'];
const merge = wf.jobs['auto-merge-blog'];
const allSteps = Object.values(wf.jobs).flatMap((j) => j.steps);

test('트리거가 push(main), pull_request(main), workflow_dispatch 다', () => {
  // js-yaml 4 는 YAML 1.2 core schema 라 on 키가 boolean 으로 바뀌지 않는다
  assert.deepEqual(wf.on.push.branches, ['main']);
  assert.deepEqual(wf.on.pull_request.branches, ['main']);
  assert.ok('workflow_dispatch' in wf.on);
});

test('동시성 그룹이 잡혀 있고 이전 실행을 취소한다', () => {
  // 그룹 문자열 자체는 이벤트별로 갈라지므로 고정값으로 못 박지 않는다
  assert.equal(typeof wf.concurrency.group, 'string');
  assert.ok(wf.concurrency.group.length > 0, '동시성 그룹이 비어 있다');
  assert.equal(wf.concurrency['cancel-in-progress'], true);
});

test('어떤 if 표현식에도 secrets 컨텍스트를 쓰지 않는다', () => {
  // 2026-07-18 의 구 deploy.yml 이 secrets 를 step if 에 써서
  // 잡 생성 단계에서 통째로 실패했다. 그 재발을 막는다.
  const conditions = [
    wf.on.if,
    ...Object.values(wf.jobs).map((j) => j.if),
    ...allSteps.map((s) => s.if),
  ].filter(Boolean);
  for (const c of conditions) {
    assert.ok(!String(c).includes('secrets'), `if 에 secrets 사용: ${c}`);
  }
});

test('빌드 경로 스텝에는 조건이 없다 — PR 에서도 검증돼야 한다', () => {
  const unconditional = job.steps.filter((s) => !s.if);
  const runs = unconditional.map((s) => s.run ?? s.uses).join('\n');
  assert.ok(runs.includes('npm ci'), 'npm ci 가 무조건 실행돼야 한다');
  assert.ok(runs.includes('npm test'), 'npm test 가 무조건 실행돼야 한다');
  assert.ok(runs.includes('npm run build'), 'npm run build 가 무조건 실행돼야 한다');
});

test('단위 테스트가 빌드보다 먼저 돈다', () => {
  const idx = (needle) => job.steps.findIndex((s) => (s.run ?? '').includes(needle));
  const testIdx = idx('npm test');
  const buildIdx = idx('npm run build');
  assert.notEqual(testIdx, -1, 'npm test 스텝이 있어야 한다');
  assert.notEqual(buildIdx, -1, 'npm run build 스텝이 있어야 한다');
  assert.ok(testIdx < buildIdx);
});

test('빌드가 실패하면 뒤 스텝으로 넘어가지 않는다', () => {
  // continue-on-error 가 붙으면 빌드가 깨져도 배포 스텝이 이어진다
  for (const s of job.steps) {
    assert.notEqual(s['continue-on-error'], true, `continue-on-error 사용: ${s.name ?? s.uses}`);
  }
});

test('러너 Node 는 20 이고 타임아웃이 잡혀 있다', () => {
  const setup = job.steps.find((s) => String(s.uses ?? '').startsWith('actions/setup-node'));
  assert.equal(setup.with['node-version'], 20);
  assert.ok(job['timeout-minutes'] >= 60);
});

test('배포 스텝은 전부 pull_request 를 배제하는 가드를 갖는다', () => {
  const tokenIdx = job.steps.findIndex((s) => s.id === 'app-token');
  assert.ok(tokenIdx > 0, 'app-token 스텝이 있어야 한다');

  for (const s of job.steps.slice(tokenIdx)) {
    assert.ok(s.if, `가드 없는 배포 스텝: ${s.name ?? s.uses}`);
    assert.ok(
      String(s.if).includes("github.event_name != 'pull_request'"),
      `pull_request 가드 없음: ${s.name ?? s.uses}`,
    );
  }
});

test('www 체크아웃이 얕은 클론이고 www/ 하위로 간다', () => {
  const co = job.steps.find((s) => s.with?.repository === 'bdrive/rcloneview_www');
  assert.equal(co.with.path, 'www');
  assert.equal(co.with['fetch-depth'], 1);
  assert.equal(co.with.ref, 'main');
});

test('앱 토큰은 www 저장소 하나로만 범위가 좁혀져 있다', () => {
  const t = job.steps.find((s) => s.id === 'app-token');
  assert.ok(String(t.uses).startsWith('actions/create-github-app-token@'));
  assert.equal(t.with.owner, 'bdrive');
  assert.equal(t.with.repositories, 'rcloneview_www');
});

test('push·PR 생성·머지는 변경이 있을 때만 돈다', () => {
  const gated = job.steps.filter((s) =>
    String(s.if ?? '').includes("steps.sync.outputs.changed == 'true'"),
  );
  const bodies = gated.map((s) => s.run ?? '').join('\n');
  assert.equal(gated.length, 3, 'push·PR·머지 스텝 세 개여야 한다');
  assert.ok(bodies.includes('push --force origin deploy/support'));
  assert.ok(bodies.includes('gh pr create'));
  assert.ok(bodies.includes('gh pr edit'));
  assert.ok(bodies.includes('gh pr merge'));
});

test('www PR 은 방금 push 한 커밋일 때만 앱 토큰으로 머지한다', () => {
  const create = job.steps.find((s) => s.id === 'www-pr');
  assert.ok(create, 'PR 생성 스텝에 id 가 있어야 머지 스텝이 번호를 받는다');
  assert.ok(create.run.includes('number=${PR}'), 'PR 번호를 출력해야 한다');

  const m = job.steps.find((s) => (s.run ?? '').includes('gh pr merge'));
  const idx = (s) => job.steps.indexOf(s);
  assert.ok(idx(m) > idx(create), '머지는 PR 생성 뒤에 온다');
  assert.equal(m.env.GH_TOKEN, '${{ steps.app-token.outputs.token }}');
  assert.equal(m.env.PR, '${{ steps.www-pr.outputs.number }}');
  assert.ok(m.run.includes('-R bdrive/rcloneview_www'));
  assert.ok(m.run.includes('--match-head-commit'), '다른 커밋을 머지하지 않게 고정해야 한다');
});

test('변경이 없으면 열린 낡은 PR 을 닫는다', () => {
  // hasStagedChanges 는 인덱스를 www main 과 비교하지 열린 PR 과 비교하지 않는다.
  // 그래서 changed=false 여도 이전 실행이 남긴 PR 이 낡은 채로 열려 있을 수 있다.
  const stale = job.steps.find((s) =>
    String(s.if ?? '').includes("steps.sync.outputs.changed == 'false'"),
  );
  assert.ok(stale, 'changed=false 로 게이트된 스텝이 있어야 한다');
  assert.ok(String(stale.if).includes("github.event_name != 'pull_request'"));
  assert.ok(stale.run.includes('gh pr list'), '열린 PR 을 먼저 찾아야 한다');
  assert.ok(stale.run.includes('.[0].number // empty'), '기존 PR 스텝과 같은 관용구를 쓴다');
  assert.ok(stale.run.includes('gh pr close'), '낡은 PR 은 닫아야 한다 — 자동 머지 체계에선 열어 둘 이유가 없다');
  assert.ok(!stale.run.includes('gh pr merge'), '낡은 PR 을 머지하면 안 된다');
});

test('모든 run 블록이 bash 문법 검사를 통과한다', () => {
  // 구조 단언으로는 heredoc 이나 따옴표 깨짐이 보이지 않는다
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'wf-lint-'));
  const runs = allSteps.filter((s) => s.run);
  assert.ok(runs.length > 0, 'run 블록이 하나는 있어야 한다');

  runs.forEach((s, i) => {
    const f = path.join(dir, `step-${i}.sh`);
    fs.writeFileSync(f, s.run);

    const r = spawnSync('bash', ['-n', f], { encoding: 'utf8' });
    const label = s.name ?? s.uses;
    assert.equal(r.status, 0, `bash 문법 오류 — ${label}: ${r.stderr}`);
    // 끝나지 않은 heredoc 은 bash -n 이 경고만 하고 종료코드 0 으로 끝난다.
    // 종료코드만 보면 정작 heredoc 회귀를 놓치므로 stderr 도 비어 있어야 한다.
    assert.equal(r.stderr, '', `bash 경고 — ${label}: ${r.stderr}`);
  });
});

test('실패 알림 스텝이 있고 기본 GITHUB_TOKEN 을 쓴다', () => {
  const notify = job.steps.find((s) => String(s.if ?? '').includes('failure()'));
  assert.ok(notify, '실패 알림 스텝이 있어야 한다');
  assert.ok(String(notify.if).includes("github.event_name != 'pull_request'"));
  assert.equal(notify.env.GH_TOKEN, '${{ github.token }}');
  assert.ok(notify.run.includes('gh issue create'));
  assert.ok(notify.run.includes('gh issue comment'), '중복 이슈 대신 코멘트를 달아야 한다');
  assert.ok(notify.run.includes('gh label create'), '라벨이 없으면 issue create 가 실패한다');
});

// ---------- auto-merge-blog ----------

test('auto-merge-blog 는 build-and-sync 뒤에, 같은 저장소의 blog/verified PR 에서만 돈다', () => {
  assert.ok(merge, 'auto-merge-blog 잡이 있어야 한다');
  assert.equal(merge.needs, 'build-and-sync');
  const cond = String(merge.if);
  assert.ok(cond.includes('!cancelled()'), '빌드가 실패해도 돌아서 알림을 남겨야 한다 (취소만 제외)');
  assert.ok(cond.includes("github.event_name == 'pull_request'"));
  assert.ok(cond.includes("startsWith(github.head_ref, 'blog/verified/')"));
  assert.ok(cond.includes('github.event.pull_request.head.repo.full_name == github.repository'), '포크 PR 배제');
});

test('auto-merge-blog 는 필요한 권한만 잡 단위로 받는다', () => {
  assert.deepEqual(merge.permissions, {
    contents: 'write',
    'pull-requests': 'write',
    actions: 'write',
    issues: 'write',
  });
  // build-and-sync 는 여전히 읽기 권한(+이슈)만 쓴다
  assert.equal(job.permissions, undefined);
  assert.equal(wf.permissions.contents, 'read');
});

test('빌드가 성공하지 않았으면 첫 스텝에서 멈춘다', () => {
  const first = merge.steps[0];
  assert.equal(first.env.BUILD_RESULT, '${{ needs.build-and-sync.result }}');
  assert.ok(first.run.includes('!= "success"'));
  assert.ok(first.run.includes('exit 1'));
});

test('게이트 스크립트는 PR 이 아니라 base 커밋에서 가져온다', () => {
  const co = merge.steps.find((s) => String(s.uses ?? '').startsWith('actions/checkout'));
  assert.equal(co.with.ref, '${{ github.event.pull_request.base.sha }}');
  assert.equal(co.with['persist-credentials'], false);
});

test('게이트는 hold 라벨을 먼저 보고, PR 파일 목록을 blog-pr-gate 로 검사한다', () => {
  const gate = merge.steps.find((s) => s.id === 'gate');
  const run = gate.run;
  assert.ok(run.indexOf('hold') < run.indexOf('blog-pr-gate.mjs'), 'hold 확인이 먼저다');
  assert.ok(run.includes('gh api --paginate'), '파일이 많아도 전부 받아야 한다');
  assert.ok(run.includes('node scripts/blog-pr-gate.mjs files.tsv'));
  assert.ok(run.includes('merge=true') && run.includes('merge=false'));
});

test('머지는 빌드한 커밋으로 고정하고, 머지 뒤 main 배포를 직접 호출한다', () => {
  const m = merge.steps.find((s) => (s.run ?? '').includes('gh pr merge'));
  const d = merge.steps.find((s) => (s.run ?? '').includes('gh workflow run'));
  assert.equal(m.if, "steps.gate.outputs.merge == 'true'");
  assert.equal(d.if, "steps.gate.outputs.merge == 'true'");
  assert.ok(m.run.includes('--match-head-commit "$HEAD_SHA"'));
  assert.equal(merge.env.HEAD_SHA, '${{ github.event.pull_request.head.sha }}');
  assert.ok(merge.steps.indexOf(m) < merge.steps.indexOf(d), '머지 다음에 배포');
  assert.ok(d.run.includes('deploy-www.yml') && d.run.includes('--ref main'));
});

test('auto-merge-blog 가 멈추면 deploy-failure 이슈로 알린다', () => {
  const notify = merge.steps.find((s) => String(s.if ?? '') === 'failure()');
  assert.ok(notify, '실패 알림 스텝이 있어야 한다');
  assert.equal(merge.env.GH_TOKEN, '${{ github.token }}');
  assert.ok(notify.run.includes('gh label create deploy-failure'));
  assert.ok(notify.run.includes('gh issue create'));
  assert.ok(notify.run.includes('gh issue comment'));
});

test('머지 명령이 실패를 보고해도 이미 머지됐으면 성공으로 본다', () => {
  // gh pr merge 가 머지 뒤 응답 수신 중 EOF 로 실패한 사례(2026-12-01 www #266)
  const steps = [
    job.steps.find((s) => (s.run ?? '').includes('gh pr merge')),
    merge.steps.find((s) => (s.run ?? '').includes('gh pr merge')),
  ];
  for (const s of steps) {
    assert.ok(s.run.includes('if ! gh pr merge'), `${s.name}: 실패를 바로 끝내지 않아야 한다`);
    assert.ok(s.run.includes('--json state,headRefOid'), `${s.name}: 상태를 다시 읽어야 한다`);
    assert.ok(s.run.includes('"MERGED $HEAD_SHA"'), `${s.name}: 같은 커밋으로 머지됐는지 확인해야 한다`);
    assert.ok(s.run.includes('exit 1'), `${s.name}: 정말 실패면 실패해야 한다`);
  }
});
