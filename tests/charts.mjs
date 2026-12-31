import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import test from 'node:test'
import { performance, distribution } from '../src/statistics.ts'
import { path, stats, total, peers } from '../src/figures.ts'

test('returns use the start, drawdowns use each running high', () => {
  assert.equal(path[7].gain.toFixed(2), '-4.00')
  assert.equal(path[7].drawdown.toFixed(2), '-20.00')
  assert.equal(path.at(-1).gain.toFixed(2), '15.00')
  assert.deepEqual(performance([5, 4, 10]).at(-1), {gain:100,drawdown:0})
  for (const invalid of [[], [0], [Infinity], [5, -1]]) assert.throws(()=>performance(invalid))
})

test('bins share boundaries, quartiles interpolate, company L matches annual accounts', () => {
  assert.deepEqual(stats,{counts:[1,2,4,3,2],min:3,q1:8.5,median:11,q3:13,max:19})
  assert.deepEqual(distribution([0,1,2],[0,1,2]).counts,[1,2])
  assert.throws(()=>distribution([0,2],[0,1]))
  assert.throws(()=>distribution([NaN],[0,1]))
  assert.throws(()=>distribution([1],[0,1,1]))
  assert.equal(total.sales,peers.at(-1).sales)
  assert.equal(total.profit/total.sales*100,peers.at(-1).margin)
})

for(const lang of ['', 'zh/']) test('linked gallery with a self-contained offline edition '+(lang||'en'),()=>{
  const html = readFileSync('dist/'+lang+'charts/index.html','utf8')
  assert.ok(readFileSync('dist/'+lang+'index.html','utf8').includes('/'+lang+'charts/'))
  assert.equal(html.match(/<svg /g).length,7)
  assert.equal(html.match(/<table>/g).length,8)
  assert.doesNotMatch(html,/NaN|Infinity|undefined/)
  for(const [,id] of html.matchAll(/(?:href="#|url\(#)([\w-]+)/g)) assert.ok(html.includes('id="'+id+'"'),id)
  const zip='dist/downloads/charts.zip'
  const files=execFileSync('unzip',['-Z1',zip],{encoding:'utf8'}).trim().split('\n')
  const offline=execFileSync('unzip',['-p',zip,lang?'zh.html':'index.html'],{encoding:'utf8'})
  for(const [,link] of offline.matchAll(/(?:src|href)="([^"#]+)"/g)) assert.ok(files.includes(link),link)
  assert.ok(files.includes('src/figures.ts'))
  assert.equal(offline.match(/<svg /g).length,7)
})
