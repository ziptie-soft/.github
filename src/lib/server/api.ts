import { featured } from '#lib/data/projects.js';
import { SITE_URL, company, contentLicense } from '#lib/data/site.js';
import { t } from '#lib/i18n/index.js';
import { defaultLocale, prefixedLocales } from '#lib/i18n/locales.js';

/**
 * The site's machine-readable surface. It is a static, read-only API: every
 * resource is a prerendered file, so there is no auth, no rate limit and no
 * health endpoint beyond the files themselves.
 */

const text = (description: string) => ({
  description,
  content: { 'text/plain': { schema: { type: 'string' } } },
});

const getText = (summary: string, description: string, tag: string) => ({
  get: {
    tags: [tag],
    summary,
    responses: { '200': text(description) },
  },
});

/** OpenAPI 3.1 description, served at /openapi.json. */
export function openApi(): Record<string, unknown> {
  const m = t(defaultLocale);
  return {
    openapi: '3.1.0',
    info: {
      title: `${company.name} website`,
      version: '1.0.0',
      summary:
        'Read-only, static machine-readable content of the ZipTie Soft website.',
      description: `${m.meta.description}\n\nAll resources are static files; responses are identical for every client. Content is licensed under ${contentLicense.name}.`,
      license: { name: contentLicense.name, url: contentLicense.url },
      contact: { name: company.name, url: SITE_URL },
    },
    servers: [{ url: SITE_URL.replace(/\/$/, '') }],
    tags: [
      { name: 'llm', description: 'Content for LLMs and answer engines' },
      { name: 'discovery', description: 'Crawling and discovery metadata' },
      { name: 'pages', description: 'Human-readable HTML pages' },
    ],
    paths: {
      '/llms.txt': getText(
        'Site summary for LLMs',
        'Markdown summary following https://llmstxt.org',
        'llm',
      ),
      '/llms-full.txt': getText(
        'Full site content for LLMs',
        'All site content (services, expertise, projects, FAQ) as Markdown',
        'llm',
      ),
      '/.well-known/llms.txt': getText(
        'Site summary for LLMs (well-known location)',
        'Same as /llms.txt',
        'llm',
      ),
      '/robots.txt': getText(
        'Crawler rules',
        'robots.txt with Content-Signal preferences',
        'discovery',
      ),
      '/sitemap.xml': {
        get: {
          tags: ['discovery'],
          summary: 'Sitemap with hreflang alternates',
          responses: {
            '200': {
              description: 'XML sitemap listing every page in every language',
              content: { 'application/xml': { schema: { type: 'string' } } },
            },
          },
        },
      },
      '/.well-known/security.txt': getText(
        'Security contact',
        'RFC 9116 security.txt',
        'discovery',
      ),
      '/.well-known/api-catalog': {
        get: {
          tags: ['discovery'],
          summary: 'API catalog',
          responses: {
            '200': {
              description: 'RFC 9727 API catalog (linkset)',
              content: {
                'application/linkset+json': { schema: { type: 'object' } },
              },
            },
          },
        },
      },
      '/{lang}/': {
        get: {
          tags: ['pages'],
          summary:
            'Home page in a language other than English (English is at /)',
          parameters: [
            {
              name: 'lang',
              in: 'path',
              required: true,
              schema: { type: 'string', enum: prefixedLocales },
            },
          ],
          responses: {
            '200': {
              description: 'HTML page with schema.org JSON-LD',
              content: { 'text/html': { schema: { type: 'string' } } },
            },
          },
        },
      },
      '/work/{project}/': {
        get: {
          tags: ['pages'],
          summary:
            'Open-source project page (also under /{lang}/work/{project}/)',
          parameters: [
            {
              name: 'project',
              in: 'path',
              required: true,
              schema: { type: 'string', enum: featured.map((p) => p.id) },
            },
          ],
          responses: {
            '200': {
              description:
                'HTML page with schema.org SoftwareSourceCode and BreadcrumbList',
              content: { 'text/html': { schema: { type: 'string' } } },
            },
          },
        },
      },
    },
  };
}

/** RFC 9727 API catalog, served at /.well-known/api-catalog. */
export function apiCatalog(): Record<string, unknown> {
  return {
    linkset: [
      {
        'anchor': SITE_URL,
        'service-desc': [
          {
            href: `${SITE_URL}openapi.json`,
            type: 'application/vnd.oai.openapi+json;version=3.1',
          },
        ],
        'service-doc': [
          { href: `${SITE_URL}llms.txt`, type: 'text/plain' },
          { href: `${SITE_URL}llms-full.txt`, type: 'text/plain' },
        ],
        'describedby': [
          { href: `${SITE_URL}sitemap.xml`, type: 'application/xml' },
        ],
      },
      {
        anchor: `${SITE_URL}.well-known/api-catalog`,
        item: [{ href: SITE_URL }],
      },
    ],
  };
}
