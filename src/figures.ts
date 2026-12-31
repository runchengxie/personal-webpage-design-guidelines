import { performance, distribution } from './statistics.ts'

// Fictional observations. Money is in millions of CNY.
export const index = [100, 104, 102, 110, 116, 120, 108, 96, 102, 108, 114, 112, 115]
export const path = performance(index)
export const quarters = [
  { sales: 18, profit: 1.8 }, { sales: 22, profit: 2.2 },
  { sales: 26, profit: 3.9 }, { sales: 34, profit: 5.1 }
]
export const total = quarters.reduce((sum, q) => ({
  sales: sum.sales + q.sales, profit: sum.profit + q.profit
}), {sales: 0, profit: 0})
export const peers = [
  [22, 3], [26, 9], [34, 6], [41, 13], [48, 11], [53, 7],
  [61, 16], [66, 9], [72, 12], [83, 19], [89, 11], [100, 13]
].map(([sales, margin], i) => ({id: String.fromCharCode(65+i), sales, margin}))
export const edges = [0, 4, 8, 12, 16, 20]
export const stats = distribution(peers.map(p => p.margin), edges)
export const fmt = (n:number) => String(Number(n.toFixed(2))).replace('-', '−')
export const pct = (n:number) => fmt(n)+'%'
