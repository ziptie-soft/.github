import { apiCatalog } from '#lib/server/api.js';

export const prerender = true;

/**
 * RFC 9727 API catalog. Prerendered as an extensionless file; GitHub Pages
 * can't set its media type, so Cloudflare rewrites Content-Type to
 * application/linkset+json at the edge.
 */
export function GET(): Response {
  return new Response(`${JSON.stringify(apiCatalog(), null, 2)}\n`, {
    headers: {
      'content-type':
        'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"',
    },
  });
}
