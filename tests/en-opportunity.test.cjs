'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { execFileSync } = require('node:child_process');
const { alignedBody, render, sync } = require('../scripts/sync-en-opportunity.cjs');
const index = 'content/en/opportunity/_index.md';
const file = (lang, day) => 'content/' + lang + '/opportunity/' + day.slice(0, 7) + '/' + day + '.md';
const read = name => fs.readFileSync(path.join(__dirname, '..', name), 'utf8').replace(/\r\n/g, '\n');

test('the actual landing page is a complete English edition, with a Hugo content reference', () => {
  const text = read(index);
  const [, day] = text.match(/^next: \/opportunity\/\d{4}-\d{2}\/(\d{4}-\d{2}-\d{2})\/$/m) || [];
  assert.ok(day);
  const page = read(file('en', day));
  assert.doesNotMatch(text, /\p{Script=Han}/u);
  assert.equal(text, render(day, page.replace(/^---\n[\s\S]*?\n---\n/, '').trim()));
  assert.match(text, /\n## /);
});

test('both copy passes exclude this landing page, then only the checked index is staged', () => {
  const yaml = read('.github/workflows/build-book-en.yaml');
  assert.match(yaml, /find content\/cn\/ .* ! -path "content\/cn\/opportunity\/_index.md" -print0/);
  assert.match(yaml, /rsync .*--exclude '\/opportunity\/_index.md' content\/cn\/ content\/en\//);
  assert.match(yaml, /git add content\/en\/\s+(?:#[^\n]+\s+)?node scripts\/sync-en-opportunity\.cjs --staged\s+git add -- content\/en\/opportunity\/_index\.md/);
  assert.doesNotMatch(yaml.slice(yaml.indexOf('git add -- content/en/opportunity/')), /git add content\/en\//);
});

const edition = (day, body) => '---\ndate: ' + day + 'T00:00:00+08:00\n---\n' + body;
const first = '2026-12-31', second = '2027-01-01';
const cn = '## 线索\n- [原始页面](<https://example.org/report>)\n### 判断\n留待核实。';
const en = '## Leads\n- ([Original](https://example.org/report)), context\n### Assessment\nCheck the source first.';

test('same-date check rejects copied prose, wrong date, dropped sections and substituted sources', () => {
  const compare = text => alignedBody(first, text, edition(first, cn));
  assert.equal(compare(edition(first, en)), en);
  for (const bad of ['', edition(first, cn), edition(second, en), edition(first, en.split('\n###')[0]),
    edition(first, en.replace('/report', '/other')), edition(first, en.replace('Leads', '中文')),
    edition(first, en).replace('date:', 'draft: true\ndate:')]) {
    assert.equal(compare(bad), '');
  }
});

test('year rollover, failed translation, recovery, idempotence and no backdating in a real Git index', t => {
  const tmp = fs.realpathSync(os.tmpdir());
  const dir = fs.mkdtempSync(path.join(tmp, 'bioai-en-'));
  t.after(() => {
    assert.equal(path.dirname(fs.realpathSync(dir)), tmp);
    assert.ok(path.basename(dir).startsWith('bioai-en-'));
    fs.rmSync(dir, {recursive: true});
  });
  const git = (...args) => execFileSync('git', args, {cwd: dir, encoding: 'utf8'}).trim();
  const put = (name, text) => {
    fs.mkdirSync(path.dirname(path.join(dir, name)), {recursive: true});
    fs.writeFileSync(path.join(dir, name), text);
  };
  const result = () => fs.readFileSync(path.join(dir, index), 'utf8');
  git('init', '-q');
  git('config', 'core.autocrlf', 'false');
  put(file('cn', first), edition(first, cn));
  put(file('en', first), edition(first, en));
  put(index, '---\ntitle: 商机\n---\n'+cn);
  assert.equal(sync(dir), first);
  assert.equal(result(), render(first, en));
  git('add', 'content');
  // A private local tree as HEAD, without hooks, signing or a network remote.
  const tree = git('write-tree');
  const commit = git('-c','user.name=test','-c','user.email=test@example.invalid','commit-tree',tree,'-m','fixture');
  git('update-ref','HEAD',commit);
  put(file('cn', second), edition(second, cn));
  assert.equal(sync(dir), first);
  put(file('en', second), edition(second, cn));
  put('content/en/other.md', 'unrelated');
  git('add', 'content/en/');
  assert.equal(sync(dir, true), first);
  assert.equal(git('diff', '--cached', '--name-only'), 'content/en/other.md');
  assert.equal(result(), render(first, en));
  put(file('en', second), edition(second, en + ' Updated.'));
  git('add', 'content/en/');
  assert.equal(sync(dir, true), second);
  git('add', '--', index);
  const corrected = result();
  assert.equal(corrected, render(second, en + ' Updated.'));
  assert.equal(sync(dir, true), second);
  assert.equal(result(), corrected);
  put(file('en', second), edition(second, cn));
  assert.throws(() => sync(dir), /backdate/);
  assert.equal(result(), corrected);
});
