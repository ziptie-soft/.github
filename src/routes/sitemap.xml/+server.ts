import { featured } from '#lib/data/projects.js';
import { defaultLocale, locales } from '#lib/i18n/locales.js';
import { projectRest } from '#lib/seo.js';
import { absUrl } from '#lib/urls.js';

export const prerender = true;

/** One <url> per localised page, each listing all language versions (hreflang). */
function entry(rest: string, priority: string, lastmod: string): string {
  const alternates = [
    ...locales.map(
      (l) =>
        `    <xhtml:link rel="alternate" hreflang="${l}" href="${absUrl(l, rest)}"/>`,
    ),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${absUrl(defaultLocale, rest)}"/>`,
  ].join('\n');
  return locales
    .map(
      (l) => `  <url>
    <loc>${absUrl(l, rest)}</loc>
${alternates}
    <lastmod>${lastmod}</lastmod>
    <priority>${priority}</priority>
  </url>`,
    )
    .join('\n');
}

export function GET(): Response {
  const lastmod = new Date().toISOString().slice(0, 10);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[entry('', '1.0', lastmod), ...featured.map((p) => entry(projectRest(p), '0.6', lastmod))].join('\n')}
</urlset>
`;
  return new Response(body, {
    headers: { 'content-type': 'application/xml; charset=utf-8' },
  });
}
