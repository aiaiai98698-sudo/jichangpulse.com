export interface SuccessRateResult {
  success: number;
  failed: number;
  notRun: number;
  effectiveDenominator: number;
  ratePercent: number | null;
  status: 'COMPUTED' | 'UNKNOWN';
}

/**
 * Success rate = success / (success + failed).
 * Failed samples are included in denominator; NOT_RUN samples are excluded.
 * When denominator === 0, returns UNKNOWN (ratePercent: null).
 */
export function computeSuccessRate(
  success: number,
  failed: number,
  notRun: number
): SuccessRateResult {
  if (success < 0 || failed < 0 || notRun < 0) {
    throw new Error('Sample counts cannot be negative');
  }
  const denom = success + failed;
  if (denom === 0) {
    return {
      success,
      failed,
      notRun,
      effectiveDenominator: 0,
      ratePercent: null,
      status: 'UNKNOWN',
    };
  }
  const rate = Math.round((success / denom) * 10000) / 100;
  return {
    success,
    failed,
    notRun,
    effectiveDenominator: denom,
    ratePercent: rate,
    status: 'COMPUTED',
  };
}

export interface SerpResultRecord {
  queryId: string;
  canonicalUrl: string;
  hostname: string;
  market: string;
  device: 'desktop' | 'mobile';
  organicRank: number | null;
}

export interface SerpHostHitSummary {
  queryId: string;
  hostQueryHits: Record<string, number>;
  preservedUrlRecords: SerpResultRecord[];
}

/**
 * Same query + same host with multiple URLs counts as 1 query hit per host,
 * while preserving every independent URL record.
 */
export function computeSerpHostHits(records: SerpResultRecord[]): SerpHostHitSummary[] {
  const byQuery = new Map<string, SerpResultRecord[]>();
  for (const r of records) {
    const arr = byQuery.get(r.queryId) ?? [];
    arr.push(r);
    byQuery.set(r.queryId, arr);
  }
  const summaries: SerpHostHitSummary[] = [];
  for (const [queryId, list] of byQuery.entries()) {
    const hostSet = new Set<string>();
    const hostQueryHits: Record<string, number> = {};
    for (const r of list) {
      hostSet.add(r.hostname.toLowerCase());
    }
    for (const h of hostSet) {
      hostQueryHits[h] = 1;
    }
    summaries.push({
      queryId,
      hostQueryHits,
      preservedUrlRecords: list,
    });
  }
  return summaries;
}

export interface TopKDiffResult {
  comparable: boolean;
  reason?: string;
  sharedUniqueUrls: number;
  churnPercent: number | null;
  exitedUrls: string[];
  enteredUrls: string[];
}

/**
 * Complete Top-K (e.g. Top-10) exit & churn comparison.
 * Refuses complete Top-K exit judgment if either period has fewer than K visible results.
 */
export function compareTopKSnapshots(
  prevUrls: string[],
  currUrls: string[],
  k = 10,
  prevVisibleCount = prevUrls.length,
  currVisibleCount = currUrls.length
): TopKDiffResult {
  if (prevVisibleCount < k || currVisibleCount < k) {
    return {
      comparable: false,
      reason: `INCOMPLETE_TOPK: requires ${k} visible results in both periods (got prev=${prevVisibleCount}, curr=${currVisibleCount})`,
      sharedUniqueUrls: 0,
      churnPercent: null,
      exitedUrls: [],
      enteredUrls: [],
    };
  }
  const prevSet = new Set(prevUrls.slice(0, k));
  const currSet = new Set(currUrls.slice(0, k));
  const shared = [...prevSet].filter((u) => currSet.has(u));
  const exitedUrls = [...prevSet].filter((u) => !currSet.has(u));
  const enteredUrls = [...currSet].filter((u) => !prevSet.has(u));
  const churnPercent = Math.round(((k - shared.length) / k) * 10000) / 100;
  return {
    comparable: true,
    sharedUniqueUrls: shared.length,
    churnPercent,
    exitedUrls,
    enteredUrls,
  };
}

export interface RankDeltaResult {
  comparable: boolean;
  delta: number | null;
  status: 'IMPROVED' | 'DECLINED' | 'UNCHANGED' | 'NOT_COMPARABLE' | 'MISSING_SAMPLE';
  reason?: string;
}

/**
 * Rank delta for the same URL. Positive delta means improvement (e.g. 12 -> 5 => +7).
 * Changing market or device forbids direct rank comparison.
 * Missing sample is NEVER treated as drop or exit.
 */
export function computeRankDelta(
  prev: { url: string; market: string; device: string; rank: number | null } | null,
  curr: { url: string; market: string; device: string; rank: number | null } | null
): RankDeltaResult {
  if (!prev || !curr || prev.rank === null || curr.rank === null) {
    return {
      comparable: false,
      delta: null,
      status: 'MISSING_SAMPLE',
      reason: 'Missing sample in at least one period; never inferred as rank drop or exit',
    };
  }
  if (prev.url !== curr.url) {
    return {
      comparable: false,
      delta: null,
      status: 'NOT_COMPARABLE',
      reason: 'Different URLs cannot compute direct rank delta',
    };
  }
  if (prev.market !== curr.market || prev.device !== curr.device) {
    return {
      comparable: false,
      delta: null,
      status: 'NOT_COMPARABLE',
      reason: `Market/device mismatch (${prev.market}/${prev.device} vs ${curr.market}/${curr.device})`,
    };
  }
  const delta = prev.rank - curr.rank;
  return {
    comparable: true,
    delta,
    status: delta > 0 ? 'IMPROVED' : delta < 0 ? 'DECLINED' : 'UNCHANGED',
  };
}

export interface DistributionStats {
  n: number;
  median: number | null;
  p90: number | null;
  p95: number | null;
  algorithm: 'linear-interpolation-r7';
}

export function computeDistribution(values: number[]): DistributionStats {
  const valid = values.filter((v) => Number.isFinite(v)).sort((a, b) => a - b);
  const n = valid.length;
  if (n === 0) {
    return { n: 0, median: null, p90: null, p95: null, algorithm: 'linear-interpolation-r7' };
  }
  const quantile = (q: number): number => {
    const pos = (n - 1) * q;
    const base = Math.floor(pos);
    const rest = pos - base;
    const val =
      valid[base + 1] !== undefined
        ? valid[base] + rest * (valid[base + 1] - valid[base])
        : valid[base];
    return Math.round(val * 100) / 100;
  };
  return {
    n,
    median: quantile(0.5),
    p90: quantile(0.9),
    p95: quantile(0.95),
    algorithm: 'linear-interpolation-r7',
  };
}
