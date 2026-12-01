// blog-pr-gate.mjs 단위·통합 테스트.
// 자동 머지는 이 게이트가 통과시킨 PR 만 사람 눈 없이 main 에 넣는다.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import { checkBlogPrFiles, parseTsv, LOCALES } from './blog-pr-gate.mjs';

const cli = fileURLToPath(new URL('./blog-pr-gate.mjs', import.meta.url));

const added = (filename) => ({ status: 'added', filename });
const fullPost = (name) => [
  added(`blog/${name}`),
  ...LOCALES.map((l) => added(`i18n/${l}/docusaurus-plugin-content-blog/${name}`)),
];

test('하루치 정상 PR(원문 2편 × 9개 언어 = 18파일)은 통과한다', () => {
  const files = [
    ...fullPost('2026-12-01-fix-x-rcloneview.md'),
    ...fullPost('2026-12-01-sync-a-to-b-rcloneview.md'),
  ];
  assert.equal(files.length, 18);
  assert.deepEqual(checkBlogPrFiles(files), { ok: true, reasons: [] });
});

test('기존 파일 수정은 막는다', () => {
  const files = fullPost('2026-12-01-a.md');
  files[0] = { status: 'modified', filename: 'blog/2026-12-01-a.md' };
  const r = checkBlogPrFiles(files);
  assert.equal(r.ok, false);
  assert.match(r.reasons.join('\n'), /새 파일이 아니다 \(modified\)/);
});

test('삭제·이름 변경도 막는다', () => {
  for (const status of ['removed', 'renamed']) {
    const r = checkBlogPrFiles([...fullPost('2026-12-01-a.md'), { status, filename: 'blog/2025-01-01-old.md' }]);
    assert.equal(r.ok, false, status);
  }
});

test('블로그 밖 파일(설정·스크립트·워크플로·이미지)은 막는다', () => {
  for (const f of [
    '.github/workflows/deploy-www.yml',
    'scripts/blog-pr-gate.mjs',
    'package.json',
    'blog/tags.yml',
    'blog/authors.yml',
    'static/images/en/blog/x.png',
    'src/components/RvCta.jsx',
  ]) {
    const r = checkBlogPrFiles([...fullPost('2026-12-01-a.md'), added(f)]);
    assert.equal(r.ok, false, f);
  }
});

test('날짜 접두어가 없거나 mdx 인 글은 막는다', () => {
  assert.equal(checkBlogPrFiles(fullPost('fix-x.md')).ok, false);
  assert.equal(checkBlogPrFiles(fullPost('2026-12-01-a.mdx')).ok, false);
});

test('목록에 없는 로케일은 막는다', () => {
  const r = checkBlogPrFiles([...fullPost('2026-12-01-a.md'), added('i18n/pt/docusaurus-plugin-content-blog/2026-12-01-a.md')]);
  assert.equal(r.ok, false);
});

test('번역이 하나라도 빠지면 막고 빠진 로케일을 알려 준다', () => {
  const files = fullPost('2026-12-01-a.md').filter((f) => !f.filename.startsWith('i18n/de/'));
  const r = checkBlogPrFiles(files);
  assert.equal(r.ok, false);
  assert.match(r.reasons.join('\n'), /번역 누락 2026-12-01-a\.md: de/);
});

test('원문 없는 번역은 막는다', () => {
  const files = [...fullPost('2026-12-01-a.md'), added('i18n/ko/docusaurus-plugin-content-blog/2026-12-01-b.md')];
  const r = checkBlogPrFiles(files);
  assert.equal(r.ok, false);
  assert.match(r.reasons.join('\n'), /원문 없는 번역: 2026-12-01-b\.md/);
});

test('빈 PR 이나 번역만 있는 PR 은 막는다', () => {
  assert.equal(checkBlogPrFiles([]).ok, false);
  assert.equal(checkBlogPrFiles(fullPost('2026-12-01-a.md').slice(1)).ok, false);
});

test('parseTsv 는 gh --jq @tsv 출력을 읽는다', () => {
  assert.deepEqual(parseTsv('added\tblog/a.md\nmodified\tblog/b.md\n'), [
    { status: 'added', filename: 'blog/a.md' },
    { status: 'modified', filename: 'blog/b.md' },
  ]);
  assert.deepEqual(parseTsv(''), []);
});

// ---------- CLI ----------

function runCli(lines) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'blog-gate-'));
  const f = path.join(dir, 'files.tsv');
  fs.writeFileSync(f, lines.map(({ status, filename }) => `${status}\t${filename}`).join('\n') + '\n');
  return spawnSync(process.execPath, [cli, f], { encoding: 'utf8' });
}

test('CLI: 통과하면 0', () => {
  const r = runCli(fullPost('2026-12-01-a.md'));
  assert.equal(r.status, 0, r.stderr);
});

test('CLI: 막히면 1 이고 ::error:: 주석과 사유를 남긴다', () => {
  const r = runCli([...fullPost('2026-12-01-a.md'), added('package.json')]);
  assert.equal(r.status, 1);
  assert.ok(r.stderr.includes('::error::'));
  assert.ok(r.stderr.includes('package.json'));
});

test('CLI: 인자가 없으면 2', () => {
  const r = spawnSync(process.execPath, [cli], { encoding: 'utf8' });
  assert.equal(r.status, 2);
});
