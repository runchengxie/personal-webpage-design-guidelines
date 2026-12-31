/** Pure computation helpers for hand-drawn bilingual chart pages (fictional NAV & margin data). */

/** Per point: cumulative gain vs first value, drawdown vs running peak. Both in percent. */
export function performance(values: number[]): { gain: number; drawdown: number }[] {
  if (values.length === 0 || values.some((v) => !Number.isFinite(v) || v <= 0)) {
    throw new Error("values must be non-empty and positive");
  }
  let peak = values[0];
  return values.map((v) => {
    peak = Math.max(peak, v); // highest value so far
    return {
      gain: (v / values[0] - 1) * 100, // vs first NAV
      drawdown: (v / peak - 1) * 100, // vs peak-to-date, always <= 0
    };
  });
}

/** Histogram counts plus five-number summary (min/max serve as box-plot whiskers). */
export function distribution(values: number[], edges: number[]): {
  counts: number[]; min: number; q1: number; median: number; q3: number; max: number;
} {
  if (values.length === 0 || edges.length < 2) {
    throw new Error("need at least one value and two edges");
  }
  if (!values.every(Number.isFinite) || !edges.every(Number.isFinite)) {
    throw new Error("expected finite values and edges");
  }
  if (edges.some((e, i) => i > 0 && e <= edges[i - 1])) {
    throw new Error("edges must be strictly ascending");
  }
  const s = [...values].sort((a, b) => a - b); // sorted copy; input never mutated
  const min = s[0];
  const max = s[s.length - 1];
  if (min < edges[0] || max > edges[edges.length - 1]) {
    throw new Error("edges do not cover all values");
  }
  const counts: number[] = new Array(edges.length - 1).fill(0);
  for (const v of values) {
    let k = 0;
    // bins are [edge[k], edge[k+1]); the last bin also includes its right edge
    while (k < counts.length - 1 && v >= edges[k + 1]) k++;
    counts[k]++;
  }
  const q = (p: number): number => {
    const pos = (s.length - 1) * p;
    const lo = Math.floor(pos);
    const hi = Math.ceil(pos);
    return s[lo] + (s[hi] - s[lo]) * (pos - lo); // linear interpolation
  };
  return { counts, min, q1: q(0.25), median: q(0.5), q3: q(0.75), max };
}
