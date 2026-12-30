// One canonical English translation per date. The section is a projection,
// never a second translation job or a copy of the Chinese landing page.
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const section = 'content/en/opportunity';
const indexPath = section + '/_index.md';

function datedBody(text, day) {
  const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(text.replace(/\r\n/g, '\n'));
  if (!match || /^draft:\s*true/im.test(match[1])) return '';
  const dates = match[1].match(/^date:.*$/gm) || [];
  if (dates.length !== 1 || /^date:\s*['"]?(\d{4}-\d{2}-\d{2})(?=[T '"\n]|$)/.exec(dates[0])?.[1] !== day) return '';
  return match[2].trim();
}

function alignedBody(day, english, chinese) {
  const body = datedBody(english, day);
  const original = datedBody(chinese, day);
  if (!body || !original || /\p{Script=Han}/u.test(body) || !/[A-Za-z]{3}/.test(body)) return '';
  // Translation must preserve section/list structure and source targets.
  const structure = s => s.split('\n').filter(l => l.trim()).map(l =>
    l.match(/^(#{2,6}|[-*+]|\d+\.)\s/)?.[1] || 'text').join('|');
  const urls = s => s.match(/https?:\/\/(?:[^\s<>()\]]|\([^()\s]*\))+/g) || [];
  const links = urls(original);
  if (!/^## /m.test(body) || structure(body) !== structure(original) ||
      !links.length || JSON.stringify(links) !== JSON.stringify(urls(body))) return '';
  return body;
}

function render(day, body) {
  // Hextra resolves next with the language-scoped Site.GetPage, not as a URL.
  return [
    '---', 'linkTitle: Opportunities', 'title: AI Longevity Opportunities — ' + day,
    'breadcrumbs: false', 'description: Research and industry signals worth investigating.',
    'cascade:', '  type: docs', 'next: /opportunity/' + day.slice(0, 7) + '/' + day + '/',
    '---', '', body, ''
  ].join('\n');
}

function sync(root, staged = false) {
  const git = (...args) => execFileSync('git', args, {cwd: root, encoding: 'utf8'});
  const read = name => {
    const file = path.join(root, name);
    return fs.existsSync(file) && fs.lstatSync(file).isFile() ? fs.readFileSync(file, 'utf8') : '';
  };
  const valid = day => {
    const suffix = '/opportunity/' + day.slice(0, 7) + '/' + day + '.md';
    return alignedBody(day, read('content/en' + suffix), read('content/cn' + suffix));
  };
  const ignored = new Set();
  if (staged) {
    // rsync leaves a Chinese file behind if translation fails. Do not publish
    // that new file, or let --ignore-existing turn it into a permanent gap.
    const added = git('diff', '--cached', '--name-only', '-z', '--diff-filter=A', '--', section);
    for (const name of added.split('\0')) {
      const m = /^content\/en\/opportunity\/(\d{4}-\d{2})\/(\d{4}-\d{2}-\d{2})\.md$/.exec(name);
      if (!m || (m[1] === m[2].slice(0, 7) && valid(m[2]))) continue;
      git('restore', '--staged', '--', name);
      ignored.add(name);
      console.warn('Not publishing unaligned English edition:', name);
    }
  }

  const index = path.join(root, indexPath);
  if (fs.existsSync(index) && !fs.lstatSync(index).isFile()) throw Error('Unexpected opportunity index');
  const current = read(indexPath);
  const previous = /^next:\s*\/(?:en\/)?opportunity\/\d{4}-\d{2}\/(\d{4}-\d{2}-\d{2})\/?/m.exec(current)?.[1];
  const folders = fs.readdirSync(path.dirname(index), {withFileTypes: true})
    .filter(d => d.isDirectory() && /^\d{4}-\d{2}$/.test(d.name)).map(d => d.name).sort().reverse();
  for (const month of folders) {
    const dir = section + '/' + month;
    for (const file of fs.readdirSync(path.join(root, dir)).sort().reverse()) {
      const day = file.slice(0, 10);
      if (!/^\d{4}-\d{2}-\d{2}\.md$/.test(file) || !day.startsWith(month) || ignored.has(dir + '/' + file)) continue;
      if (previous && day < previous) throw Error('Refusing to backdate the English opportunity index');
      const body = valid(day);
      if (!body) continue;
      const next = render(day, body);
      if (next !== current) fs.writeFileSync(index, next, 'utf8');
      return day;
    }
  }
  throw Error('No aligned English opportunity edition');
}

if (require.main === module) console.log('English opportunities:', sync(process.cwd(), process.argv.includes('--staged')));
module.exports = { alignedBody, render, sync };
