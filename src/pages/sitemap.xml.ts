import type { APIRoute } from 'astro';
import { getAllCanonicalPages } from '@/lib/all-pages';

export const prerender = true;

export const GET: APIRoute = () => {
  const urls = getAllCanonicalPages()
    .filter((p) => p.sitemapAllowed && p.publicAllowed)
    .map(
      (p) =>
        `  <url>\n    <loc>${p.canonicalURL}</loc>\n    <lastmod>${p.dateModified}</lastmod>\n  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
