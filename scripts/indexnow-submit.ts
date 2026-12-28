import fs from 'node:fs';
import path from 'node:path';

/**
 * IndexNow submission helper — ALWAYS defaults to --dry-run unless BOTH
 * `--submit` is passed AND `INDEXNOW_KEY` is provided AND `INDEXABLE !== 'false'`.
 */
const args = process.argv.slice(2);
const wantSubmit = args.includes('--submit');
const isDryRun = !wantSubmit || args.includes('--dry-run');
const indexable = process.env.INDEXABLE !== 'false';
const key = (process.env.INDEXNOW_KEY || '').trim();
const host = 'jichangpulse.com';
const sitemapPath = path.resolve('dist/sitemap.xml');

if (!indexable) {
  console.log('indexnow: SKIP — INDEXABLE=false, refusing to submit.');
  process.exit(0);
}

if (!fs.existsSync(sitemapPath)) {
  console.error('indexnow: ERROR — dist/sitemap.xml missing. Run npm run build:production first.');
  process.exit(1);
}

const xml = fs.readFileSync(sitemapPath, 'utf-8');
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
const uniqueUrls = [...new Set(urlList)];

const payload = {
  host,
  key: key ? `${key.slice(0, 4)}...redacted` : '(unset — set INDEXNOW_KEY to submit)',
  keyLocation: key ? `https://${host}/${key}.txt` : `https://${host}/<INDEXNOW_KEY>.txt`,
  urlList: uniqueUrls,
};

if (isDryRun) {
  console.log(
    JSON.stringify(
      {
        mode: 'DRY_RUN',
        host: payload.host,
        keyConfigured: Boolean(key),
        urlCount: uniqueUrls.length,
        sampleUrls: uniqueUrls.slice(0, 8),
        note: 'No external HTTP requests sent. Pass --submit with INDEXNOW_KEY set after public launch.',
      },
      null,
      2
    )
  );
  process.exit(0);
}

if (!key) {
  console.error('indexnow: ERROR — --submit requires INDEXNOW_KEY environment variable.');
  process.exit(1);
}

const body = JSON.stringify({
  host,
  key,
  keyLocation: `https://${host}/${key}.txt`,
  urlList: uniqueUrls,
});

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body,
});
console.log(`indexnow: HTTP ${res.status} — submitted ${uniqueUrls.length} URLs.`);
if (!res.ok) process.exit(1);
