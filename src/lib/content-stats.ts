export interface HtmlBodyCountResult {
  totalHanChars: number;
  dedupedHanChars: number;
  paragraphCount: number;
  dedupedParagraphCount: number;
  duplicateParagraphs: number;
  unparsedBoldCount: number;
  duplicateH2Headings: string[];
}

const HAN_REGEX = /\p{Script=Han}/gu;

export function countHanChars(text: string): number {
  const matches = text.match(HAN_REGEX);
  return matches ? matches.length : 0;
}

function stripExcludedBlocks(html: string): string {
  let s = html;
  // Isolate ALL <article data-main-content> blocks (some pages split around a wide table-wrap) or <main>
  const articleMatches = [...s.matchAll(/<article[^>]*data-main-content[^>]*>([\s\S]*?)<\/article>/gi)];
  if (articleMatches.length > 0) {
    s = articleMatches.map((m) => m[1]).join('\n');
  } else {
    const mainMatch = s.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
    if (mainMatch) s = mainMatch[1];
  }

  // Strip non-body / excluded elements
  const stripTags = [
    'script',
    'style',
    'noscript',
    'svg',
    'nav',
    'header',
    'footer',
    'aside',
    'table',
    'pre',
    'code',
    'form',
    'button',
  ];
  for (const tag of stripTags) {
    const re = new RegExp(`<${tag}\\b[^>]*>[\\s\\S]*?<\\/${tag}>`, 'gi');
    s = s.replace(re, ' ');
  }

  // Strip blocks explicitly marked as excluded from wordcount (TOC, promo, ads, hidden, templates)
  s = s.replace(/<([a-z0-9-]+)\b[^>]*data-exclude-wordcount[^>]*>[\s\S]*?<\/\1>/gi, ' ');
  s = s.replace(/<([a-z0-9-]+)\b[^>]*\bhidden\b[^>]*>[\s\S]*?<\/\1>/gi, ' ');
  return s;
}

function decodeEntities(text: string): string {
  return text
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'");
}

export function analyzeHtmlBody(html: string): HtmlBodyCountResult {
  // Check duplicate H2 across full main content
  const mainSlice =
    html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? html;
  const h2Matches = [...mainSlice.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)].map((m) =>
    decodeEntities(m[1].replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim()
  );
  const h2Seen = new Map<string, number>();
  for (const h of h2Matches) {
    h2Seen.set(h, (h2Seen.get(h) ?? 0) + 1);
  }
  const duplicateH2Headings = [...h2Seen.entries()]
    .filter(([, count]) => count > 1)
    .map(([heading]) => heading);

  const cleaned = stripExcludedBlocks(html);

  // Extract visible prose blocks (<p>, <li>, <blockquote>, <h2>-<h4>, <dd>)
  const blockMatches = [
    ...cleaned.matchAll(/<(p|li|blockquote|h2|h3|h4|dd)\b[^>]*>([\s\S]*?)<\/\1>/gi),
  ];

  const blocks = blockMatches
    .map((m) => decodeEntities(m[2].replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim())
    .filter((t) => t.length > 0);

  let totalHanChars = 0;
  let dedupedHanChars = 0;
  let duplicateParagraphs = 0;
  let unparsedBoldCount = 0;
  const seenBlocks = new Set<string>();

  for (const block of blocks) {
    const han = countHanChars(block);
    totalHanChars += han;
    const boldMatches = block.match(/\*\*/g);
    if (boldMatches) unparsedBoldCount += boldMatches.length;

    const fingerprint = block.replace(/[\s\p{P}]/gu, '');
    if (fingerprint.length > 0 && seenBlocks.has(fingerprint)) {
      duplicateParagraphs += 1;
      continue;
    }
    if (fingerprint.length > 0) {
      seenBlocks.add(fingerprint);
    }
    dedupedHanChars += han;
  }

  return {
    totalHanChars,
    dedupedHanChars,
    paragraphCount: blocks.length,
    dedupedParagraphCount: seenBlocks.size,
    duplicateParagraphs,
    unparsedBoldCount,
    duplicateH2Headings,
  };
}
