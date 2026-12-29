// @ts-check
import { defineConfig } from 'astro/config';

// SITE and BASE come from the deploy (GitHub Pages sets them; see .github/workflows/deploy.yml).
// Locally they default to http://localhost:4321 and "/".
export default defineConfig({
  site: process.env.SITE || 'http://localhost:4321',
  base: process.env.BASE || '/',
  trailingSlash: 'ignore',
  // Resized photos are kept here between builds (GitHub caches the folder), so only new or changed photos are processed.
  cacheDir: './.cache/astro',
  i18n: {
    // English first. Croatian, Serbian and Slovenian follow, each written for its market.
    locales: ['en', 'hr', 'sr', 'sl'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
});
