#!/usr/bin/env node
// 블로그 PR 자동 머지 게이트 — PR 이 "그날의 새 글과 그 번역"만 더하는지 확인한다.
//
// 자동 머지는 빌드 검사(prebuild 게이트 포함)를 통과한 blog/verified/* PR 에만 돈다.
// 하지만 빌드는 "사이트가 깨지지 않는다"만 보장한다. 자동화가 실수로 기존 글을 고치거나
// 설정·스크립트·워크플로를 건드리면 사람 눈 없이 main 에 들어가게 되므로, 그런 PR 은
// 여기서 막고 사람에게 넘긴다.
//
// 통과 조건 (전부):
//   - 모든 파일이 새로 추가된 것 (수정·삭제·이름 변경 없음)
//   - 경로가 blog/YYYY-MM-DD-<slug>.md 또는
//     i18n/<로케일>/docusaurus-plugin-content-blog/YYYY-MM-DD-<slug>.md
//   - 영어 원문이 하나 이상
//   - 원문마다 8개 로케일 번역이 모두 있고, 번역마다 원문이 있음
//
// 워크플로는 이 파일을 PR 이 아니라 base 커밋에서 실행한다 — PR 이 게이트 자체를
// 고쳐 자기를 통과시키지 못하게 하려는 것이다.
//
// 사용: node scripts/blog-pr-gate.mjs <files.tsv>
//   files.tsv 는 `gh api --paginate repos/{repo}/pulls/{n}/files
//                 --jq '.[] | [.status, .filename] | @tsv'` 의 출력이다.
import fs from 'node:fs';
import process from 'node:process';
import { pathToFileURL } from 'node:url';

export const LOCALES = ['ko', 'ja', 'zh-Hans', 'zh-Hant', 'de', 'es', 'fr', 'id'];

const POST = '(\\d{4}-\\d{2}-\\d{2}-[a-z0-9][a-z0-9-]*\\.md)';
const SOURCE_RE = new RegExp(`^blog/${POST}$`);
const LOCALE_RE = new RegExp(
  `^i18n/(${LOCALES.join('|')})/docusaurus-plugin-content-blog/${POST}$`,
);

/** files: [{ status, filename }] → { ok, reasons: string[] } */
export function checkBlogPrFiles(files) {
  const reasons = [];
  const sources = new Set();
  const translations = new Map(); // 파일명 → Set(로케일)

  if (files.length === 0) reasons.push('변경 파일이 없다');

  for (const { status, filename } of files) {
    if (status !== 'added') {
      reasons.push(`새 파일이 아니다 (${status}): ${filename}`);
      continue;
    }
    const src = filename.match(SOURCE_RE);
    if (src) {
      sources.add(src[1]);
      continue;
    }
    const loc = filename.match(LOCALE_RE);
    if (loc) {
      if (!translations.has(loc[2])) translations.set(loc[2], new Set());
      translations.get(loc[2]).add(loc[1]);
      continue;
    }
    reasons.push(`블로그 글 경로가 아니다: ${filename}`);
  }

  if (files.length > 0 && sources.size === 0) reasons.push('영어 원문(blog/*.md)이 없다');

  for (const name of [...sources].sort()) {
    const have = translations.get(name) ?? new Set();
    const missing = LOCALES.filter((l) => !have.has(l));
    if (missing.length) reasons.push(`번역 누락 ${name}: ${missing.join(', ')}`);
  }
  for (const name of [...translations.keys()].sort()) {
    if (!sources.has(name)) reasons.push(`원문 없는 번역: ${name}`);
  }

  return { ok: reasons.length === 0, reasons };
}

/** `status<TAB>filename` 줄들 → [{ status, filename }] */
export function parseTsv(text) {
  return text
    .split('\n')
    .map((l) => l.replace(/\r$/, ''))
    .filter(Boolean)
    .map((l) => {
      const [status, ...rest] = l.split('\t');
      return { status, filename: rest.join('\t') };
    });
}

function main(argv) {
  if (!argv[0]) {
    console.error('::error::사용법: node scripts/blog-pr-gate.mjs <files.tsv>');
    return 2;
  }
  const files = parseTsv(fs.readFileSync(argv[0], 'utf8'));
  const { ok, reasons } = checkBlogPrFiles(files);
  if (ok) {
    console.log(`✔ 자동 머지 게이트 통과 — 새 블로그 파일 ${files.length}개`);
    return 0;
  }
  console.error(`::error::자동 머지 게이트 불통과 — 사람이 확인한 뒤 직접 머지할 것 (${reasons.length}건)`);
  for (const r of reasons) console.error(`  - ${r}`);
  return 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
