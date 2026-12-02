import test from 'node:test';
import assert from 'node:assert/strict';
import remarkSingleTilde from '../src/remark/single-tilde.mjs';

const t = (value) => ({type: 'text', value});
function del(children, offset) {
  return {type: 'delete', children, position: {start: {offset}, end: {offset: offset + 1}}};
}

test('물결표 한 개 범위는 글자로 되돌린다', () => {
  const src = '1~5단계는 콘솔에서, 6~7단계는 앱에서';
  const tree = {type: 'root', children: [{type: 'paragraph', children: [
    t('1'), del([t('5단계는 콘솔에서, 6')], 1), t('7단계는 앱에서')]}]};
  remarkSingleTilde()(tree, {value: src});
  assert.deepEqual(tree.children[0].children.map((n) => n.value).join(''), src);
  assert.ok(!JSON.stringify(tree).includes('"delete"'));
});

test('물결표 두 개 취소선은 그대로 둔다', () => {
  const src = '~~old~~ new';
  const tree = {type: 'root', children: [{type: 'paragraph', children: [del([t('old')], 0), t(' new')]}]};
  remarkSingleTilde()(tree, {value: src});
  assert.equal(tree.children[0].children[0].type, 'delete');
});

test('표 셀 안쪽(중첩)도 처리한다', () => {
  const src = '| 2~4 | 4~8 |';
  const cell = {type: 'tableCell', children: [t('2'), del([t('4 | 4')], 3), t('8')]};
  const tree = {type: 'root', children: [{type: 'table', children: [{type: 'tableRow', children: [cell]}]}]};
  remarkSingleTilde()(tree, {value: src});
  assert.equal(cell.children.map((n) => n.value).join(''), '2~4 | 4~8');
});
