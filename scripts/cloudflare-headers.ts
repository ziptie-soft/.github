/**
 * Configures the response headers GitHub Pages can't set, as Cloudflare
 * Response Header Transform Rules on the ziptie.software zone:
 *
 * - `Link` headers (RFC 8288, RFC 9727 §3) on every HTML page, pointing agents
 *   to the API catalog, OpenAPI description, llms.txt and sitemap.
 * - `Content-Type: application/linkset+json` for /.well-known/api-catalog.
 *
 * Replaces all rules in the zone's http_response_headers_transform phase, so
 * this file is the single source of truth for them.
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

const rules = [
  {
    ref: 'link_headers_pages',
    description:
      'Agent discovery Link headers on HTML pages (RFC 8288, RFC 9727)',
    // Every page URL ends with a slash (trailingSlash: 'always').
    expression: 'ends_with(http.request.uri.path, "/")',
    action: 'rewrite',
    action_parameters: {
      headers: { Link: { operation: 'set', value: link } },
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
];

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
  console.log(JSON.stringify({ rules }, null, 2));
} else {
  if (!token) throw new Error('CLOUDFLARE_API_TOKEN is not set');
  const zones = await cf<{ id: string }[]>(`/zones?name=${ZONE}`);
  const zoneId = zones[0]?.id;
  if (!zoneId) throw new Error(`Zone ${ZONE} not found for this token`);
  const result = await cf<{ id: string; version: string }>(
    `/zones/${zoneId}/rulesets/phases/http_response_headers_transform/entrypoint`,
    { method: 'PUT', body: JSON.stringify({ rules }) },
  );
  console.log(`Updated ruleset ${result.id} (version ${result.version})`);
}
