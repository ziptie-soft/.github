import { SITE_URL } from '#lib/data/site.js';

export const prerender = true;

export function GET(): Response {
  const body = [
    'User-agent: *',
    'Content-Signal: ai-train=yes, search=yes, ai-input=yes',
    'Allow: /',
    '',
    `Sitemap: ${SITE_URL}sitemap.xml`,
    '',
  ].join('\n');
  return new Response(body, {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
}
