/**
 * Edge behaviour GitHub Pages can't provide, as Cloudflare Transform Rules on
 * the ziptie.software zone (all available on the Free plan):
 *
 * Request phase (URL Rewrite Rules):
 * - Markdown content negotiation: a page request (`…/`) with
 *   `Accept: text/markdown` is rewritten to its prerendered `…/index.md` twin.
 *
 * Response phase (Response Header Transform Rules):
 * - `Link` headers (RFC 8288, RFC 9727 §3) on every page, pointing agents to
 *   the API catalog, OpenAPI description, llms.txt and sitemap; `Vary: Accept`
 *   because the same URL can return HTML or Markdown.
 * - `Content-Type: text/markdown` for the Markdown twins.
 * - `Content-Type: application/linkset+json` for /.well-known/api-catalog.
 *
 * Each run replaces all rules in both phases, so this file is the single
 * source of truth for them.
 *
 * Usage (token needs Zone > Transform Rules > Edit and Zone > Zone > Read):
 *   CLOUDFLARE_API_TOKEN=… node scripts/cloudflare-headers.ts [--dry-run]
 */

const ZONE = 'ziptie.software';
const API = 'https://api.cloudflare.com/client/v4';

const link = [
  '</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"',
  '</openapi.json>; rel="service-desc"; type="application/vnd.oai.openapi+json;version=3.1"',
  '</llms.txt>; rel="service-doc"; type="text/plain"',
  '</llms-full.txt>; rel="describedby"; type="text/plain"',
  '</sitemap.xml>; rel="describedby"; type="application/xml"',
].join(', ');

const wantsMarkdown =
  'any(http.request.headers["accept"][*] contains "text/markdown")';
// Every page URL ends with a slash (trailingSlash: 'always').
const isPage = 'ends_with(raw.http.request.uri.path, "/")';
const isMarkdownTwin = 'ends_with(http.request.uri.path, "/index.md")';

const phases = {
  http_request_transform: [
    {
      ref: 'markdown_negotiation',
      description:
        'Serve the Markdown twin of a page for Accept: text/markdown',
      expression: `${wantsMarkdown} and ${isPage}`,
      action: 'rewrite',
      action_parameters: {
        uri: {
          path: { expression: 'concat(http.request.uri.path, "index.md")' },
        },
      },
    },
  ],
  http_response_headers_transform: [
    {
      ref: 'link_headers_pages',
      description: 'Agent discovery Link headers on pages (RFC 8288, RFC 9727)',
      expression: isPage,
      action: 'rewrite',
      action_parameters: {
        headers: {
          Link: { operation: 'set', value: link },
          Vary: { operation: 'set', value: 'Accept, Accept-Encoding' },
        },
      },
    },
    {
      ref: 'markdown_content_type',
      description: 'Media type of the Markdown twins',
      expression: isMarkdownTwin,
      action: 'rewrite',
      action_parameters: {
        headers: {
          'Content-Type': {
            operation: 'set',
            value: 'text/markdown; charset=utf-8',
          },
        },
      },
    },
    {
      ref: 'api_catalog_content_type',
      description: 'RFC 9727 media type for the API catalog',
      expression: 'http.request.uri.path eq "/.well-known/api-catalog"',
      action: 'rewrite',
      action_parameters: {
        headers: {
          'Content-Type': {
            operation: 'set',
            value: 'application/linkset+json',
          },
        },
      },
    },
  ],
};

const dryRun = process.argv.includes('--dry-run');
const token = process.env['CLOUDFLARE_API_TOKEN'];

async function cf<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    ...init,
    headers: {
      'authorization': `Bearer ${token ?? ''}`,
      'content-type': 'application/json',
    },
  });
  const body = (await res.json()) as {
    success: boolean;
    errors: unknown[];
    result: T;
  };
  if (!body.success) {
    throw new Error(
      `${init.method ?? 'GET'} ${path}: ${JSON.stringify(body.errors)}`,
    );
  }
  return body.result;
}

if (dryRun) {
  console.log(JSON.stringify(phases, null, 2));
} else {
  if (!token) throw new Error('CLOUDFLARE_API_TOKEN is not set');
  const zones = await cf<{ id: string }[]>(`/zones?name=${ZONE}`);
  const zoneId = zones[0]?.id;
  if (!zoneId) throw new Error(`Zone ${ZONE} not found for this token`);
  const results = await Promise.all(
    Object.entries(phases).map(async ([phase, rules]) => {
      const r = await cf<{ id: string; version: string }>(
        `/zones/${zoneId}/rulesets/phases/${phase}/entrypoint`,
        { method: 'PUT', body: JSON.stringify({ rules }) },
      );
      return `${phase}: ruleset ${r.id} (version ${r.version})`;
    }),
  );
  console.log(results.join('\n'));
}
