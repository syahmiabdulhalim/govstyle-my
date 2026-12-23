import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const govlint = fileURLToPath(new URL('../skills/govstyle-my/scripts/govlint.mjs', import.meta.url));
const dir = mkdtempSync(path.join(tmpdir(), 'govlint-'));
after(() => rmSync(dir, { recursive: true }));

function lint(name, content) {
  const file = path.join(dir, name);
  if (content !== undefined) writeFileSync(file, content);
  const { status, stdout, stderr } = spawnSync(process.execPath, [govlint, file], { encoding: 'utf8' });
  return { status, stderr, rules: [...stdout.matchAll(/\[([\w-]+)\]/g)].map((match) => match[1]) };
}

test('clean components pass without page metadata', () => {
  const clean = {
    'Field.vue': '<template><label :for="id">Nama</label><input :id="id" @input="v => save(v)"></template>',
    'card.blade.php': '<div>{{ $slot }}</div>',
    'Field.tsx': '<><label htmlFor={id}>Nama</label><input onChange={(e) => save(e)} id={id} /><img onLoad={() => go()} alt="Pelan" /></>',
    'Custom.jsx': '<><Input /><img {...props} /></>'
  };
  for (const [name, content] of Object.entries(clean)) {
    const result = lint(name, content);
    assert.deepEqual(result.rules, [], name);
    assert.equal(result.status, 0, name);
  }
});

test('full pages still need metadata', () => {
  for (const name of ['page.html', 'layout.blade.php']) {
    assert.deepEqual(lint(name, '<html><body></body></html>').rules, ['html-lang', 'viewport', 'title'], name);
  }
});

test('React files are checked', () => {
  const result = lint('Bad.tsx', `<div style={{ background: 'linear-gradient(red, blue)', transition: 'all 1s' }}>
    <img src="x" /><input /><button onClick={() => go()}><svg /></button></div>`);
  assert.equal(result.status, 1);
  for (const rule of ['no-gradient', 'no-transition-all', 'img-alt', 'input-label', 'icon-button-name']) {
    assert.ok(result.rules.includes(rule), rule);
  }
});

test('missing path gives a clear error', () => {
  const result = lint('missing.html');
  assert.equal(result.status, 2);
  assert.match(result.stderr, /^Cannot read .*no such file or directory\n$/);
});
