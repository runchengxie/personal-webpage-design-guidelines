import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const source = readFileSync('example/theme.js', 'utf8');
const key = 'editorial-guide.theme';

function mount(lang, saved, blocked = false) {
  const data = new Map([[key, saved]]);
  const events = {};
  const dataset = {};
  const button = {
    hidden: true,
    setAttribute(k, v) { this[k] = v; },
    addEventListener(k, fn) { events[k] = fn; },
  };
  const mq = { matches: true, addEventListener: button.addEventListener };
  runInNewContext(source, {
    document: { documentElement: { lang, dataset }, getElementById: () => button },
    matchMedia: () => mq, addEventListener: button.addEventListener,
    get localStorage() {
      if (blocked) throw Error('disabled');
      return { getItem: k => data.get(k) ?? null, setItem: (k, v) => data.set(k, v), removeItem: k => data.delete(k) };
    },
  });
  return { events, mq, dataset, button, data };
}

test('honor saved overrides, return to live system mode, sync other tabs', () => {
  const { events, mq, dataset, button, data } = mount('zh-CN', 'light');
  assert.equal(button.textContent, '浅色');
  assert.equal(dataset.theme, 'light');
  events.click();
  mq.matches = false;
  events.change();
  assert.equal(dataset.theme, 'dark');
  assert.equal(data.get(key), 'dark');
  events.click();
  assert.equal(data.has(key), false);
  assert.equal(dataset.theme, 'light');
  mq.matches = true;
  events.change();
  assert.equal(dataset.theme, 'dark');
  assert.equal(button.textContent, '跟随系统');
  data.set(key, 'light');
  events.storage({key});
  assert.equal(dataset.theme, 'light');
});

test('blocked storage still allows the full cycle', () => {
  const { events, button } = mount('en', null, true);
  for (const label of ['System', 'Light', 'Dark', 'System']) {
    assert.equal(button.textContent, label);
    assert.ok(button['aria-label'].includes(label));
    events.click();
  }
});

test('all six ZIPs deliver the same theme script as the guide', () => {
  assert.equal(readFileSync('dist/templates/theme.js', 'utf8'), source);
  for (const slug of ['all', 'feature', 'front', 'person', 'note', 'charts']) {
    const zip = `dist/downloads/${slug}.zip`;
    assert.equal(execFileSync('unzip', ['-p', zip, 'theme.js'], {encoding: 'utf8'}), source);
  }
});
