// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import fs from 'node:fs';

// Old WordPress URLs that no longer exist (301 on Cloudflare, meta refresh in `astro dev`).
const redirects = {
  '/unauthorized-access-blocked/': '/', // security-plugin page, dropped
  '/home/': '/',
  '/category/quad-cities-electrical-contractor-services/': '/our-services/',
};

/**
 * Writes every entry of `redirects` into dist/_redirects as a real 301 for Cloudflare, after the
 * hand-written rules copied from public/_redirects. Astro's meta-refresh pages stay as a fallback
 * and keep redirects working in `astro dev`.
 */
function cloudflareRedirects() {
  return {
    name: 'cloudflare-redirects',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const file = new URL('_redirects', dir);
        const existing = fs.existsSync(file) ? fs.readFileSync(file, 'utf8').trimEnd() : '';
        const lines = ['', '# Generated at build time from `redirects` in astro.config.mjs'];
        for (const [from, to] of Object.entries(redirects)) {
          lines.push(`${from}  ${to}  301`);
          if (from.endsWith('/')) lines.push(`${from.slice(0, -1)}  ${to}  301`);
        }
        fs.writeFileSync(file, `${existing}\n${lines.join('\n')}\n`);
      },
    },
  };
}

// Pages that stay out of search and the sitemap.
const NOINDEX = ['/thank-you/', '/404'];

export default defineConfig({
  site: 'https://currentelectricqca.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // CSS minification merges `-webkit-backdrop-filter` + `backdrop-filter` and keeps only the last one, so
  // write only the standard property and let Lightning CSS add the prefixes these browsers need (Safari < 18).
  vite: { build: { cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4'] } },
  redirects,
  integrations: [
    mdx(),
    cloudflareRedirects(),
    sitemap({
      filter: (page) => !NOINDEX.some((p) => page.includes(p)),
    }),
  ],
});
