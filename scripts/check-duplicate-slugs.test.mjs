// check-duplicate-slugs.mjs 단위·통합 테스트.
// 2026-11 같은 slug 재발행(tray 아이콘 글 3번, iCloud→pCloud 글 2번) 재발 방지를 고정한다.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import { slugOf, findDuplicates } from './check-duplicate-slugs.mjs';

const cli = fileURLToPath(new URL('./check-duplicate-slugs.mjs', import.meta.url));

// ---------- slugOf ----------

test('frontmatter slug 를 그대로 쓴다', () => {
  const text = '---\nslug: fix-x-rcloneview\ntitle: "X"\n---\n\nbody\n';
  assert.equal(slugOf('2026-11-23-anything.md', text), 'fix-x-rcloneview');
});

test('따옴표와 앞의 / 는 벗긴다', () => {
  assert.equal(slugOf('a.md', '---\nslug: "/fix-x"\n---\n'), 'fix-x');
  assert.equal(slugOf('a.md', "---\nslug: 'fix-y'\n---\n"), 'fix-y');
});

test('slug 가 없으면 파일명에서 날짜와 확장자를 뗀다', () => {
  assert.equal(slugOf('2026-11-23-fix-x-rcloneview.md', '---\ntitle: X\n---\n'), 'fix-x-rcloneview');
  assert.equal(slugOf('2026-11-23-fix-x.mdx', 'no frontmatter'), 'fix-x');
});

test('본문에 나오는 slug: 줄은 무시한다', () => {
  const text = '---\ntitle: X\n---\n\nslug: not-this\n';
  assert.equal(slugOf('2026-01-01-real.md', text), 'real');
});

// ---------- findDuplicates ----------

test('겹치는 slug 만 파일명 순으로 돌려준다', () => {
  const dups = findDuplicates([
    { file: 'blog/2026-11-30-tray.md', slug: 'tray' },
    { file: 'blog/2026-11-23-tray.md', slug: 'tray' },
    { file: 'blog/2026-11-19-icloud.md', slug: 'icloud' },
  ]);
  assert.deepEqual(dups, [
    { slug: 'tray', files: ['blog/2026-11-23-tray.md', 'blog/2026-11-30-tray.md'] },
  ]);
});

test('겹치지 않으면 빈 배열', () => {
  assert.deepEqual(findDuplicates([{ file: 'a', slug: 'a' }, { file: 'b', slug: 'b' }]), []);
});

// ---------- CLI (--root) ----------

function fixture(files) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'slug-dup-'));
  for (const [rel, text] of Object.entries(files)) {
    const p = path.join(root, rel);
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, text);
  }
  return root;
}

const post = (slug) => `---\nslug: ${slug}\ntitle: T\n---\n\nbody\n`;

test('CLI: 중복이 없으면 0 으로 끝난다', () => {
  const root = fixture({
    'blog/2026-11-19-a.md': post('a'),
    'blog/2026-11-20-b.md': post('b'),
    'i18n/ko/docusaurus-plugin-content-blog/2026-11-19-a.md': post('a'),
  });
  const r = spawnSync(process.execPath, [cli, '--root', root], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
});

test('CLI: 원문 중복이면 1 로 끝나고 두 파일을 모두 보여 준다', () => {
  const root = fixture({
    'blog/2026-11-23-tray.md': post('tray'),
    'blog/2026-11-30-tray.md': post('tray'),
  });
  const r = spawnSync(process.execPath, [cli, '--root', root], { encoding: 'utf8' });
  assert.equal(r.status, 1);
  assert.ok(r.stderr.includes('blog/2026-11-23-tray.md'));
  assert.ok(r.stderr.includes('blog/2026-11-30-tray.md'));
});

test('CLI: 로케일 디렉터리 안의 중복도 잡는다', () => {
  const root = fixture({
    'blog/2026-11-23-tray.md': post('tray'),
    'i18n/ja/docusaurus-plugin-content-blog/2026-11-23-tray.md': post('tray'),
    'i18n/ja/docusaurus-plugin-content-blog/2026-11-30-tray.md': post('tray'),
  });
  const r = spawnSync(process.execPath, [cli, '--root', root], { encoding: 'utf8' });
  assert.equal(r.status, 1);
  assert.ok(r.stderr.includes(path.join('i18n', 'ja')));
});

test('CLI: 원문과 번역이 같은 slug 인 것은 중복이 아니다', () => {
  // 디렉터리마다 따로 센다 — 번역본은 원문과 같은 slug 여야 정상이다
  const root = fixture({
    'blog/2026-11-23-tray.md': post('tray'),
    'i18n/de/docusaurus-plugin-content-blog/2026-11-23-tray.md': post('tray'),
  });
  const r = spawnSync(process.execPath, [cli, '--root', root], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
});

test('CLI: 실제 저장소에 중복이 없다', () => {
  const r = spawnSync(process.execPath, [cli], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
});
