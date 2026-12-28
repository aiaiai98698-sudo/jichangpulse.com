import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { handleHelp, logCommandRun } from './cli-utils.ts';

const SPEC = {
  name: 'search:index',
  description: 'Build physically isolated Pagefind search index for production (dist) or preview (dist-preview)',
  usage: 'npm run search:index [-- --target production|preview]',
  inputs: ['dist/ or dist-preview/ built HTML directory'],
  outputs: ['dist/pagefind/ or dist-preview/pagefind/'],
  dependencies: ['pagefind', 'astro build'],
  exitCodes: { '0': 'Index created', '1': 'Target directory missing or Pagefind failed' },
};

if (handleHelp(SPEC)) process.exit(0);
const t0 = Date.now();

const argv = process.argv.slice(2);
const idx = argv.indexOf('--target');
const target = idx !== -1 && argv[idx + 1] === 'preview' ? 'preview' : 'production';
const siteDir = path.resolve(target === 'preview' ? 'dist-preview' : 'dist');

if (!fs.existsSync(siteDir)) {
  console.error(`ERROR: ${path.basename(siteDir)} does not exist. Build first.`);
  process.exit(1);
}

const pagefindBin = path.resolve('node_modules', '.bin', 'pagefind');
execFileSync(pagefindBin, ['--site', siteDir, '--force-language', 'zh-cn'], {
  stdio: 'inherit',
});

console.log(`search:index PASS (${target} -> ${path.basename(siteDir)}/pagefind)`);
logCommandRun({
  command: `search:index:${target}`,
  exitCode: 0,
  status: 'PASS',
  summary: `Built isolated Pagefind index in ${path.basename(siteDir)}/pagefind`,
  durationMs: Date.now() - t0,
});
