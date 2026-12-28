export const prerender = true;
import type { APIRoute } from 'astro';
import { SITE, isIndexable } from '@/lib/site';
import { getAllCanonicalPages } from '@/lib/all-pages';

function escapeXml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = () => {
  const indexable = isIndexable();
  const pages = getAllCanonicalPages().filter(
    (p) =>
      p.publicAllowed &&
      p.sitemapAllowed &&
      p.path !== '/search/' &&
      p.path !== '/sitemap/' &&
      ['pillar', 'research', 'article', 'brand', 'guide', 'topic', 'compare'].includes(p.contentType)
  );

  // Put pillar, research, brand, and articles first, sorted newest modified first
  pages.sort((a, b) => (b.dateModified || '').localeCompare(a.dateModified || ''));

  const items = indexable
    ? pages
        .slice(0, 60)
        .map((p) => {
          const url = `${SITE.url}${p.path}`;
          const pubDate = new Date(`${p.dateModified || p.datePublished || '2026-12-28'}T08:00:00+08:00`).toUTCString();
          return `    <item>
      <title>${escapeXml(p.title)}</title>
      <link>${escapeXml(url)}</link>
      <guid isPermaLink="true">${escapeXml(url)}</guid>
      <description>${escapeXml(p.description)}</description>
      <pubDate>${pubDate}</pubDate>
    </item>`;
        })
        .join('\n')
    : '';

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${SITE.nameZh}（${SITE.nameEn}）`)}</title>
    <link>${SITE.canonicalRoot}</link>
    <description>${escapeXml('机场推荐、稳定性评测、真实付款周期研究与套餐比较平台。')}</description>
    <language>zh-CN</language>
    <lastBuildDate>${new Date('2026-12-28T12:00:00+08:00').toUTCString()}</lastBuildDate>
    <atom:link href="${SITE.url}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
