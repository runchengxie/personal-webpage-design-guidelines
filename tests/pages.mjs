import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import test from 'node:test';
import { join } from 'node:path';

const base = '/personal-webpage-design-guidelines/';
const pages = ['front','feature','person','note'];
for (const zh of [false,true]) {
  test('Guide, anchors and assets in '+(zh?'Chinese':'English'), () => {
    const home = readFileSync(zh?'dist/zh/index.html':'dist/index.html','utf8');
    assert.ok(home.includes(zh?'lang="zh-CN"':'lang="en"'));
    for(const [,url] of home.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if(url.startsWith('https://')) continue;
      if(url.startsWith('#')) {
        assert.ok(home.includes('id="'+url.slice(1)+'"'),url);
      } else {
        assert.ok(url.startsWith(base),url);
        assert.ok(existsSync(join('dist',url.slice(base.length))),url);
      }
    }
    for(const page of pages) {
      assert.ok(home.includes(base+'templates/'+page+(zh?'.zh':'')+'.html'));
      assert.ok(home.includes(base+'downloads/'+page+'.zip'));
    }
  });
}
for (const slug of [...pages,'all']) {
  test('Self-contained archive for '+slug, () => {
    const zip = 'dist/downloads/'+slug+'.zip';
    execFileSync('unzip',['-t',zip]);
    const members = execFileSync('unzip',['-Z1',zip],{encoding:'utf8'}).trim().split('\n');
    for(const page of slug==='all'?pages:[slug]) {
      assert.ok(members.includes(page+'.html') && members.includes(page+'.zh.html'));
    }
    for(const file of members.filter(f=>f.endsWith('.html'))) {
      const html=execFileSync('unzip',['-p',zip,file],{encoding:'utf8'});
      assert.equal(html,readFileSync('dist/templates/'+file,'utf8'));
      for(const [,link] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
        if(!link.startsWith('mailto:')) assert.ok(members.includes(link),link);
      }
    }
  });
}

test('the guide and offline charts keep the fictional seat counts on a 40-seat scale', () => {
  for (const zh of [false,true]) {
    const guide = readFileSync(zh?'dist/zh/index.html':'dist/index.html','utf8');
    const example = readFileSync(zh?'dist/templates/front.zh.html':'dist/templates/front.html','utf8');
    for (const count of [28,34]) {
      const percent = count / 40 * 100;
      for (const axis of ['width','height']) {
        assert.ok(guide.includes(axis+':'+percent+'%'));
      }
      assert.ok(example.includes('width:'+percent+'%'));
      assert.ok(example.includes(count+' / 40 · '+percent+'%'));
    }
  }
});
