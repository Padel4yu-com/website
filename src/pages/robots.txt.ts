// robots.txt: open to search, points to the sitemap. The preview still carries noindex on every page until launch.
import type { APIRoute } from 'astro';
export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL(base + 'sitemap.xml', site).href}\n`, { headers: { 'Content-Type': 'text/plain' } });
};
