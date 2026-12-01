#!/usr/bin/env node
// 블로그 글의 slug 가 디렉터리 안에서 겹치지 않는지 검사한다.
//
// 재발 방지 장치 (2026-12): 생성기의 중복 검사(STEP 2)를 빠져나간 글이 같은 slug 로
// 다시 발행됐다. fix-linux-system-tray-icon-missing-rcloneview 가 11-23·11-26·11-30
// 세 번, migrate-icloud-drive-to-pcloud-rcloneview 가 11-19·11-20 두 번. Docusaurus 는
// 같은 경로를 경고만 하고 하나를 덮어써서 빌드가 통과했다. 블로그 PR 이 자동 머지되면
// 사람 눈이 없으므로 여기서 빌드를 중단한다.
//
// slug 는 frontmatter 의 `slug:` 를 쓰고, 없으면 Docusaurus 규칙대로 파일명에서
// 날짜 접두어와 확장자를 뗀 값이다.
//
// prebuild 로 실행된다. 검사 대상: blog/ 원문 + i18n/*/docusaurus-plugin-content-blog/
// 사용: node scripts/check-duplicate-slugs.mjs [--root <저장소 경로>]
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath, pathToFileURL } from 'node:url';

/** 파일명과 본문에서 slug 를 구한다. 앞의 `/` 는 Docusaurus 와 같이 무시한다. */
export function slugOf(filename, text) {
  const fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const m = fm && fm[1].match(/^slug:\s*(.+?)\s*$/m);
  if (m) return m[1].replace(/^(['"])(.*)\1$/, '$2').replace(/^\/+/, '');
  return filename.replace(/^\d{4}-\d{2}-\d{2}-/, '').replace(/\.mdx?$/, '');
}

/** entries: [{ file, slug }] → 겹치는 slug 만 [{ slug, files }] (파일명 순) */
export function findDuplicates(entries) {
  const bySlug = new Map();
  for (const { file, slug } of entries) {
    if (!bySlug.has(slug)) bySlug.set(slug, []);
    bySlug.get(slug).push(file);
  }
  return [...bySlug]
    .filter(([, files]) => files.length > 1)
    .map(([slug, files]) => ({ slug, files: files.sort() }))
    .sort((a, b) => a.slug.localeCompare(b.slug));
}

function blogDirs(root) {
  const dirs = [path.join(root, 'blog')];
  const i18n = path.join(root, 'i18n');
  for (const locale of fs.existsSync(i18n) ? fs.readdirSync(i18n).sort() : []) {
    const d = path.join(i18n, locale, 'docusaurus-plugin-content-blog');
    if (fs.existsSync(d)) dirs.push(d);
  }
  return dirs;
}

function main(argv) {
  const rootIdx = argv.indexOf('--root');
  const root = rootIdx >= 0
    ? path.resolve(argv[rootIdx + 1])
    : path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

  const dups = [];
  let posts = 0;
  const dirs = blogDirs(root);
  for (const dir of dirs) {
    if (!fs.existsSync(dir)) continue;
    const entries = fs.readdirSync(dir)
      .filter((name) => /\.mdx?$/.test(name))
      .map((name) => ({
        file: path.relative(root, path.join(dir, name)),
        slug: slugOf(name, fs.readFileSync(path.join(dir, name), 'utf8')),
      }));
    posts += entries.length;
    dups.push(...findDuplicates(entries));
  }

  if (dups.length === 0) {
    console.log(`✔ 블로그 slug 중복 0건 (${dirs.length}개 디렉터리, ${posts}개 파일)`);
    return 0;
  }

  console.error(`✘ 같은 slug 를 쓰는 글 ${dups.length}건 — 한 주소에 글이 둘 이상이면 하나가 말없이 덮어써진다`);
  for (const { slug, files } of dups) {
    console.error(`  ${slug}`);
    for (const f of files) console.error(`    ${f}`);
  }
  console.error('먼저 발행된 글을 남기고 나중 글을 REMOVE 하거나, 새 글이면 다른 주제로 바꿀 것.');
  return 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exit(main(process.argv.slice(2)));
}
