// Sitemap: every page, built from the pages folder. Language versions are listed as they are added.
import type { APIRoute } from 'astro';
const pages = import.meta.glob('./**/*.astro');
export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  const urls = Object.keys(pages)
    .map((p) => p.replace(/^\.\//, '').replace(/(index)?\.astro$/, '').replace(/\/$/, ''))
    .filter((p) => !p.includes('['))
    .map((p) => new URL(base + (p ? p + '/' : ''), site).href);
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
