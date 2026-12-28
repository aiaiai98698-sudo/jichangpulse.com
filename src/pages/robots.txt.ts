import type { APIRoute } from 'astro';
import { isIndexable, SITE } from '@/lib/site';

export const prerender = true;

export const GET: APIRoute = () => {
  const indexable = isIndexable();
  const body = indexable
    ? [
        'User-agent: *',
        'Allow: /',
        '',
        `Sitemap: ${SITE.url}/sitemap.xml`,
        '',
      ].join('\n')
    : [
        'User-agent: *',
        'Disallow: /',
        '',
      ].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
