// GFM 은 `~한 개~` 도 취소선으로 만든다. 한국어·일본어 글은 범위를 "2~4개", "1~5단계" 처럼
// 물결표로 쓰므로 한 줄에 범위가 두 번 나오면 그 사이가 통째로 취소선이 된다(2026-12 발견).
// 이 플러그인은 원문이 `~~` 가 아닌 취소선(delete) 노드를 풀어 물결표를 글자 그대로 되돌린다.
// 의도한 취소선은 `~~두 개~~` 로 쓰면 그대로 남는다.

function unwrap(node, file) {
  if (!node || !Array.isArray(node.children)) return;
  const src = String(file && file.value != null ? file.value : '');
  for (let i = 0; i < node.children.length; i++) {
    const child = node.children[i];
    unwrap(child, file);
    if (child.type !== 'delete') continue;
    const start = child.position && child.position.start && child.position.start.offset;
    if (start == null || src.slice(start, start + 2) === '~~') continue;
    const repl = [{type: 'text', value: '~'}, ...child.children, {type: 'text', value: '~'}];
    node.children.splice(i, 1, ...repl);
    i += repl.length - 1;
  }
}

export default function remarkSingleTilde() {
  return (tree, file) => unwrap(tree, file);
}
