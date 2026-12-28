import { defineConfig } from 'astro/config';

const buildTarget = process.env.BUILD_TARGET === 'preview' ? 'preview' : 'production';
const outDir = buildTarget === 'preview' ? './dist-preview' : './dist';

export default defineConfig({
  site: 'https://jichangpulse.com',
  output: 'static',
  outDir,
  trailingSlash: 'always',
  compressHTML: true,
  build: {
    format: 'directory',
    assets: '_astro',
  },
  vite: {
    define: {
      __BUILD_TARGET__: JSON.stringify(buildTarget),
    },
  },
});
